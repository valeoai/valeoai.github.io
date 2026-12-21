---
layout: redirect
redirect_to: /research/#3d-perception
sitemap: false
title: "Multi-sensor perception"
permalink: /projects/multi-sensor
description: Automated driving relies first on a diverse range of sensors, like fish-eye and pinhole camera rigs, LiDARs, microphones, radars, and ultrasonics. Exploiting at best the outputs of each of these sensors at any instant is fundamental to understand the complex environment of the vehicle and gain robustness
image: "assets/img/projects/valeo_sensors.jpg"
category: project
subcategory: perception
url: ""
---



<h1>{{page.title}}</h1>
<p>{{page.description}}</p>


<h2>Selected publications</h2>

{% assign publications = site.publications | where: 'hide', false %}
{% assign publications = publications | where:"category", "multi-sensor" %}

<!-- {% assign publications_by_year = publications | group_by: 'year' | sort: 'year' |  reverse %} -->
{% assign publications_by_year = publications |  sort: 'year' |  reverse %}
{% assign publications_by_year = publications_by_year | group_by: 'year'%}

<div class="publications">

<ol class="bibliography">

{% for year_publications in publications_by_year %}

{% assign curr_publications = year_publications.items | sort: 'month' | reverse %}

{% for entry in curr_publications %}

<li>
<div class="row">
    <div class="col-sm-4">
    {%- if entry.image -%}
        {% if entry.image contains '://' -%}
        <img class="preview rounded" src="{{ entry.image }}">
        {%- else -%}
        <img class="preview rounded" src="{{ entry.image | relative_url }}">
        {%- endif -%}
    {%- elsif entry.abbr -%}
        {%- if site.data.venues[entry.abbr] -%}
        {%- assign venue_style = nil -%}
        {%- if site.data.venues[entry.abbr].color != blank -%}
            {%- assign venue_style = site.data.venues[entry.abbr].color | prepend: 'style="background-color:' | append: '"' -%}
        {%- endif -%}
        <abbr class="badge" {% if venue_style %}{{venue_style}}{% endif %}><a href="{{site.data.venues[entry.abbr].url}}">{{entry.abbr}}</a></abbr>
        {%- else -%}
        <abbr class="badge">{{entry.abbr}}</abbr>
        {%- endif -%}
    {%- endif -%}
    </div>

    <div id="{{entry.title}}" class="col-sm-8">
        <!-- Title -->
        <div class="title">
        {%- if entry.blog_url %}
        <a href="{{ entry.blog_url }}" target="_blank">
        {%- else -%}
            <a href="{{ entry.permalink }}" target="_blank">
        {%- endif %}
        {{entry.title}}
        </a>
        </div>
    
        <!-- Author -->
        <div class="author">
        {{entry.authors}}

        </div>

        <!-- Journal/Book title and date -->
        <div class="periodical">
            <em>{{ entry.venue_long }}, {{ entry.year }}</em>
            {%- if entry.award -%}
              <span class="award">{{entry.award}}</span>
            {%- endif -%}
        </div>

        <!-- Links/Buttons -->
        <div class="links">
        {%- if entry.abstract %}
          <a class="abstract btn btn-sm z-depth-0" role="button">Abs</a>
        {%- endif %}
          <!-- <a class="bibtex btn btn-sm z-depth-0" role="button">Bib</a> Corentin: I could not make it work-->
        {%- if entry.blog_url %}
          <a href="{{ entry.blog_url }}" class="btn btn-sm z-depth-0" role="button">Project page</a>
        {%- endif %}
        {%- if entry.paper_url %}
          <a href="{{ entry.paper_url }}" class="btn btn-sm z-depth-0" role="button">pdf</a>
        {%- endif %}
        {%- if entry.supp %}
          {% if entry.supp contains '://' -%}
          <a href="{{ entry.supp }}" class="btn btn-sm z-depth-0" role="button">Supp</a>
          {%- else -%}
          <a href="{{ entry.supp | prepend: '/assets/pdf/' | relative_url }}" class="btn btn-sm z-depth-0" role="button">Supp</a>
          {%- endif %}
        {%- endif %}
        {%- if entry.code_url %}
          <a href="{{ entry.code_url }}" class="btn btn-sm z-depth-0" role="button">Code</a>
        {%- endif %}
        {%- if entry.poster %}
          {% if entry.poster contains '://' -%}
          <a href="{{ entry.poster }}" class="btn btn-sm z-depth-0" role="button">Poster</a>
          {%- else -%}
          <a href="{{ entry.poster | prepend: '/assets/pdf/' | relative_url }}" class="btn btn-sm z-depth-0" role="button">Poster</a>
          {%- endif %}
        {%- endif %}
        {%- if entry.slides_url %}
          {% if entry.slides_url contains '://' -%}
          <a href="{{ entry.slides_url }}" class="btn btn-sm z-depth-0" role="button">Slides</a>
          {%- else -%}
          <a href="{{ entry.slides_url | prepend: '/assets/pdf/' | relative_url }}" class="btn btn-sm z-depth-0" role="button">Slides</a>
          {%- endif %}
        {%- endif %}
        {%- if entry.video %}
          <a href="{{ entry.video }}" class="btn btn-sm z-depth-0" role="button">Video</a>
        {%- endif %}
        {%- if entry.slides %}
          {% if entry.slides contains '://' -%}
          <a href="{{ entry.slides }}" class="btn btn-sm z-depth-0" role="button">Slides</a>
          {%- else -%}
          <a href="{{ entry.slides | prepend: '/assets/pdf/' | relative_url }}" class="btn btn-sm z-depth-0" role="button">Slides</a>
          {%- endif %}
        {%- endif %}
        {%- if entry.live_demo %}
          <a href="{{ entry.live_demo }}" class="btn btn-sm z-depth-0" role="button">Live demo</a>
        {%- endif %}
        </div>

    </div>

</div>

</li>

{% if forloop.last == false %}
<hr>
{% endif %}

{% endfor %}

{% endfor %}

</ol>

</div>
