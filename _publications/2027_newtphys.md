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
abstract: "Previous work has evaluated physics reasoning in foundation models using synthetic or semi-synthetic scenes and visual question-answering tasks. However, these benchmarks emphasize high-level events and lack the visual fidelity required to assess true low-level Newtonian understanding. We introduce NewtPhys, a 4D physically annotated dataset built from multiview images of real-world scenes with physics-grounded simulations. The dataset provides dense, fine-grained annotations across timesteps – including 3D forces and amodal per-pixel quantities covering physics, tracking, semantics and geometry – bridging the gap between simplistic synthetic setups and realistic visual complexity. Using NewtPhys, we systematically evaluate 56 VLMs, including 54 open-weight models and 2 closed-source frontier models, and 10 VFMs and reveal limitations in low-level physics reasoning. Beyond benchmarking, our dataset enables future research in physics-grounded vision and the development of next-generation physics-aware evaluations."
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
