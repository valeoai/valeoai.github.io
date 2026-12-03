---
toc: false
layout: post
description: "Valentin Charraut*, Victor Bares, Waël Doulazmi and Thibault Buhet"
author: "Valentin Charraut*, Victor Bares, Waël Doulazmi and Thibault Buhet"
categories: [driving, reinforcement-learning, open-source, simulation]
title: "OpenGigaflow: opening up self-driving research, together"
permalink: /posts/opengigaflow
hide: false
image: assets/img/posts/opengigaflow/selfplay_town10.jpg
---

Last year, Apple's [GIGAFLOW](https://arxiv.org/abs/2502.03349) showed that a car can learn to drive in simulation by practicing with copies of itself. It needed no human driving data. This result inspired many of us, but it was hard and expensive to reproduce.

Today, we are happy to share [OpenGigaflow](https://opengigaflow.github.io/). It includes a fast driving simulator, the training code, and three trained models, all open source. A full training run takes about 26 hours on one server with 8 GPUs. Without training on the test benchmarks, our models come close to the best published results on nuPlan and CARLA. You can find the results in our [announcement](https://opengigaflow.github.io/blog/announcing-opengigaflow.html).

<div align="center">
  <video width="100%" controls autoplay loop muted playsinline>
    <source src="{{ site.baseurl }}/assets/img/posts/opengigaflow/selfplay_town10_150_agents.mp4" type="video/mp4">
    Your browser does not support the video tag.
  </video>
</div>
<div class="caption">Self-play in CARLA Town 10 with 150 agents, seen from above at 2x speed. The same model drives every car.</div>

### Built together

OpenGigaflow is the result of a year of work between Valeo, [KE:SAI](https://kesai.eu/) and [NYU](https://emerge-lab.github.io/). It also builds on earlier open projects, such as [GPUDrive](https://arxiv.org/abs/2408.01584) and [PufferDrive](https://github.com/Emerge-Lab/PufferDrive). Because others shared their work, we did not have to start from zero.

We want to pass that on. A student or a small lab can now start from a strong driving model, instead of spending months rebuilding one.

### Powerful models for everyone

Many of the strongest self-driving systems today, in both industry and research, are closed. There are good reasons for this: they are costly to build, and companies need to protect their work. These teams have pushed the whole field forward.

But self-driving cars will share the road with all of us. We believe a technology this important should not depend on only a few groups. Strong open models let more people take part: students, universities, startups, and safety experts around the world. Open and closed work can also help each other, since shared tools make ideas easier to test and compare.

### Trust needs access

Driving AI makes decisions that affect people's safety. To trust a model, people need to be able to test it.

<div align="center">
  <video width="100%" controls autoplay loop muted playsinline>
    <source src="{{ site.baseurl }}/assets/img/posts/opengigaflow/pedestrian_darts_out.mp4" type="video/mp4">
    Your browser does not support the video tag.
  </video>
</div>
<div class="caption">One of our scenario tests. A pedestrian (small orange box) steps out between parked cars, and the model (white car) brakes.</div>

With an open model, anyone can check the results, look for failures, and suggest fixes. Openness alone does not make a model safe, but it lets many more people help make it safer. That is why we share the models themselves.

Our models still make mistakes, and they drive in a simplified world, without cameras or other sensors. They are a starting point for research, not a finished self-driving system.

So please try them, break them, and tell us what you find. The [code and models](https://github.com/OpenGigaflow/OpenGigaflow) are free to use under the Apache 2.0 license.

*\* Equal contribution with Bernhard Jaeger (KE:SAI). OpenGigaflow was built with Bernhard Jaeger, Aditya Gupta, Riccardo Savorgnan, Yvonne Wu, Pragnay Mandavilli, Andreas Geiger and Eugene Vinitsky.*
