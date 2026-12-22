# Fetches stars, description and language of every repository listed in
# _data/repositories.yml (`github_repos`), and exposes for /repositories/:
#   site.data.repositories.total_stars  sum of the stars, for the banner
#   site.data.repositories.cards        one entry per repo, with its paper
#
# Uses the GraphQL API, which needs a token: set GITHUB_TOKEN (the deploy
# workflow passes the Actions token; locally: GITHUB_TOKEN=$(gh auth token)).
# Without a token, or if the request fails, the build goes on and the page
# falls back to `stars_fallback` from the same data file, and the cards to the
# snapshot in _data/repo_info.yml.

require 'json'
require 'net/http'

module RepoStars
  class Generator < Jekyll::Generator
    safe true
    priority :highest

    ENDPOINT = URI('https://api.github.com/graphql')
    CHUNK = 50

    # One fetch per process: `jekyll serve` regenerates on every save.
    @@cache = {}

    def generate(site)
      data = site.data['repositories']
      repos = data && data['github_repos']
      return if repos.nil? || repos.empty?

      live = fetch_live(data, repos)
      data['cards'] = build_cards(site, repos, live)
    end

    private

    # Live data by lower-case repo name; empty when it cannot be fetched.
    def fetch_live(data, repos)
      token = ENV['GITHUB_TOKEN'].to_s
      if token.empty?
        Jekyll.logger.info 'RepoStars:', 'GITHUB_TOKEN not set, using stars_fallback'
        return {}
      end

      key = repos.join(',')
      @@cache[key] ||= fetch_repos(repos, token)
      total = @@cache[key].values.sum { |r| r['stars'] }
      data['total_stars'] = total
      Jekyll.logger.info 'RepoStars:', "#{total} stars over #{repos.size} repositories"
      @@cache[key]
    rescue StandardError => e
      Jekyll.logger.warn 'RepoStars:', "could not fetch stars (#{e.message}), using stars_fallback"
      {}
    end

    def build_cards(site, repos, live)
      snapshot = site.data['repo_info'] || {}
      axes = site.data['axes'] || []
      pubs = site.collections['publications'].docs.reject { |p| p.data['hide'] == true }
      repos.map do |repo|
        info = live[repo.downcase] || snapshot[repo.downcase] || {}
        owner, name = repo.split('/', 2)
        card = { 'repo' => repo, 'owner' => owner, 'name' => name, 'stars' => info['stars'],
                 'description' => info['description'].to_s, 'language' => info['language'].to_s, 'axes' => '' }
        # GitHub URLs are case-insensitive; the trailing "/" keeps
        # valeoai/xmuda from matching valeoai/xmuda_journal.
        needle = "github.com/#{repo}/".downcase
        pub = pubs.find { |p| "#{p.data['code_url']}/".downcase.include?(needle) }
        next card unless pub

        tags = Array(pub.data['category']).map { |c| c.to_s.downcase.strip }
        hits = axes.select { |a| (a['categories'].map { |c| c.to_s.downcase.strip } & tags).any? }
        card.merge('axes' => hits.map { |a| a['slug'] }.join(' '),
                   'paper_title' => pub.data['title'], 'paper_url' => pub.data['permalink'] || pub.url,
                   'paper_venue' => pub.data['venue'], 'paper_year' => pub.data['year'])
      end
    end

    def fetch_repos(repos, token)
      result = {}
      repos.each_slice(CHUNK) do |chunk|
        fields = chunk.each_with_index.map do |repo, i|
          owner, name = repo.split('/', 2)
          "r#{i}: repository(owner: #{owner.to_json}, name: #{name.to_json}) { stargazerCount description primaryLanguage { name } }"
        end
        found = post("{ #{fields.join(' ')} }", token)
        chunk.each_with_index do |repo, i|
          node = found["r#{i}"]
          if node
            result[repo.downcase] = { 'stars' => node['stargazerCount'].to_i, 'description' => node['description'],
                                      'language' => node.dig('primaryLanguage', 'name') }
          else
            Jekyll.logger.warn 'RepoStars:', "#{repo} not found on GitHub"
          end
        end
      end
      result
    end

    def post(query, token)
      request = Net::HTTP::Post.new(ENDPOINT)
      request['Authorization'] = "bearer #{token}"
      request['Content-Type'] = 'application/json'
      request['User-Agent'] = 'jekyll-repo-stars'
      request.body = { query: query }.to_json
      response = Net::HTTP.start(ENDPOINT.host, ENDPOINT.port, use_ssl: true,
                                 open_timeout: 10, read_timeout: 30) do |http|
        http.request(request)
      end
      raise "HTTP #{response.code}" unless response.is_a?(Net::HTTPSuccess)

      body = JSON.parse(response.body)
      # A repo that is gone yields a null node plus an error; anything else
      # without data (bad token, rate limit) is a real failure.
      raise body['errors'].map { |e| e['message'] }.join('; ') if body['data'].nil?

      body['data']
    end
  end
end
