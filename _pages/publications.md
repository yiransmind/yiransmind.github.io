---
layout: research-page
title: "Publications"
permalink: /publications/
---

<style>
.research-page-content .publication-note {
  list-style: disc outside;
  padding-inline-start: 1.25em;
}
.research-page-content .publication-note > li { padding: 0; }
.research-page-content .publication-note > li::before { content: none; }
.research-page-content .publication-note > li::marker { color: var(--console-accent); }

.research-page-content .publication-year-content li {
  padding: 20px 0;
}
.research-page-content .publication-year-content li::before { content: none; }
.publication-year-content li + li { border-top: 1px solid var(--console-line); }

.publication-title,
.publication-authors,
.publication-venue { display: block; }

.publication-title {
  margin-bottom: 4px;
  color: var(--console-text);
  font-size: 1.125rem;
  font-weight: 600;
  line-height: 1.4;
}
.publication-authors,
.publication-venue {
  color: var(--console-muted);
  font-size: 0.9375rem;
  line-height: 1.55;
}
.publication-venue em { color: inherit; }

.publication-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-top: 9px;
}
.publication-tags > * {
  display: inline-flex;
  align-items: center;
  min-height: 28px;
  padding: 2px 9px;
  border: 1px solid var(--console-line);
  border-radius: 6px;
  color: var(--console-muted);
  font-size: 0.875rem;
  line-height: 1.3;
}
.publication-tags > a {
  border-color: transparent;
  background: var(--console-accent-soft);
  text-decoration: none;
}
.publication-tags > a:hover,
.publication-tags > a:focus-visible {
  border-color: currentColor;
  text-decoration: underline;
}
</style>

<ul class="publication-note">
  <li>Publications are organised by year and alphabetically.</li>
  <li>Names in bold denote myself, whereas an asterisk * identifies the corresponding author.</li>
  <li>Most papers are open access (PDFs below). For others, request a copy by <a href="mailto:yd392@cam.ac.uk">email</a> or via <a href="https://www.researchgate.net/profile/Yiran-Du-4">ResearchGate</a>.</li>
</ul>

{% include pub.md %}
