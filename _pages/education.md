---
layout: research-page
title: "Education"
permalink: /education/
---

<style>
.education-list {
  container-type: inline-size;
  border-top: 3px double var(--console-line);
  padding-top: 0.6rem;
}
.education-entry {
  display: grid;
  grid-template-columns: minmax(0, 1fr) max-content;
  grid-template-areas: "university dates" "degree supervisor";
  align-items: baseline;
  gap: 0.12rem clamp(1rem, 3vw, 2rem);
}
.education-entry + .education-entry { margin-top: clamp(1.2rem, 2vw, 1.7rem); }
.research-page-content .education-entry h2 {
  grid-area: university;
  margin: 0;
  color: var(--console-accent);
  font-size: 1.12rem;
  font-weight: 700;
  line-height: 1.35;
  letter-spacing: normal;
  text-transform: none;
}
.education-entry .education-location { color: var(--console-text); }
.education-entry p { margin: 0; line-height: 1.45; }
.education-entry .education-dates {
  grid-area: dates;
  color: var(--console-text);
  font-weight: 700;
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
  text-align: end;
}
.education-entry .education-degree { grid-area: degree; }
.education-entry .education-supervisor {
  grid-area: supervisor;
  color: var(--console-muted);
  text-align: end;
}
@container (max-width: 37rem) {
  .education-entry {
    grid-template-columns: minmax(0, 1fr);
    grid-template-areas: "university" "dates" "degree" "supervisor";
  }
  .education-entry h2 { text-wrap: balance; }
  .education-entry .education-dates,
  .education-entry .education-supervisor { text-align: start; }
}
</style>

<div class="education-list">
  <section class="education-entry">
    <h2>University of Cambridge<span class="education-location">, Cambridge, UK</span></h2>
    <p class="education-dates">2025 – 2028</p>
    <p class="education-degree">Doctor of Philosophy in Education</p>
    <p class="education-supervisor">Supervisor: Phung Dao, PhD</p>
  </section>
  <section class="education-entry">
    <h2>University College London<span class="education-location">, London, UK</span></h2>
    <p class="education-dates">2024 – 2025</p>
    <p class="education-degree">Master of Research in Cognitive Neuroscience</p>
    <p class="education-supervisor">Supervisor: Sarah White, PhD</p>
  </section>
  <section class="education-entry">
    <h2>Harvard University<span class="education-location">, Cambridge, MA, US</span></h2>
    <p class="education-dates">2023 – 2024</p>
    <p class="education-degree">Master of Education in Human Development &amp; Education</p>
    <p class="education-supervisor">Supervisor: Nadine Gaab, PhD</p>
  </section>
  <section class="education-entry">
    <h2>University of Liverpool<span class="education-location">, Liverpool, UK</span></h2>
    <p class="education-dates">2021 – 2023</p>
    <p class="education-degree">Bachelor of Arts in English &amp; Business Studies</p>
    <p class="education-supervisor">Supervisor: Ursula Kania, PhD</p>
  </section>
  <section class="education-entry">
    <h2>Xi’an Jiaotong-Liverpool University<span class="education-location">, Suzhou, CN</span></h2>
    <p class="education-dates">2019 – 2021</p>
    <p class="education-degree">Bachelor of Arts in English &amp; International Business</p>
    <p class="education-supervisor">Supervisor: Bin Zou, PhD</p>
  </section>
</div>
