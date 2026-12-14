---
permalink: /
layout: research-home
title: "Yiran Du"
redirect_from: 
  - /about/
  - /about.html
---

<style>
  .console-hero { grid-template-columns: minmax(0, 1fr); }
  .console-intro { max-inline-size: var(--console-content-width); }
  .console-intro h2 {
    max-width: none;
    margin: 24px 0 20px;
    text-wrap: balance;
    font-size: clamp(2.5rem, 4.8vw, 4.75rem);
  }
  .console-profile-links {
    display: flex;
    flex-wrap: wrap;
    gap: 12px 24px;
    margin-top: 24px;
  }
  .console-profile-links a {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    color: var(--console-accent);
    font-size: 0.9rem;
  }
  .console-profile-links i { font-size: 0.75em; }
  .console-publications {
    max-inline-size: var(--console-content-width);
    margin-top: clamp(36px, 5vw, 52px);
  }
  .console-publications .publication-row {
    grid-template-columns: 1.4em minmax(0, 1fr) 0.95em;
    gap: clamp(10px, 1.5vw, 18px);
    min-height: 78px;
    padding-top: 13px;
    padding-bottom: 13px;
  }
  @media screen and (width > 800px) {
    .console-main { padding-top: 60px; }
  }
  @media screen and (max-width: 600px) {
    .console-intro h2 {
      font-size: min(9.7vw, 2.5rem);
    }
  }
  .research-metrics {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    max-inline-size: var(--console-content-width);
    margin: 32px 0 0;
    padding: 18px 0;
    border-block: 1px solid var(--console-line);
  }
  .research-metrics > div { display: flex; flex-direction: column; padding-inline: 18px; }
  .research-metrics > div:first-child { padding-inline-start: 0; }
  .research-metrics > div + div { border-inline-start: 1px solid var(--console-line); }
  .research-metrics dt { font-size: 0.95rem; line-height: 1.35; font-weight: 500; }
  .research-metrics dd { order: -1; margin: 0 0 6px; color: var(--console-text); font-size: 2.25rem; line-height: 1.1; font-variant-numeric: tabular-nums; }
  .research-metrics dd a { color: var(--console-accent); text-underline-offset: 4px; text-decoration-thickness: 1px; }
  .research-metrics small { display: block; margin-top: 4px; color: var(--console-muted); font-size: 0.82rem; }
  @media screen and (max-width: 600px) {
    .research-metrics { grid-template-columns: 1fr; padding: 0; }
    .research-metrics > div { flex-direction: row; align-items: center; justify-content: space-between; gap: 12px; padding: 12px 0; }
    .research-metrics > div + div { border-inline-start: 0; border-top: 1px solid var(--console-line); }
    .research-metrics dd { order: 0; margin: 0; font-size: 1.75rem; }
  }
</style>

<div class="research-console">
  {% include research-sidebar.html %}

  <main class="console-main">
    <section class="console-hero" aria-labelledby="hero-title">
      <div class="console-intro">
        <h2 id="hero-title">Researching the future of learning with AI</h2>
        <p>Yiran Du is a PhD student at the University of Cambridge and holds a master’s degree from Harvard University. His research focuses on AI in education, human–AI interaction, information systems, and cognitive psychology. More recently, he has been working on AI-mediated epistemic dependence. His work appears in <em>Educational Psychology Review</em>, <em>International Journal of STEM Education</em>, and <em>Telematics and Informatics</em>, among others. He also serves as a reviewer for a wide range of journals.</p>

        <nav class="console-profile-links" aria-label="Academic profiles">

          <a
            href="https://scholar.google.com/citations?user=k0KssJUAAAAJ&hl=en"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Google Scholar (opens in a new tab)"
          >
            Google Scholar
            <i class="fas fa-arrow-up-right-from-square" aria-hidden="true"></i>
          </a>

          <a
            href="https://www.researchgate.net/profile/Yiran-Du-4"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="ResearchGate (opens in a new tab)"
          >
            ResearchGate
            <i class="fas fa-arrow-up-right-from-square" aria-hidden="true"></i>
          </a>

          <a
            href="https://orcid.org/0000-0002-6576-0073"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="ORCID (opens in a new tab)"
          >
            ORCID
            <i class="fas fa-arrow-up-right-from-square" aria-hidden="true"></i>
          </a>

        </nav>
      </div>

    </section>

    <dl class="research-metrics" aria-label="Research metrics">
      <div>
        <dt>Google Scholar Citations<small>All time · 13 Dec 2026</small></dt>
        <dd><a href="https://scholar.google.com/citations?user=k0KssJUAAAAJ&amp;hl=en" aria-label="1,425 citations on Google Scholar">1,425</a></dd>
      </div>
      <div>
        <dt>SSCI / SCI Articles</dt>
        <dd>24</dd>
      </div>
      <div>
        <dt>First or Corresponding Author<small>of SSCI / SCI articles</small></dt>
        <dd>19</dd>
      </div>
    </dl>

    <section class="console-publications" aria-labelledby="highlighted-publications-title">
      <div class="console-section-heading">
        <p class="console-eyebrow" id="highlighted-publications-title">Highlighted Publications</p>
        <a href="/publications/">View all publications <i class="fas fa-arrow-right" aria-hidden="true"></i></a>
      </div>

      <div class="publication-list">
        <a class="publication-row" href="/files/publications/code-similarity.pdf">
          <i class="fas fa-file-lines" aria-hidden="true"></i>
          <span class="publication-copy"><strong>Code similarity does not establish incompetence: Longitudinal evidence from generative AI-assisted programming</strong><small>International Journal of STEM Education · 2026</small></span>
          <i class="fas fa-chevron-right" aria-hidden="true"></i>
        </a>
        <a class="publication-row" href="/files/publications/metacognition-meta-analysis.pdf">
          <i class="fas fa-file-lines" aria-hidden="true"></i>
          <span class="publication-copy"><strong>Technology-supported interventions and learners’ metacognition: A three-level meta-analysis</strong><small>Educational Psychology Review · 2026</small></span>
          <i class="fas fa-chevron-right" aria-hidden="true"></i>
        </a>
        <a class="publication-row" href="/files/publications/epistemic-dependence-higher-education.pdf">
          <i class="fas fa-file-lines" aria-hidden="true"></i>
          <span class="publication-copy"><strong>Epistemic dependence in AI-mediated learning within higher education: A framework for student judgement and responsibility</strong><small>Assessment &amp; Evaluation in Higher Education · 2026</small></span>
          <i class="fas fa-chevron-right" aria-hidden="true"></i>
        </a>
        <a class="publication-row" href="/files/publications/epistemic-dependence.pdf">
          <i class="fas fa-file-lines" aria-hidden="true"></i>
          <span class="publication-copy"><strong>Epistemic dependence in AI-mediated learning</strong><small>AI &amp; Society · 2026</small></span>
          <i class="fas fa-chevron-right" aria-hidden="true"></i>
        </a>
        <a class="publication-row" href="/files/publications/emojis-irony-comprehension.pdf">
          <i class="fas fa-file-lines" aria-hidden="true"></i>
          <span class="publication-copy"><strong>Was this person being ironic? The role of emojis in irony comprehension and memory in computer-mediated communication: Insights from the UK and China</strong><small>Telematics and Informatics · 2026</small></span>
          <i class="fas fa-chevron-right" aria-hidden="true"></i>
        </a>
      </div>

    </section>
  </main>
</div>
