---
toc: false
layout: post
categories: [driving, 3d-perception, foundation, generative-model, reliability, deep-learning]
title: "valeo.ai at NeurIPS 2026"
permalink: /posts/neurips-2026
hide: false
image: assets/img/posts/2026_neurips.jpg
---

The [Neural Information Processing Systems Conference (NeurIPS)](https://neurips.cc/) is a major inter-disciplinary event that brings together researchers and practitioners in machine learning, computer vision, natural language processing, optimization, statistics, but also neuroscience, natural sciences, social sciences, etc. This year, at the 40th edition of NeurIPS, the [valeo.ai](../) team will present 7 papers in the main conference, including 2 position papers.

The team will be at NeurIPS to present these works, exchange ideas, and share our exciting ongoing research. We look forward to seeing you in Paris!

<!-- ![valeo.ai papers at NeurIPS 2026]({{ site.baseurl }}/assets/img/posts/2026_neurips_valeoai_papers.png){:height="100%" width="100%"} -->

<hr>

### Progressive Risk Estimation for Accident Anticipation
##### Authors: <a href="https://scholar.google.com/citations?user=biHfDhUAAAAJ&hl=en">Samet Hicsonmez</a>, <a href="https://www.linkedin.com/in/eray-cakar-288283229/">Eray Çakar</a>, <a href="https://nerminsamet.github.io/">Nermin Samet</a>, <a href="https://mysite.ku.edu.tr/fguney/">Fatma Güney</a>
<h5 align="center"> [<a href="https://arxiv.org/abs/2609.32811">Paper</a>] &nbsp;&nbsp; [<a href="https://github.com/giddyyupp/PRE-ACT">Code</a>] </h5>

![pre_act_teaser]({{ site.baseurl }}/assets/img/publications/2026_pre_act/pre_act.png){:height="100%" width="100%"}

Accident anticipation aims to recognize anomalous driving cues before a crash while avoiding false alarms during normal driving. Existing approaches typically formulate this task as binary classification, focusing on whether an accident will occur rather than when it will occur. We propose PRE-ACT, a framework that models accident risk as a continuously evolving signal that increases as the crash approaches. By explicitly enforcing temporal ordering and distance-to-accident awareness, our method progressively raises risk while suppressing premature alarms, leading to significant improvements on MM-AU subsets and Nexar. We further introduce a Separation Score to evaluate the global behavior of predicted risk curves beyond local temporal windows.

<hr>

### IGLOSS: Image Generation for Lidar Open-vocabulary Semantic Segmentation
##### Authors: <a href="https://nerminsamet.github.io/">Nermin Samet</a>, <a href="https://sites.google.com/site/puygilles/">Gilles Puy</a>, <a href="https://imagine.enpc.fr/~marletr/">Renaud Marlet</a>
<h5 align="center"> [<a href="https://arxiv.org/abs/2604.01361">Paper</a>] &nbsp;&nbsp; [<a href="https://github.com/valeoai/IGLOSS">Code</a>] </h5>

![igloss_teaser]({{ site.baseurl }}/assets/img/publications/2026_igloss/igloss.png){:height="100%" width="100%"}

This paper presents a new method for the zero-shot open-vocabulary semantic segmentation (OVSS) of 3D automotive lidar data. To circumvent the recognized image-text modality gap that is intrinsic to approaches based on Vision Language Models (VLMs) such as CLIP, our method relies instead on image generation from text, to create prototype images. Given a 3D network distilled from a 2D Vision Foundation Model (VFM), we then label a point cloud by matching 3D point features with 2D image features of these prototypes. Our method is state-of-the-art for OVSS on nuScenes and SemanticKITTI.

<hr>

### REPA-G: Test-Time Conditioning with Representation-Aligned Visual Features
##### Authors: <a href="https://scholar.google.com/citations?user=9Mr--hUAAAAJ">Nicolas Sereyjol-Garros</a>, <a href="https://ellingtonkirby.github.io/">Ellington Kirby</a>, <a href="https://scholar.google.com/citations?user=YhTdZh8AAAAJ&hl=en">Victor Letzelter</a>, <a href="https://scholar.google.com/citations?user=n_C2h-QAAAAJ&hl=en">Victor Besnier</a>, <a href="https://nerminsamet.github.io/">Nermin Samet</a>
<h5 align="center"> [<a href="https://arxiv.org/abs/2602.03753">Paper</a>] &nbsp;&nbsp; [<a href="https://github.com/valeoai/REPA-G">Code</a>] </h5>

![repag_teaser]({{ site.baseurl }}/assets/img/publications/2026_repag/teaser.png){:height="100%" width="100%"}

While representation alignment with self-supervised models has been shown to improve diffusion model training, its potential for enhancing inference-time conditioning remains largely unexplored. We introduce Representation-Aligned Guidance (REPA-G), a framework that leverages these aligned representations, with rich semantic properties, to enable test-time conditioning from features in generation. By optimizing a similarity objective (the potential) at inference, we steer the denoising process toward a conditioned representation extracted from a pre-trained feature extractor. Our method provides versatile control at multiple scales, ranging from fine-grained texture matching via single patches to broad semantic guidance using global image feature tokens. We further extend this to multi-concept composition, allowing for the faithful combination of distinct concepts. REPA-G operates entirely at inference time, offering a flexible and precise alternative to often ambiguous text prompts or coarse class labels. We theoretically justify how this guidance enables sampling from the potential-induced tilted distribution. Quantitative results on ImageNet and COCO demonstrate that our approach achieves high-quality, diverse generations.

<hr>

### V-GIFT: Boosting Visual Instruction Tuning with Self-Supervised Guidance
##### Authors: <a href="https://scholar.google.com/citations?user=3ac3PQMAAAAJ">Sophia Sirko-Galouchenko</a>, <a href="https://wysoczanska.github.io/">Monika Wysoczanska</a>, <a href="https://abursuc.github.io/">Andrei Bursuc</a>, <a href="https://thome.isir.upmc.fr/">Nicolas Thome</a>, <a href="https://gidariss.github.io/">Spyros Gidaris</a>
<h5 align="center"> [<a href="https://arxiv.org/abs/2604.12966">Paper</a>] &nbsp;&nbsp; [<a href="https://github.com/sirkosophia/V-GIFT">Code</a>] </h5>

![vgift_teaser]({{ site.baseurl }}/assets/img/publications/2026_vgift/vgift.png){:height="100%" width="100%"}

Multimodal large language models (MLLMs) often struggle with vision-centric tasks, revealing a gap between their language fluency and genuine visual understanding. We propose to augment instruction tuning with a small number of visually grounded self-supervised tasks expressed as natural language instructions. Classical pretext tasks such as rotation prediction, color matching, and cross-view correspondence are reformulated as image-instruction-response triplets, requiring no human annotations or architectural changes. Injecting 3-10% of such visually grounded instructions consistently improves performance on vision-centric benchmarks across multiple models and training regimes, offering a simple and effective recipe for strengthening the visual grounding of MLLMs.

<hr>

### When Prompts Override Vision: Prompt-Induced Hallucinations in LVLMs
##### Authors: <a href="https://pegah-kh.github.io/">Pegah Khayatan</a>, <a href="https://jayneelparekh.github.io/">Jayneel Parekh</a>, <a href="https://scholar.google.com/citations?user=lhp9mRgAAAAJ">Mustafa Shukor</a>, <a href="https://scholar.google.fr/citations?user=2HDcyrUAAAAJ">Arnaud Dapogny</a>, <a href="https://sites.google.com/site/alasdairnewson/">Alasdair Newson</a>, <a href="https://cord.isir.upmc.fr/">Matthieu Cord</a>
<h5 align="center"> [<a href="https://arxiv.org/abs/2604.21911">Paper</a>] &nbsp;&nbsp; [<a href="https://pegah-kh.github.io/projects/prompts-override-vision/">Project page</a>] </h5>

![prompts_override_teaser]({{ site.baseurl }}/assets/img/publications/2026_prompts_override/teaser.webp){:height="100%" width="100%"}

Despite impressive progress in capabilities of large vision-language models (LVLMs), these systems remain vulnerable to hallucinations, i.e., outputs that are not grounded in the visual input. Prior work has attributed hallucinations in LVLMs to factors such as limitations of the vision backbone or the dominance of the language component, yet the relative importance of these factors remains unclear. To resolve this ambiguity, we propose HalluScope, a benchmark to better understand the extent to which different factors induce hallucinations. Our analysis indicates that hallucinations largely stem from excessive reliance on textual priors and background knowledge, especially information introduced through textual instructions. To mitigate hallucinations induced by textual instruction priors, we propose HalluVL-DPO, a framework for fine-tuning off-the-shelf LVLMs towards more visually grounded responses. HalluVL-DPO leverages preference optimization using a curated training dataset that we construct, guiding the model to prefer grounded responses over hallucinated ones. We demonstrate that our optimized model effectively mitigates the targeted hallucination failure mode, while preserving or improving performance on other hallucination benchmarks and visual capability evaluations.

<hr>

### Position: Let's Strengthen Verifiability If We Can't Enforce Reproducibility
##### Authors: <a href="https://scholar.google.com/citations?user=biHfDhUAAAAJ">Samet Hicsonmez</a>, <a href="https://nerminsamet.github.io/">Nermin Samet</a>, <a href="https://imagine.enpc.fr/~marletr/">Renaud Marlet</a>
<h5 align="center"> [<a href="https://arxiv.org/abs/2609.35854">Paper</a>] &nbsp;&nbsp; [<a href="https://github.com/giddyyupp/position-enforce-verifiability">Code</a>] </h5>

![verifiability_teaser]({{ site.baseurl }}/assets/img/publications/2026_position_verifiability/teaser.png){:height="100%" width="100%"}

In the field of Machine Learning, many papers contain empirical results supporting claimed statements or illustrating the performance of a proposed method. However, most practitioners know that (1) results are generally hard to reproduce, and increasingly so, (2) code is not often available to do so, and (3) it hinders the development of research. In this position paper, we analyze and quantify these issues — including the declining availability of code in top-tier ML/CV venues from 2021 to 2025 — and make concrete proposals to improve result checkability, if not reproducibility.

<hr>

### Position: Semantic Uncertainty Measures Disagreement, Not Reliability
##### Authors: Joseph Hoche, Maxime Corlay, David Brellmann, <a href="https://abursuc.github.io/">Andrei Bursuc</a>, <a href="https://izmailovpavel.github.io/">Pavel Izmailov</a>, <a href="https://www.comp.nus.edu.sg/~ayao/">Angela Yao</a>, Gianni Franchi
<h5 align="center"> [<a href="https://hal.science/hal-05633506">Paper</a>] </h5>

![semantic_uncertainty_teaser]({{ site.baseurl }}/assets/img/publications/2026_position_semantic_uncertainty/teaser.jpg){:height="100%" width="100%"}

Large Language Models and their multi-modal variants see increasingly rapid adoption and deployment, including in settings where reliability matters. However their uncertainty remains difficult to assess as classic or early token-level approaches cannot deal with the open-ended outputs of such models. Semantic uncertainty arises as a promising solution to the limits of token-level confidence by measuring disagreement among multiple generated responses. This position paper argues that this framing is incomplete: semantic uncertainty measures semantic disagreement, not actual reliability. A model can be uncertain while producing several valid answers, or certain while repeatedly producing the same wrong answer. We introduce a semantic bias-uncertainty decomposition to show that reliability depends both on variability across meanings and systematic deviation from correct or grounded meanings. This perspective reveals that common hallucination-detection evaluations conflate uncertainty with error. We argue for reliability-centered evaluation that separates semantic disagreement, correctness, and enables a more fine-grained characterization of uncertainty beyond the level of the full answer.
