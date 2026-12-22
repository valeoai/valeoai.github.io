---
layout: publication
title: "OccAny: Generalized Unconstrained Urban 3D Occupancy" 
image: assets/img/publications/teaser_occany.webp
hide: false
category: [3d-perception, foundation]
authors: Anh-Quan Cao, Tuan-Hung Vu
venue: CVPR
venue_long: IEEE/CVF Conference on Computer Vision and Pattern Recognition (CVPR)
year: 2026
month: 6
code_url: https://github.com/valeoai/OccAny
paper_url: https://arxiv.org/abs/2603.23502
blog_url: https://valeoai.github.io/OccAny/
slides_url: 
bib_url: 
permalink: /publications/occany/
award: 
video: 
abstract: "Relying on in-domain annotations and precise sensor-rig priors, existing 3D occupancy prediction methods are limited in both scalability and out-of-domain generalization. While recent visual geometry foundation models exhibit strong generalization capabilities, they were mainly designed for general purposes and lack one or more key ingredients required for urban occupancy prediction, namely metric prediction, geometry completion in cluttered scenes and adaptation to urban scenarios. We address this gap and present OccAny, the first unconstrained urban 3D occupancy model capable of operating on out-of-domain uncalibrated scenes to predict and complete metric occupancy coupled with segmentation features. OccAny is versatile and can predict occupancy from sequential, monocular, or surround-view images. Our contributions are three-fold: (i) we propose the first generalized 3D occupancy framework with (ii) Segmentation Forcing that improves occupancy quality while enabling mask-level prediction, and (iii) a Novel View Rendering pipeline that infers novel-view geometry to enable test-time view augmentation for geometry completion. Extensive experiments demonstrate that OccAny outperforms all visual geometry baselines on 3D occupancy prediction task, while remaining competitive with in-domain self-supervised methods across three input settings on two established urban occupancy prediction datasets."
---
