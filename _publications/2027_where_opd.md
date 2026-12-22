---
layout: publication
title: "Where-OPD: Spatially Guided On-Policy Self-Distillation of MLLMs with Synthetic Scenes"
image: assets/img/publications/2027_where_opd/teaser.png
hide: false
category: [foundation, multimodal, post-training]
authors: Sophia Sirko-Galouchenko, Monika Wysoczańska, Andrei Bursuc, Nicolas Thome, Spyros Gidaris
venue: ICLR
venue_long: International Conference on Learning Representations (ICLR)
year: 2027
month: 4
added: 2026-12-18
code_url: https://github.com/sirkosophia/Where-OPD
paper_url: https://arxiv.org/abs/2610.02117
blog_url:
slides_url:
bib_url:
permalink: /publications/where_opd/
award:
abstract: "On-policy self-distillation has recently emerged as an effective approach for improving language-model reasoning by supervising students with a frozen or EMA version of themselves that receives privileged information. Its application to multimodal large language models (MLLMs), however, remains largely unexplored. Recent approaches use privileged visual information, such as image crops corresponding to a question, to improve fine-grained perception, but their gains are confined to tasks that benefit from such visual zooming and require either human-annotated grounding data or external teacher models. We introduce a different form of on-policy self-distillation for MLLMs that provides the teacher with textual, spatially grounded guidance identifying the visual elements relevant to a query. We use procedurally generated scenes with automatically available object identities and spatial coordinates, enabling scalable and annotation-free post-training. The teacher uses this spatial guidance to locate and integrate evidence from multiple relevant image regions, while the student learns to reproduce the resulting behavior from the image and question alone. Our approach consistently improves performance on counting, document and chart understanding benchmarks across multiple models. Importantly, although post-training uses only synthetic scenes, the resulting improvements transfer to real-world perception benchmarks, yielding a 3.23-point gain in average performance across CVBench, V*, ZoomBench, BLINK, HR-Bench, and MME-RealWorld. These results show that spatially grounded privileged information can induce broader perceptual capabilities through on-policy self-distillation, enabling substantial synthetic-to-real transfer beyond the task and data distribution used for post-training."
---
<h1 align="center"> {{page.title}} </h1>
<!-- Simple call of authors -->
<!-- <h3 align="center"> {{page.authors}} </h3> -->
<!-- Alternatively you can add links to author pages -->
<p class="pub-authors"><a href="https://scholar.google.com/citations?user=3ac3PQMAAAAJ">Sophia Sirko-Galouchenko</a> &nbsp;&nbsp; <a href="https://wysoczanska.github.io/">Monika Wysoczańska</a> &nbsp;&nbsp; <a href="https://abursuc.github.io/">Andrei Bursuc</a> &nbsp;&nbsp; <a href="https://thome.isir.upmc.fr/">Nicolas Thome</a> &nbsp;&nbsp; <a href="https://gidariss.github.io/">Spyros Gidaris</a></p>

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
@inproceedings{sirkogalouchenko2026whereopd,
  title     = {Where-OPD: Spatially Guided On-Policy Self-Distillation of MLLMs with Synthetic Scenes},
  author    = {Sirko-Galouchenko, Sophia and Wysocza{\'n}ska, Monika and Bursuc, Andrei and Thome, Nicolas and Gidaris, Spyros},
  booktitle = {International Conference on Learning Representations (ICLR)},
  year      = {2027}
}
</pre>
</left>

<br>
