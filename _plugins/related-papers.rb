# Sets `related` on every publication: the 3 most similar visible papers,
# shown at the bottom of its page (_layouts/publication.html). Similarity is
# the shared `category` tags, rare tags counting more, plus a small bonus per
# shared author. Ties go to the most recent paper.

module RelatedPapers
  class Generator < Jekyll::Generator
    safe true

    COUNT = 3
    AUTHOR_WEIGHT = 0.3

    def generate(site)
      docs = site.collections['publications'].docs.reject { |d| d.data['hide'] == true }
      tags = docs.to_h { |d| [d, Array(d.data['category']).map { |c| c.to_s.downcase.strip }.uniq] }
      authors = docs.to_h { |d| [d, d.data['authors'].to_s.split(/,| and /).map(&:strip).reject(&:empty?)] }
      count = tags.values.flatten.tally
      weight = count.transform_values { |n| Math.log(docs.size.to_f / n) }

      docs.each do |doc|
        scored = docs.reject { |o| o.equal?(doc) }.map do |o|
          score = (tags[doc] & tags[o]).sum { |t| weight[t] } + AUTHOR_WEIGHT * (authors[doc] & authors[o]).size
          [score, o.data['year'].to_i, o.data['month'].to_i, o]
        end
        best = scored.select { |s| s[0].positive? }.max_by(COUNT) { |s| s[0..2] }
        doc.data['related'] = best.map do |s|
          s[3].data.slice('title', 'image', 'venue', 'year', 'permalink')
        end
      end
    end
  end
end
