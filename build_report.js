const fs = require('fs');
const body = fs.readFileSync('Guinea_Mining_Industry_Report_body.html', 'utf8');

const html = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Guinea Mining Industry Report — Confidential</title>
<style>
  @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&display=swap');
  
  :root {
    --primary: #1a365d;
    --primary-light: #2c5282;
    --accent: #c53030;
    --accent-gold: #b7791f;
    --bg: #ffffff;
    --text: #1a202c;
    --text-light: #4a5568;
    --border: #e2e8f0;
    --header-bg: #1a365d;
    --header-text: #ffffff;
    --table-header: #2d3748;
    --table-stripe: #f7fafc;
    --highlight: #fffff0;
  }

  * { margin: 0; padding: 0; box-sizing: border-box; }

  body {
    font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
    font-size: 11pt;
    line-height: 1.6;
    color: var(--text);
    background: var(--bg);
    padding: 0;
    max-width: 210mm;
    margin: 0 auto;
  }

  @media print {
    body { padding: 0; margin: 0; font-size: 9.5pt; max-width: 100%; }
    h1 { page-break-before: always; }
    h1:first-of-type { page-break-before: avoid; }
    table { page-break-inside: avoid; }
    .cover-page { page-break-after: always; }
    @page { margin: 15mm 12mm; size: A4; }
  }

  /* Cover section */
  .cover-page {
    background: linear-gradient(135deg, var(--primary) 0%, #2c5282 50%, #1a365d 100%);
    color: white;
    padding: 60px 40px;
    text-align: center;
    min-height: 60vh;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    margin-bottom: 30px;
  }
  .cover-page h1 { font-size: 28pt; font-weight: 800; margin-bottom: 10px; letter-spacing: -0.5px; border: none; color: white; page-break-before: avoid; }
  .cover-page .subtitle { font-size: 14pt; font-weight: 300; opacity: 0.9; margin-bottom: 30px; }
  .cover-page .meta { font-size: 10pt; opacity: 0.7; line-height: 2; }
  .cover-page .flag-bar { width: 200px; height: 6px; display: flex; margin: 30px auto; border-radius: 3px; overflow: hidden; }
  .cover-page .flag-bar span:nth-child(1) { flex:1; background: #ce1126; }
  .cover-page .flag-bar span:nth-child(2) { flex:1; background: #fcd116; }
  .cover-page .flag-bar span:nth-child(3) { flex:1; background: #009460; }
  .india-bar { width: 200px; height: 6px; display: flex; margin: 10px auto; border-radius: 3px; overflow: hidden; }
  .india-bar span:nth-child(1) { flex:1; background: #FF9933; }
  .india-bar span:nth-child(2) { flex:1; background: #FFFFFF; }
  .india-bar span:nth-child(3) { flex:1; background: #138808; }

  /* Content area */
  .content { padding: 0 30px 40px 30px; }

  h1 {
    font-size: 18pt;
    font-weight: 800;
    color: var(--header-text);
    background: var(--header-bg);
    padding: 14px 24px;
    margin: 30px -30px 20px -30px;
    border-left: 6px solid var(--accent);
    letter-spacing: -0.3px;
  }

  h2 {
    font-size: 13pt;
    font-weight: 700;
    color: var(--primary);
    border-bottom: 2px solid var(--primary);
    padding-bottom: 6px;
    margin: 24px 0 12px 0;
  }

  h3 {
    font-size: 11pt;
    font-weight: 600;
    color: var(--primary-light);
    margin: 16px 0 8px 0;
  }

  h4 { font-size: 10.5pt; font-weight: 600; color: var(--text); margin: 12px 0 6px 0; }

  p { margin: 6px 0; color: var(--text-light); }

  ul, ol { margin: 6px 0 6px 20px; }
  li { margin: 3px 0; color: var(--text-light); }
  li strong { color: var(--text); }

  table {
    width: 100%;
    border-collapse: collapse;
    margin: 10px 0 16px 0;
    font-size: 9.5pt;
  }

  thead th {
    background: var(--table-header);
    color: white;
    font-weight: 600;
    padding: 8px 10px;
    text-align: left;
    border: 1px solid #4a5568;
    font-size: 9pt;
  }

  tbody td {
    padding: 6px 10px;
    border: 1px solid var(--border);
    vertical-align: top;
  }

  tbody tr:nth-child(even) { background: var(--table-stripe); }
  tbody tr:hover { background: #edf2f7; }

  td strong { color: var(--primary); }

  blockquote {
    border-left: 4px solid var(--accent-gold);
    background: var(--highlight);
    padding: 12px 16px;
    margin: 10px 0;
    font-style: italic;
    color: var(--text);
  }
  blockquote strong { color: var(--primary); }

  hr {
    border: none;
    border-top: 2px solid var(--border);
    margin: 24px 0;
  }

  code { background: #edf2f7; padding: 2px 5px; border-radius: 3px; font-size: 9pt; }

  .watermark {
    text-align: center;
    color: #a0aec0;
    font-size: 8pt;
    padding: 20px;
    border-top: 1px solid var(--border);
    margin-top: 40px;
  }

  /* Professional polish */
  strong { color: var(--text); }
  td strong { color: var(--primary); }
  
  pre {
    background: #1a202c;
    color: #e2e8f0;
    padding: 16px 20px;
    border-radius: 6px;
    overflow-x: auto;
    font-size: 8.5pt;
    line-height: 1.5;
    margin: 10px 0;
  }

  /* Back to Top floating button */
  .back-to-top {
    position: fixed;
    bottom: 24px;
    right: 24px;
    width: 44px;
    height: 44px;
    background: var(--primary);
    color: white;
    border: none;
    border-radius: 50%;
    font-size: 20px;
    cursor: pointer;
    box-shadow: 0 4px 12px rgba(0,0,0,0.25);
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 1000;
    transition: all 0.3s;
    text-decoration: none;
  }
  .back-to-top:hover { background: var(--primary-light); transform: scale(1.1); }

  /* Mobile Responsive */
  @media screen and (max-width: 768px) {
    body {
      max-width: 100%;
      font-size: 10.5pt;
      padding: 0;
      margin: 0;
    }

    .cover-page {
      padding: 30px 20px;
      min-height: 40vh;
    }
    .cover-page h1 { font-size: 20pt; }
    .cover-page .subtitle { font-size: 11pt; }
    .cover-page .meta { font-size: 9pt; }

    .content { padding: 0 14px 20px 14px; }

    h1 {
      font-size: 13pt;
      padding: 10px 14px;
      margin: 20px -14px 14px -14px;
    }
    h2 { font-size: 11.5pt; margin: 18px 0 10px 0; }
    h3 { font-size: 10.5pt; }

    /* Tables scroll horizontally */
    table {
      display: block;
      overflow-x: auto;
      -webkit-overflow-scrolling: touch;
      font-size: 9pt;
    }
    thead th { padding: 6px 8px; font-size: 8.5pt; min-width: 90px; }
    tbody td { padding: 5px 8px; min-width: 90px; }

    /* TOC stays full width */
    .toc-table { display: table; }
    .toc-table td { font-size: 10.5pt !important; padding: 11px 14px !important; }

    ul, ol { margin: 6px 0 6px 16px; }
    blockquote { padding: 10px 12px; font-size: 9.5pt; }
    pre { font-size: 7.5pt; padding: 12px; }
    .back-to-top { width: 40px; height: 40px; font-size: 18px; bottom: 16px; right: 16px; }
  }

  @media screen and (max-width: 400px) {
    .cover-page h1 { font-size: 16pt; }
    .content { padding: 0 10px 16px 10px; }
    h1 { font-size: 11.5pt; padding: 8px 10px; margin: 16px -10px 12px -10px; }
    h2 { font-size: 10.5pt; }
    table { font-size: 8pt; }
    .toc-table td { font-size: 9pt !important; }
  }
</style>
</head>
<body>

<div class="cover-page">
  <div class="flag-bar"><span></span><span></span><span></span></div>
  <h1>REPUBLIC OF GUINEA</h1>
  <div class="subtitle">Mining Industry Report — West Africa</div>
  <div class="india-bar"><span></span><span></span><span></span></div>
  <div class="meta">
    <strong>Prepared For:</strong> Indian Construction &amp; Mining Company<br>
    <strong>Purpose:</strong> Mining Industry Analysis &amp; Investment Report<br>
    <strong>Date:</strong> March 2026<br>
    <strong>Classification:</strong> Confidential — For Internal Use Only<br>
    <strong>Currency Rate:</strong> 1 USD ≈ ₹87 INR (March 2026)
  </div>
</div>

<div class="content">
${body}
</div>

<div class="watermark">
  CONFIDENTIAL — Prepared for Internal Use Only — March 2026<br>
  This report is based on publicly available information. All data should be independently verified before making investment decisions.
</div>

<a href="#" class="back-to-top" title="Back to Top" onclick="window.scrollTo({top:0,behavior:'smooth'});return false;">↑</a>

</body>
</html>`;

fs.writeFileSync('Guinea_Mining_Industry_Report.html', html, 'utf8');
console.log('SUCCESS: Report generated -> Guinea_Mining_Industry_Report.html');
