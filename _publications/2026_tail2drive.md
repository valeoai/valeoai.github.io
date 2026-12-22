---
layout: publication
title: "Tail2Drive: A Collaborative Benchmark for Long-Tail Driving"
image: assets/img/publications/2026_tail2drive/tail2drive_balloon.gif
hide: false
category: [driving, corner-case-generation, robustness]
authors: Éloi Zablocki, Elias Ramzi, Ellington Kirby, Amaia Cardiel, Monika Wysoczańska, Alexandre Boulch, Andrei Bursuc, Matthieu Cord
venue: preprint
venue_long: preprint
year: 2026
month: 12
added: 2026-12-17
code_url: https://github.com/valeoai/tail2drive
paper_url: https://arxiv.org/abs/2612.29206
blog_url: https://valeoai.github.io/tail2drive/
slides_url:
bib_url:
permalink: /publications/tail2drive/
award:
abstract: "Driving policies now score close to a privileged expert on closed-loop benchmarks, yet these scores say little about how they handle rare situations. Such situations are countless, often safety-critical, and together form the long tail of driving, which no fixed set of scenarios built by one team can cover. We introduce Tail2Drive, a collaborative closed-loop benchmark of the long tail, designed to grow generation after generation. Its first generation spans 75 distinct rare situations in CARLA with no counterpart in Bench2Drive. Many of them need new assets and motions, such as a hot-air balloon whose basket is dragged across the road, a wheel that comes off a truck and rolls into the lane, or a crane that lifts a slab across the street. To grow Tail2Drive together, we release tools to write new scenarios with coding agents and check them automatically. Despite their high scores on existing benchmarks, six state-of-the-art policies succeed in at most 9.3% of the scenarios of Tail2Drive, far from handling rare situations safely. The code is available at https://valeoai.github.io/tail2drive."
---
<h1 align="center"> {{page.title}} </h1>
<!-- Simple call of authors -->
<!-- <h3 align="center"> {{page.authors}} </h3> -->
<!-- Alternatively you can add links to author pages -->
<p class="pub-authors"><a href="https://eloiz.github.io/">Éloi Zablocki</a>* &nbsp;&nbsp; <a href="https://elias-ramzi.github.io/">Elias Ramzi</a>* &nbsp;&nbsp; <a href="https://ellingtonkirby.github.io/">Ellington Kirby</a> &nbsp;&nbsp; <a href="https://scholar.google.com/citations?user=QKdN4SAAAAAJ">Amaia Cardiel</a> &nbsp;&nbsp; <a href="https://wysoczanska.github.io/">Monika Wysoczańska</a> &nbsp;&nbsp; <a href="https://www.boulch.eu/">Alexandre Boulch</a> &nbsp;&nbsp; <a href="https://abursuc.github.io/">Andrei Bursuc</a> &nbsp;&nbsp; <a href="https://cord.isir.upmc.fr/">Matthieu Cord</a></p>

<p align="center" style="font-style: italic; color: #666; margin-top: -0.4em;">*Core contributors</p>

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

<div class="publication-teaser">
    <img src="../../assets/img/publications/2026_tail2drive/teaser.jpg" alt="Twelve of the 75 Tail2Drive scenarios"/>
</div>
<p align="center" style="font-style: italic; color: #666; margin-top: 0.4em;">
  Twelve of the 75 scenarios of Tail2Drive, in closed loop in CARLA 1.0. In each clip, the policy named in the corner, trained on Bench2Drive, drives the car and fails the scenario.
</p>

<hr>

{% if page.abstract %}
<h2  align="center"> Abstract</h2>

<p align="justify">{{ page.abstract }}</p>

<hr>
{% endif %}

<h2  align="center">BibTeX</h2>
<left>
  <pre class="bibtex-box">
@article{zablocki2026tail2drive,
  title   = {Tail2Drive: A Collaborative Benchmark for Long-Tail Driving},
  author  = {Zablocki, {\'E}loi and Ramzi, Elias and Kirby, Ellington and Cardiel, Amaia and Wysocza{\'n}ska, Monika
             and Boulch, Alexandre and Bursuc, Andrei and Cord, Matthieu},
  journal = {arXiv preprint arXiv:2612.29206},
  year    = {2026},
  eprint  = {2612.29206},
  archivePrefix = {arXiv},
  primaryClass  = {cs.CV}
}
</pre>
</left>

<br>
