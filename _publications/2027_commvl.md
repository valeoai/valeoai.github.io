---
layout: publication
title: "Rethinking Multimodal (Mis)Alignment for Vision-Language Representation Learning"
image: assets/img/publications/2027_commvl/teaser.gif
og_image: assets/img/publications/2027_commvl/teaser.png
hide: false
category: [foundation, vision-language, multimodal]
authors: Marc Lafon, Suhail Bashir, Jean-Philippe Thiran, Javiera Castillo Navarro, Benoit Dufumier
venue: ICLR
venue_long: International Conference on Learning Representations (ICLR)
year: 2027
month: 4
added: 2026-12-22
code_url:
paper_url: https://arxiv.org/abs/2612.31376
blog_url:
slides_url:
bib_url:
permalink: /publications/commvl/
award:
abstract: "Vision-language models (VLMs) commonly learn by aligning image and text representations, achieving strong performance on zero-shot classification and image-text retrieval. However, this paradigm is sensitive to imperfect image-text correspondence and can overlook information that is complementary rather than shared across modalities. We investigate whether multimodal representation learning can provide a more robust alternative, while retaining strong cross-modal representations. Recently, CoMM was proposed as a general multimodal framework that explicitly models different types of interactions across modalities: unique, redundant, and synergistic. For the first time, we systematically assess CoMM as a vision-language representation learner, studying its behavior across image-text alignment quality and pretraining scale. We find that CoMM is substantially more robust to misaligned pretraining pairs than alignment-based objectives such as CLIP, while learning strong visual and multimodal representations. At larger scale, however, CoMM lags behind CLIP on standard cross-modal tasks, revealing a trade-off between robustness to misalignment and efficient learning of explicit image-text alignment. To bridge this gap, we introduce CoMM-VL, which augments CoMM's multimodal objective with an explicit image-text alignment loss within the same fused representation space. CoMM-VL substantially improves zero-shot classification and image-text retrieval over CoMM and outperforms established alignment-based VLMs, including CLIP and SigLIP, while largely preserving CoMM's robustness to misaligned data and strong multimodal representations. Across small- and large-scale vision-language datasets, these results show that explicit cross-modal alignment and multimodal interaction can be complementary rather than competing objectives. Code and pretrained weights will be open-sourced."
---
<h1 align="center"> {{page.title}} </h1>
<!-- Simple call of authors -->
<!-- <h3 align="center"> {{page.authors}} </h3> -->
<!-- Alternatively you can add links to author pages -->
<p class="pub-authors"><a href="https://marclafon.github.io/">Marc Lafon</a> &nbsp;&nbsp; Suhail Bashir &nbsp;&nbsp; Jean-Philippe Thiran &nbsp;&nbsp; Javiera Castillo Navarro &nbsp;&nbsp; Benoit Dufumier</p>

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
@inproceedings{lafon2026commvl,
  title     = {Rethinking Multimodal (Mis)Alignment for Vision-Language Representation Learning},
  author    = {Lafon, Marc and Bashir, Suhail and Thiran, Jean-Philippe and Castillo Navarro, Javiera and Dufumier, Benoit},
  booktitle = {International Conference on Learning Representations (ICLR)},
  year      = {2027}
}
</pre>
</left>

<br>
