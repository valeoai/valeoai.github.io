---
layout: publication
title: "JEPath: a world model for first-person navigation"
image: assets/img/publications/2027_jepath/teaser.png
hide: false
category: [world model, foundation, representation learning, planning]
authors: Lounès Meddahi, Elias Ramzi, Yuan Yin, Olivier Sigaud, Nicolas Thome
venue: ICLR
venue_long: International Conference on Learning Representations (ICLR)
year: 2027
month: 4
added: 2026-12-22
code_url: https://github.com/LounesMD/JEPath
paper_url: https://arxiv.org/abs/2612.29746
blog_url: https://lounesmd.github.io/JEPath/
slides_url:
bib_url:
permalink: /publications/jepath/
award:
abstract: "JEPA world models combined with test-time trajectory optimization have recently achieved strong results on tasks conditioned on a single goal image. However, most of these results assume fully observable environments, and their adaptation to first-person navigation raises specific challenges. In this study, we introduce PADoom, a benchmark built on ViZDoom where the same environments and trajectories can be observed either from a fully observable top-down view or from a first-person view. We show that perceptual aliasing, where different locations produce nearly identical observations, requires combining visual and spatial information, and that the spatial signal must avoid absolute position encoding to generalize across maps. Based on these findings, we propose JEPath, a new JEPA world model that jointly predicts future visual features and ego-motion from observations and actions. Unlike models that predict absolute position, JEPath predicts motion and integrates it along candidate paths. The planner scores paths by distance to the goal rather than visual similarity, while still relying on vision to handle navigation-relevant scene structure such as obstacles. On PADoom, JEPath outperforms recent world models and goal-conditioned policies for first-person navigation. It also generalizes substantially better to unseen maps, where competing methods experience a pronounced performance drop. With the same recipe, JEPath also outperforms the world-model baselines in DMLab mazes and on long-horizon navigation in photorealistic ProcTHOR environments."
---
<h1 align="center"> {{page.title}} </h1>
<!-- Simple call of authors -->
<!-- <h3 align="center"> {{page.authors}} </h3> -->
<!-- Alternatively you can add links to author pages -->
<p class="pub-authors"><a href="https://lounesmd.github.io/">Lounès Meddahi</a> &nbsp;&nbsp; <a href="https://elias-ramzi.github.io/">Elias Ramzi</a> &nbsp;&nbsp; <a href="https://yuan-yin.github.io/">Yuan Yin</a> &nbsp;&nbsp; <a href="https://www.isir.upmc.fr/personnel/sigaud/">Olivier Sigaud</a> &nbsp;&nbsp; <a href="https://thome.isir.upmc.fr/">Nicolas Thome</a></p>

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
@inproceedings{meddahi2027jepath,
  title     = {JEPath: a world model for first-person navigation},
  author    = {Meddahi, Lounès and Ramzi, Elias and Yin, Yuan and Sigaud, Olivier and Thome, Nicolas},
  booktitle = {International Conference on Learning Representations (ICLR)},
  year      = {2027}
}
</pre>
</left>

<br>
