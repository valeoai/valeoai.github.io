---
layout: publication
title: "LiDPM: Rethinking Point Diffusion for Lidar Scene Completion"
image: assets/img/publications/2025_lidpm/LiDPM_bigger_zoom.png
hide: false
category: [deep-learning, 3d-perception]
authors: Tetiana Martyniuk, Gilles Puy, Alexandre Boulch, Renaud Marlet, Raoul de Charette
venue: IV
venue_long: IEEE IV
year: 2025
month: 6
code_url: https://github.com/astra-vision/LiDPM
paper_url: https://arxiv.org/abs/2504.17791
blog_url: https://astra-vision.github.io/LiDPM/
slides_url:
bib_url:
permalink: /publications/lidpm/
award: oral
abstract: "Training diffusion models that work directly on lidar points at the scale of outdoor scenes is challenging due to the difficulty of generating fine-grained details from white noise over a broad field of view. The latest works addressing scene completion with diffusion models tackle this problem by reformulating the original DDPM as a local diffusion process. It contrasts with the common practice of operating at the level of objects, where vanilla DDPMs are currently used. In this work, we close the gap between these two lines of work. We identify approximations in the local diffusion formulation, show that they are not required to operate at the scene level, and that a vanilla DDPM with a well-chosen starting point is enough for completion. Finally, we demonstrate that our method, LiDPM, leads to better results in scene completion on SemanticKITTI."
---
