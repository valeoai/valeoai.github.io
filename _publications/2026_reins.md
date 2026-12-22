---
layout: publication
title: "Reins: Agentic Autonomous Driving"
image: assets/img/publications/2026_reins/reins.png
hide: false
category: [driving, foundation]
authors: Ellington Kirby, Elias Ramzi, Éloi Zablocki, Monika Wysoczańska, Amaia Cardiel, Andrei Bursuc, Alexandre Boulch
venue: preprint
venue_long: preprint
year: 2026
month: 12
added: 2026-12-15
code_url: https://github.com/valeoai/Reins
paper_url: https://arxiv.org/abs/2612.22840
blog_url: https://valeoai.github.io/Reins/
slides_url:
bib_url:
permalink: /publications/reins/
award:
abstract: "Agents autonomously write software and run experiments, yet struggle to drive, a skill most humans learn in hours. We show that with a simple harness and access to tools, they drive competitively from sensor inputs alone. To evaluate Agentic Autonomous Driving, Reins runs a general-purpose agent on existing closed-loop driving benchmarks: the agent looks at the cameras, calls perception tools, writes its own code, and commits to a driving trajectory. In the CARLA simulator, Gemini 4 Neon sets a new camera-only state-of-the-art result on Bench2Drive ahead of GPT-6.2 Sol and Claude Opus 5.5, and sets a new state-of-the-art on Fail2Drive's long-tail scenarios, ahead of every method that drives from sensors, LiDAR included. With privileged perception, every agent drives nearly perfectly. Explaining how the controller executes trajectories matters more than improving perception. Our code is publicly available at https://valeoai.github.io/Reins/."
---
<h1 align="center"> {{page.title}} </h1>
<!-- Simple call of authors -->
<!-- <h3 align="center"> {{page.authors}} </h3> -->
<!-- Alternatively you can add links to author pages -->
<p class="pub-authors"><a href="https://ellingtonkirby.github.io/">Ellington Kirby</a> &nbsp;&nbsp; <a href="https://elias-ramzi.github.io/">Elias Ramzi</a> &nbsp;&nbsp; <a href="https://eloiz.github.io/">Éloi Zablocki</a> &nbsp;&nbsp; <a href="https://wysoczanska.github.io/">Monika Wysoczańska</a> &nbsp;&nbsp; <a href="https://scholar.google.com/citations?user=QKdN4SAAAAAJ">Amaia Cardiel</a> &nbsp;&nbsp; <a href="https://abursuc.github.io/">Andrei Bursuc</a> &nbsp;&nbsp; <a href="https://www.boulch.eu/">Alexandre Boulch</a></p>

<p class="pub-venue">{{page.venue}} {{page.year}}</p>

<div align="center">
  <p>
    {% if page.paper_url %}
    <a href="{{ page.paper_url }}"><i class="far fa-file-pdf"></i> Paper</a>&nbsp;&nbsp;
    {% endif %}
    {% if page.code_url %}
    <a href="{{ page.code_url }}"><i class="fab fa-github"></i> Code</a> &nbsp;&nbsp;
    {% endif %}
    {% if page.blog_url %}
    <a href="{{ page.blog_url }}"><i class="fas fa-globe"></i> Project page</a> &nbsp;&nbsp;
    {% endif %}
    {% if page.slides_url %}
    <a href="{{ page.slides_url }}"><i class="far fa-file-pdf"></i> Slides</a>&nbsp;&nbsp;
    {% endif %}
    {% if page.bib_url %}
    <a href="{{ page.bib_url}}"><i class="far fa-file-alt"></i> BibTeX</a>&nbsp;&nbsp;
    {% endif %}
  </p>
</div>

{% if page.image %}
<div class="publication-teaser">
    <img src="../../{{ page.image }}" alt="{{ page.title | escape }}"/>
</div>
{% endif %}

<hr>

{% if page.abstract %}
<h2  align="center"> Abstract</h2>

<p align="justify">{{ page.abstract }}</p>

<hr>
{% endif %}

<h2  align="center">BibTeX</h2>
<left>
  <pre class="bibtex-box">
@article{kirby2026reins,
  title         = {Reins: Agentic Autonomous Driving},
  author        = {Kirby, Ellington and Ramzi, Elias and Zablocki, {\'E}loi and Wysocza{\'n}ska, Monika
                   and Cardiel, Amaia and Bursuc, Andrei and Boulch, Alexandre},
  year          = {2026},
  journal       = {arXiv preprint arXiv:2612.22840},
  eprint        = {2612.22840},
  archivePrefix = {arXiv},
  primaryClass  = {cs.CV}
}
</pre>
</left>

<br>
