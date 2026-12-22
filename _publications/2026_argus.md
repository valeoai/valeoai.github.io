---
layout: publication
title: "Argus: From Rasterized-Camera Self-Play to Real-Camera Driving"
image: assets/img/publications/2026_argus/argus_teaser.webp
hide: false
category: [driving, foundation]
authors: Yuan Yin, Elias Ramzi, Tuan-Hung Vu, Marc Lafon, Yihong Xu, Éloi Zablocki, Alexandre Boulch, Andrei Bursuc, Matthieu Cord
venue: preprint
venue_long: preprint
year: 2026
month: 11
added: 2026-11-30
code_url: https://github.com/valeoai/argus
paper_url: https://arxiv.org/abs/2611.37876
blog_url: https://valeoai.github.io/Argus/
slides_url:
bib_url:
permalink: /publications/argus/
award:
video:
abstract: "Self-play reinforcement learning (RL) in simulation lets driving scale with compute rather than with logged human data, but learning from scratch takes billions of steps, so observations must be cheap to render. Rasterized camera views show what driving mostly depends on, the road, lanes, road users, and traffic lights, at a fraction of the cost of realistic images, and through a pretrained image encoder such as DINOv3, a real camera image resembles its raster. We present Argus, a camera policy that inherits all of its driving skills from Argus-Raster, a raster policy trained by self-play, interleaved toward the end of its training with single-agent PPO in logged scenes."
---
<h1 align="center"> {{page.title}} </h1>
<!-- Simple call of authors -->
<!-- <h3 align="center"> {{page.authors}} </h3> -->
<!-- Alternatively you can add links to author pages -->
<p class="pub-authors"><a href="https://yuan-yin.github.io/">Yuan Yin</a>* &nbsp;&nbsp; <a href="https://elias-ramzi.github.io/">Elias Ramzi</a>* &nbsp;&nbsp; <a href="https://tuanhungvu.github.io/">Tuan-Hung Vu</a> &nbsp;&nbsp; <a href="https://marclafon.github.io/">Marc Lafon</a> &nbsp;&nbsp; <a href="https://www.linkedin.com/in/yihong-xu-326285109/">Yihong Xu</a> &nbsp;&nbsp; <a href="https://eloiz.github.io/">Éloi Zablocki</a> &nbsp;&nbsp; <a href="https://www.boulch.eu/">Alexandre Boulch</a> &nbsp;&nbsp; <a href="https://abursuc.github.io/">Andrei Bursuc</a> &nbsp;&nbsp; <a href="https://cord.isir.upmc.fr/">Matthieu Cord</a></p>

<p align="center" style="font-style: italic; color: #666; margin-top: -0.4em;">*Equal contribution</p>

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

<div style="display: flex; justify-content: center; flex-wrap: wrap; gap: 0.5em; margin: 1em 0 1.5em;">
  <span style="display: inline-block; padding: 0.35em 0.9em; border-radius: 999px; background: rgba(127, 127, 127, 0.1); border: 1px solid rgba(127, 127, 127, 0.25); font-size: 0.92em; line-height: 1.4; white-space: nowrap;">
    <strong style="color: var(--global-theme-color);">87.3 PAI</strong>&nbsp;on AlpaSim
  </span>
  <span style="display: inline-block; padding: 0.35em 0.9em; border-radius: 999px; background: rgba(127, 127, 127, 0.1); border: 1px solid rgba(127, 127, 127, 0.25); font-size: 0.92em; line-height: 1.4; white-space: nowrap;">
    <strong style="color: var(--global-theme-color);">800&times; less</strong>&nbsp;camera data
  </span>
  <span style="display: inline-block; padding: 0.35em 0.9em; border-radius: 999px; background: rgba(127, 127, 127, 0.1); border: 1px solid rgba(127, 127, 127, 0.25); font-size: 0.92em; line-height: 1.4; white-space: nowrap;">
    <strong style="color: var(--global-theme-color);">4 benchmarks</strong>&nbsp;in closed loop
  </span>
</div>

<div class="publication-teaser">
    <img src="../../{{ page.image }}" alt="{{ page.title | escape }}"/>
</div>
<p align="center" style="font-style: italic; color: #666; margin-top: 0.4em;">
  The same right turn, planned by Argus-Raster on a raster twin and by Argus on the real camera frame.
</p>

<hr>

<h2  align="center"> Abstract</h2>

<p align="justify">Self-play reinforcement learning (RL) in simulation lets driving scale with compute rather than with logged human data, but learning from scratch takes billions of steps, so observations must be cheap to render. Rasterized camera views show what driving mostly depends on, the road, lanes, road users, and traffic lights, at a fraction of the cost of realistic images, and through a pretrained image encoder such as DINOv3, a real camera image resembles its raster.</p>

<p align="justify">We present <em>Argus</em>, a camera policy that inherits all of its driving skills from <em>Argus-Raster</em>, a raster policy trained by self-play, interleaved toward the end of its training with single-agent PPO in logged scenes. Only its pretrained image encoder is aligned: it learns to match <em>Argus-Raster</em>'s features on a raster twin of the scene, drawn from the perception labels that driving datasets provide. Its driving comes from 5M hours of RL in simulation, so <em>Argus</em> needs little camera data. Aligned on only 2.2 hours of reconstructed camera views of driving scenes, it already beats the best camera planner on AlpaSim PAI, a model trained on 1,800 hours of driving. Aligned on 25 hours of such views, <em>Argus</em> outperforms in closed loop on AlpaSim and HUGSIM every camera policy we compare with, learned by imitation or transferred from self-play, by 5.8 points on PAI and 4.9 on nuPlan, and <em>Argus+</em>, with a larger image backbone, is ahead of every planner it is compared with on AlpaSim, HUGSIM, NavSafe-&#8734;, and Odyssey, with 87.3 on PAI.</p>

<p align="justify" style="border-left: 4px solid var(--global-theme-color, #003b71); padding: 0.7em 1em; margin: 1.2em 0; background: rgba(0, 59, 113, 0.06);">
  <strong>Key insight.</strong> Driving skill and real-camera perception can be learned separately. All of the driving is learned by self-play RL on cheap rasterized views; only the pretrained image encoder has to be aligned to real cameras, which takes hours of camera data rather than thousands of them.
</p>

<hr>

<h2  align="center">BibTeX</h2>
<left>
  <pre class="bibtex-box">
@article{yin2026argus,
  title         = {Argus: From Rasterized-Camera Self-Play to Real-Camera Driving},
  author        = {Yin, Yuan and Ramzi, Elias and Vu, Tuan-Hung and Lafon, Marc and Xu, Yihong
                   and Zablocki, {\'E}loi and Boulch, Alexandre and Bursuc, Andrei and Cord, Matthieu},
  year          = {2026},
  journal       = {arXiv preprint arXiv:2611.37876},
  eprint        = {2611.37876},
  archivePrefix = {arXiv},
  primaryClass  = {cs.CV}
}
</pre>
</left>

<br>
