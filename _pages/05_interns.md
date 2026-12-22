---
wide: true
layout: default
title: Internships
permalink: /interns/
description:
seo_description: Past interns and visiting MSc students at valeo.ai — six-month research projects in computer vision and autonomous driving, often resulting in top-tier publications.
nav: true
nav_order: 6
---
<div class="interns-page">

<h1 class="page-title">Internships</h1>
<p class="page-lede">Interns work with us on open research topics for ~6 months, often resulting in top-tier publications. Many go on to do a PhD with the team. Below: our open positions for 2027, former interns and visiting students, and the papers they led or contributed to.</p>

<h2 id="open-positions">Open internship positions <u>2027</u></h2>

<p>We are looking for students finishing their MSc with a solid background in computer vision and machine learning, particularly deep learning, with strong PyTorch coding skills. Internships last about 6 months (usually spring and summer) and take place in our lab in Paris. To apply, email one of the contacts of the topic you are interested in, with a cover letter, your CV, and your transcripts (last year's, and this year's if available).</p>

<div class="intern-opening">
  <h3>Scalable Autoencoders for Driving Video Synthesis</h3>
  <p>Build a large-scale video autoencoder (tokenizer) tailored to driving, so that latent video generators keep fine details such as traffic signs, lane markings and traffic lights. We will compare encoder, latent-space and decoder designs, and evaluate on reconstruction, probing and downstream driving tasks.</p>
  <p class="intern-opening-contact">Contact: <a href="mailto:victor.besnier@valeo.com">Victor Besnier</a>, <a href="mailto:nermin.samet@valeo.com">Nermin Samet</a></p>
</div>

<div class="intern-opening">
  <h3>Toward Efficient Self-Play RL for E2E Driving</h3>
  <p>Take self-play driving policies further, from scaling laws and distillation to efficient fine-tuning, sim-to-real alignment and robustness. You will join the team behind Pictura and Argus and run self-play experiments at the scale of billions of simulation steps.</p>
  <p class="intern-opening-contact">Contact: <a href="mailto:elias.ramzi@valeo.com">Elias Ramzi</a>, <a href="mailto:yuan.yin@valeo.com">Yuan Yin</a></p>
</div>

<div class="intern-opening">
  <h3>Scaling the Long Tail: Agentic Corner-Case Generation for Autonomous Driving</h3>
  <p>Use code-writing agents to stress-test and harden driving systems in simulation: a Scenario Agent that synthesizes diverse, validated long-tail scenarios, and an exploratory Rule Agent that patches a rule-based driver under a strict regression gate.</p>
  <p class="intern-opening-contact">Contact: <a href="mailto:eloi.zablocki@valeo.com">Éloi Zablocki</a>, <a href="mailto:andrei.bursuc@valeo.com">Andrei Bursuc</a></p>
</div>

<h2>Alumni interns &amp; visiting students</h2>

{% comment %}
  Collect distinct numeric years. Interns carry `internship_year`
  directly; visiting students carry a `visiting_period` string like
  "July 2023 - June 2024" from which we extract the LAST 4-digit
  token as the bucket year. Everything is coerced to int so Liquid's
  `sort` doesn't choke on mixed String/Integer comparison.
{% endcomment %}
{%- assign year_buckets = "" | split: "," -%}
{%- for m in site.data.interns -%}
  {%- assign y = m[1].internship_year -%}
  {%- if y == nil and m[1].visiting_period -%}
    {%- assign parts = m[1].visiting_period | split: " " -%}
    {%- for p in parts -%}
      {%- assign token = p | strip | replace: ",", "" -%}
      {%- if token.size == 4 -%}
        {%- assign y = token | plus: 0 -%}
      {%- endif -%}
    {%- endfor -%}
  {%- endif -%}
  {%- if y -%}
    {%- assign year_buckets = year_buckets | push: y -%}
  {%- endif -%}
{%- endfor -%}
{%- assign unique_years = year_buckets | uniq | sort | reverse -%}

{% for year in unique_years %}
  <div class="interns-year">
    <h3 class="interns-year-label">{{ year }}</h3>
    <div class="team alumni interns-grid">
    {% for member in site.data.interns %}
      {%- assign my = member[1].internship_year -%}
      {%- if my == nil and member[1].visiting_period -%}
        {%- assign vparts = member[1].visiting_period | split: " " -%}
        {%- for p in vparts -%}
          {%- assign token = p | strip | replace: ",", "" -%}
          {%- if token.size == 4 -%}
            {%- assign my = token | plus: 0 -%}
          {%- endif -%}
        {%- endfor -%}
      {%- endif -%}
      {% if my == year %}
        {% include team/intern.html member=member %}
      {% endif %}
    {% endfor %}
    </div>
  </div>
{% endfor %}

<h2 id="intern-papers">Papers led or co-authored by <u>interns</u></h2>

{% assign publications = site.publications | where: 'hide', false | where: 'intern_work', true %}
{% assign publications_by_year = publications | sort: 'year' | reverse %}
{% assign publications_by_year = publications_by_year | group_by: 'year' %}

{% include publications_list_internship.html -%}

</div>
