---
layout: publication
title: "MCL-VLA: Multiple Choice Driving with Vision-Language-Action Models"
image: assets/img/publications/2026_mcl_vla/mcl_vla.png
hide: false
category: [driving, foundation, reliability]
authors: Amaia Cardiel, Monika Wysoczańska, Sara Meziane, Ellington Kirby, Éloi Zablocki, Elias Ramzi, Eric Gaussier
venue: preprint
venue_long: preprint
year: 2026
month: 12
added: 2026-12-14
code_url:
paper_url: https://arxiv.org/abs/2612.17896
blog_url:
slides_url:
bib_url:
permalink: /publications/mcl_vla/
award:
abstract: "A driving policy must commit to one trajectory at every step, often in ambiguous scenes where several behaviors are valid (e.g., braking now or a bit later). Most driving vision-language-action models (VLAs) predict this trajectory directly, imitating one expert per frame. The alternatives then stay implicit: the model does not compare them before acting, and its choice cannot be inspected. Prior work makes them explicit only in part. Chain-of-thought models can reason about alternatives but still regress a single action. Anchor-based planners score a large vocabulary of trajectories, fixed offline and identical in every scene. Diffusion and flow-matching heads sample a learned density with no guarantee of diverse samples or of identifiable modes. We introduce MCL-VLA, a driving VLA trained with Multiple Choice Learning: a short suffix of learnable queries predicts several trajectories in the same forward pass, while a winner-takes-all loss turns them into anchors that adapt to the scene. Scoring queries, read in the same pass, choose the trajectory to execute, for only 4% more time per step than a single-trajectory model. Without supervision on their roles, the hypotheses specialize by speed (fast, medium and slow), so the model's alternatives can be named and inspected. On the closed-loop Bench2Drive benchmark, MCL-VLA reaches the highest driving score and success rate among image-only VLAs. It also generalizes best among image-only methods in Fail2Drive, and transfers zero-shot to real-world scenes reconstructed in AlpaSim, where fine-tuning on real drives improves it further. Code and checkpoints will be released."
---
<h1 align="center"> {{page.title}} </h1>
<!-- Simple call of authors -->
<!-- <h3 align="center"> {{page.authors}} </h3> -->
<!-- Alternatively you can add links to author pages -->
<p class="pub-authors"><a href="https://scholar.google.com/citations?user=QKdN4SAAAAAJ">Amaia Cardiel</a> &nbsp;&nbsp; <a href="https://wysoczanska.github.io/">Monika Wysoczańska</a> &nbsp;&nbsp; Sara Meziane &nbsp;&nbsp; <a href="https://ellingtonkirby.github.io/">Ellington Kirby</a> &nbsp;&nbsp; <a href="https://eloiz.github.io/">Éloi Zablocki</a> &nbsp;&nbsp; <a href="https://elias-ramzi.github.io/">Elias Ramzi</a> &nbsp;&nbsp; Eric Gaussier</p>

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
    <a href="{{ page.blog_url }}"><i class="fab fa-blogger"></i> Blog</a> &nbsp;&nbsp;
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
@article{cardiel2026mclvla,
  title         = {MCL-VLA: Multiple Choice Driving with Vision-Language-Action Models},
  author        = {Cardiel, Amaia and Wysocza{\'n}ska, Monika and Meziane, Sara and Kirby, Ellington
                   and Zablocki, {\'E}loi and Ramzi, Elias and Gaussier, Eric},
  year          = {2026},
  journal       = {arXiv preprint arXiv:2612.17896},
  eprint        = {2612.17896},
  archivePrefix = {arXiv},
  primaryClass  = {cs.CV}
}
</pre>
</left>

<br>
