---
layout: publication
title: "LaDrive: End-to-End Driving Can Be Simpler Than You Think with World-Action Models"
image: assets/img/publications/2026_ladrive/teaser.png
hide: false
category: [world model, driving, end-to-end, foundation]
authors: Efstathios Karypidis, Éloi Zablocki, Alexandre Boulch, Andrei Bursuc, Nikos Komodakis, Matthieu Cord, Spyros Gidaris
authors_internship: <u>Efstathios Karypidis</u>, Éloi Zablocki, Alexandre Boulch, Andrei Bursuc, Nikos Komodakis, Matthieu Cord, Spyros Gidaris
venue: preprint
venue_long: preprint
year: 2026
month: 12
added: 2026-12-28
code_url: https://github.com/Sta8is/LaDrive
paper_url: https://arxiv.org/abs/2612.25437
blog_url: https://ladrive-wam.github.io/ladrive/
slides_url:
bib_url:
permalink: /publications/ladrive/
intern_work: true
award:
abstract: "Planning a safe trajectory requires anticipating how the driving scene will evolve. World-action models (WAMs) predict the future scene together with the ego actions, so that the future itself supervises planning. A central choice is the space in which the future is predicted, since it determines what the model learns to anticipate and, in turn, what the plan can rely on. Many recent WAMs predict in the latent space of a video generator, learned to reconstruct pixels. Vision Foundation Model (VFM) features provide a more semantic representation, but are likewise learned without planning in mind. We therefore propose LaDrive, which learns a compact prediction space on top of frozen, general-purpose VFM features, shaped jointly by forecasting and planning. A tokenizer and a single transformer are trained end-to-end to predict future scene latents and ego actions, while a reconstruction loss preserves information from the VFM features. LaDrive learns from driving demonstrations alone, using a single front camera. Experiments show that the learned latent space is key to strong planning, outperforming raw VFM features and representations learned for reconstruction or forecasting alone. Despite its simplicity, LaDrive achieves strong performance on NAVSIM, generalizes zero-shot to HUGSIM, and drives well in closed loop on Odyssey and AlpaSim, often outperforming substantially more complex models."
---
<h1 align="center"> {{page.title}} </h1>
<!-- Simple call of authors -->
<!-- <h3 align="center"> {{page.authors}} </h3> -->
<!-- Alternatively you can add links to author pages -->
<p class="pub-authors"><a href="https://archimedesai.gr/en/researchers/stathis-karypidis">Efstathios Karypidis</a> &nbsp;&nbsp; <a href="https://eloiz.github.io/">Éloi Zablocki</a> &nbsp;&nbsp; <a href="https://www.boulch.eu/">Alexandre Boulch</a> &nbsp;&nbsp; <a href="https://abursuc.github.io/">Andrei Bursuc</a> &nbsp;&nbsp; <a href="https://www.csd.uoc.gr/~komod/">Nikos Komodakis</a> &nbsp;&nbsp; <a href="https://cord.isir.upmc.fr/">Matthieu Cord</a> &nbsp;&nbsp; <a href="https://gidariss.github.io/">Spyros Gidaris</a></p>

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
@article{karypidis2026ladrive,
  title   = {LaDrive: End-to-End Driving Can Be Simpler Than You Think with World-Action Models},
  author  = {Karypidis, Efstathios and Zablocki, Éloi and Boulch, Alexandre and Bursuc, Andrei and Komodakis, Nikos and Cord, Matthieu and Gidaris, Spyros},
  journal = {arXiv preprint arXiv:2612.25437},
  year    = {2026}
}
</pre>
</left>

<br>
