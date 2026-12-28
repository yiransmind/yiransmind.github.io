---
layout: research-page
title: "Publications"
permalink: /publications/
---

<link rel="stylesheet" href="/assets/css/publication-map.css?v={{ site.time | date: '%s' }}">
<script defer src="/assets/js/publication-map.js?v={{ site.time | date: '%s' }}"></script>

<div class="publication-views" hidden>
  <button type="button" data-zh="列表" aria-pressed="true">List</button>
  <button type="button" data-zh="地图" aria-controls="publication-map" aria-pressed="false">Map</button>
</div>

<section class="publication-map" id="publication-map" hidden>
  <p class="map-hint" data-zh="选择研究方向，查看同时涉及这些方向的论文。">Select themes to find papers they share.</p>
  <div class="map-plot">
    <canvas aria-hidden="true"></canvas>
    <div class="map-topics"></div>
    <div class="map-pairs"></div>
  </div>
  <div class="map-results">
    <h2 aria-live="polite" aria-atomic="true"></h2>
    <button type="button" class="map-clear" data-zh="清除选择">Clear selection</button>
  </div>
  <p class="map-no-results" hidden data-zh="暂无同时涉及这些方向的论文。请取消选择一个研究方向，或清除选择。">No papers match all selected themes. Deselect a theme or clear the selection.</p>
</section>

<div class="publication-note">
  <p data-zh="我的姓名以粗体标示，星号（*）表示通讯作者。">My name appears in bold. An asterisk (*) marks the corresponding author.</p>
  <p><span data-zh="大部分论文可免费下载。如未提供 PDF，可通过">Most papers are open access. If a PDF is unavailable, request a copy by </span><a href="mailto:yd392@cam.ac.uk" data-zh="邮件">email</a><span data-zh="或 "> or via </span><a href="https://www.researchgate.net/profile/Yiran-Du-4">ResearchGate</a><span data-zh=" 向我索取全文。">.</span></p>
</div>

<div class="publication-tools" hidden>
  <div class="publication-dropdown">
    <select name="topic" aria-label="Filter publications by topic" autocomplete="off">
      <option value="" data-zh="全部研究方向">All topics</option>
      <option value="ai-in-education" data-zh="人工智能在教育中的应用">AI in education</option>
      <option value="human-ai-interaction" data-zh="人机交互">Human–AI interaction</option>
      <option value="information-systems" data-zh="信息系统">Information systems</option>
      <option value="cognitive-psychology" data-zh="认知心理学">Cognitive psychology</option>
    </select>
    <i class="fas fa-chevron-down" aria-hidden="true"></i>
  </div>
  <div class="publication-dropdown">
    <select name="type" aria-label="Filter publications by study type" autocomplete="off">
      <option value="" data-zh="全部研究类型">All study types</option>
      <option value="experimental" data-zh="实验研究">Experimental</option>
      <option value="observational" data-zh="观察性研究">Observational</option>
      <option value="conceptual" data-zh="概念研究">Conceptual</option>
      <option value="systematic-review" data-zh="综述">Reviews</option>
    </select>
    <i class="fas fa-chevron-down" aria-hidden="true"></i>
  </div>
</div>

<div class="publication-filters" hidden>
  <div class="publication-years" role="group" aria-label="Filter publications by year">
    <button type="button"><span data-zh="全部">All</span></button>
  </div>
  <div class="publication-index-options">
    <span class="publication-result-count" role="status" aria-atomic="true">
      <span data-zh="显示">Showing</span> <span class="result-matches"></span> <span data-zh="/">of</span> <span class="result-total"></span>
    </span>
    <label class="publication-index-toggle">
      <span>SSCI/SCI</span>
      <input type="checkbox" name="index" role="switch" autocomplete="off" />
    </label>
    <label class="publication-index-toggle">
      <span data-zh="第一作者或通讯作者">First or corresponding author</span>
      <input type="checkbox" name="author" role="switch" autocomplete="off" />
    </label>
  </div>
</div>

{% include pub.md %}

<div class="publication-empty" hidden>
  <span data-zh="未找到符合条件的论文。">No matching publications.</span>
  <button type="button" data-zh="重置筛选条件">Clear filters</button>
</div>

<script type="application/json" id="citation-data">{{ site.data.citations | jsonify }}</script>
<dialog class="citation-dialog" aria-labelledby="citation-heading">
  <div class="citation-header">
    <h2 id="citation-heading" data-zh="引用本文">Cite this work</h2>
    <button type="button" aria-label="Close citation" autofocus><i class="fas fa-times" aria-hidden="true"></i></button>
  </div>
  <div class="citation-style" data-zh="APA 第 7 版">APA 7th edition</div>
  <p class="citation-text" lang="en" tabindex="0"></p>
  <div class="citation-actions">
    <button type="button" data-zh="复制 APA 格式引文">Copy APA</button>
    <a download data-zh="下载 BibTeX">Download BibTeX</a>
  </div>
  <div class="citation-feedback" role="status" aria-live="polite"></div>
</dialog>

<a class="page-top-link" href="#top"><i class="fas fa-arrow-up" aria-hidden="true"></i><span data-zh="返回顶部">Back to top</span></a>
