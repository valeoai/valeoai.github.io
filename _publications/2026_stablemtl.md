---
layout: publication
title: "StableMTL: Repurposing Latent Diffusion Models for Multi-Task Learning from Partially Annotated Synthetic Datasets" 
image: assets/img/publications/stablemtl.webp
og_image: assets/img/publications/stablemtl.png
hide: false
category: [foundation, multi-task]
authors: Anh-Quan Cao, Ivan Lopes, Raoul de Charette
venue: CVPR
venue_long: IEEE/CVF Conference on Computer Vision and Pattern Recognition (CVPR)
year: 2026
month: 6
code_url: https://github.com/astra-vision/StableMTL
paper_url: https://arxiv.org/abs/2506.08013
blog_url: 
slides_url: 
bib_url: 
permalink: 
award: 
video: 
abstract: "Multi-task learning for dense prediction is limited by the need for extensive annotation for every task, though recent works have explored training with partial task labels. Leveraging the generalization power of diffusion models, we extend the partial learning setup to a zero-shot setting, training a multi-task model on multiple synthetic datasets, each labeled for only a subset of tasks. Our method, StableMTL, repurposes image generators for latent regression. Adapting a denoising framework with task encoding, per-task conditioning and a tailored training scheme. Instead of per-task losses requiring careful balancing, a unified latent loss is adopted, enabling seamless scaling to more tasks. To encourage inter-task synergy, we introduce a multi-stream model with a task-attention mechanism that converts N-to-N task interactions into efficient 1-to-N attention, promoting effective cross-task sharing. StableMTL outperforms baselines on 7 tasks across 8 benchmarks."
---
