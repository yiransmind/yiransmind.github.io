---
layout: research-page
title: "Education"
permalink: /education/
---

<link rel="stylesheet" href="/assets/css/education-map.css?v={{ site.time | date: '%s' }}">
<script defer src="/assets/js/education-map.js?v={{ site.time | date: '%s' }}"></script>

<div class="education-views" hidden>
  <button type="button" data-zh="列表" aria-pressed="true" aria-controls="education-list">List</button>
  <button type="button" data-zh="地图" aria-pressed="false" aria-controls="education-map">Map</button>
</div>

<section class="education-map" id="education-map" hidden>
  <div class="journey">
    <div class="journey-atlas" aria-hidden="true" data-map="/assets/education-map.json?v={{ site.time | date: '%s' }}">
      <div class="journey-world">
        <canvas aria-hidden="true"></canvas>
        <svg class="journey-leader" aria-hidden="true"><path></path></svg>
      </div>
      <div class="journey-uk"><canvas aria-hidden="true"></canvas></div>
    </div>
    <div class="journey-stops" role="radiogroup"></div>
  </div>
  <div class="journey-record" id="journey-record" aria-live="polite" aria-atomic="true"></div>
</section>

<div class="education-list" id="education-list">
  <section class="education-entry" data-campus="cambridge" data-city="Cambridge, UK" data-city-zh="英国剑桥">
    <h2>University of Cambridge</h2>
    <p class="education-dates" data-zh="2025–2028（在读）">2025–2028</p>
    <p class="education-degree">Doctor of Philosophy in Education</p>
    <p class="education-location">Cambridge, UK</p>
    <p class="education-supervisor">Supervisor: Phung Dao, PhD</p>
  </section>
  <section class="education-entry" data-campus="london" data-city="London" data-city-zh="伦敦">
    <h2>University College London</h2>
    <p class="education-dates">2024–2025</p>
    <p class="education-degree">Master of Research in Cognitive Neuroscience</p>
    <p class="education-location">London, UK</p>
    <p class="education-supervisor">Supervisor: Sarah White, PhD</p>
  </section>
  <section class="education-entry" data-campus="harvard" data-city="Cambridge, MA" data-city-zh="美国剑桥">
    <h2>Harvard University</h2>
    <p class="education-dates">2023–2024</p>
    <p class="education-degree">Master of Education in Human Development &amp; Education</p>
    <p class="education-location">Cambridge, MA, USA</p>
    <p class="education-supervisor">Supervisor: Nadine Gaab, PhD</p>
  </section>
  <section class="education-entry" data-campus="liverpool" data-city="Liverpool" data-city-zh="利物浦">
    <h2>University of Liverpool</h2>
    <p class="education-dates">2021–2023</p>
    <p class="education-degree">Bachelor of Arts in English &amp; Business Studies</p>
    <p class="education-location">Liverpool, UK</p>
    <p class="education-supervisor">Supervisor: Ursula Kania, PhD</p>
  </section>
  <section class="education-entry" data-campus="suzhou" data-city="Suzhou" data-city-zh="苏州">
    <h2>Xi’an Jiaotong-Liverpool University</h2>
    <p class="education-dates">2019–2021</p>
    <p class="education-degree">Bachelor of Arts in English &amp; International Business</p>
    <p class="education-location">Suzhou, China</p>
    <p class="education-supervisor">Supervisor: Bin Zou, PhD</p>
  </section>
</div>
