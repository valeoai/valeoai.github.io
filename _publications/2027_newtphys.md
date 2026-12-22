---
layout: publication
title: "NewtPhys: Do Foundation Models Understand Newtonian Physics?"
image: assets/img/publications/2027_newtphys/teaser.jpg
hide: false
category: [foundation, multimodal, vision-language]
authors: Sebastian Cavada, Soumava Paul, Tuan-Hung Vu, Andrei Bursuc, Raoul de Charette
venue: ICLR
venue_long: International Conference on Learning Representations (ICLR)
year: 2027
month: 4
added: 2026-12-18
code_url: https://github.com/astra-vision/NewtPhys
paper_url: https://arxiv.org/abs/2606.03986
blog_url: https://astra-vision.github.io/NewtPhys
slides_url:
bib_url:
permalink: /publications/newtphys/
award:
abstract:
---
<h1 align="center"> {{page.title}} </h1>
<!-- Simple call of authors -->
<!-- <h3 align="center"> {{page.authors}} </h3> -->
<!-- Alternatively you can add links to author pages -->
<p class="pub-authors">Sebastian Cavada &nbsp;&nbsp; Soumava Paul &nbsp;&nbsp; <a href="https://tuanhungvu.github.io/">Tuan-Hung Vu</a> &nbsp;&nbsp; <a href="https://abursuc.github.io/">Andrei Bursuc</a> &nbsp;&nbsp; <a href="https://team.inria.fr/rits/membres/raoul-de-charette/">Raoul de Charette</a></p>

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
@inproceedings{cavada2026newtphys,
  title     = {NewtPhys: Do Foundation Models Understand Newtonian Physics?},
  author    = {Cavada, Sebastian and Paul, Soumava and Vu, Tuan-Hung and Bursuc, Andrei and de Charette, Raoul},
  booktitle = {International Conference on Learning Representations (ICLR)},
  year      = {2027}
}
</pre>
</left>

<br>
