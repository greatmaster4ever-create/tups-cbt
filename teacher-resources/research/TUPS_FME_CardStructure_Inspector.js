/**
 * TUPS TEACHER RESOURCES — FME CARD STRUCTURE INSPECTOR
 * Version 1.0
 *
 * Add as a NEW .gs file to the existing Teacher Resources Apps Script project.
 * Does not modify any spreadsheet, existing backend, or source-verification tab.
 * Fetches only the public FME resource catalogue page and logs a small,
 * targeted sample of resource-card markup so the importer can be built safely.
 */

const TUPS_FME_INSPECTOR = {
  CATALOGUE_URL: 'https://elearn.education.gov.ng/resources/',
  MAX_RESOURCE_SAMPLES: 6,
  CONTEXT_CHARS: 1100,
  MAX_LOG_CHARS: 18000
};

function inspectTupsFmeResourceCards() {
  const response = UrlFetchApp.fetch(TUPS_FME_INSPECTOR.CATALOGUE_URL, {
    method: 'get',
    followRedirects: true,
    muteHttpExceptions: true,
    headers: {
      'User-Agent': 'TUPS-Teacher-Resources-Catalogue/1.0 (public resource link discovery)',
      'Accept': 'text/html,application/xhtml+xml'
    }
  });

  const status = response.getResponseCode();
  const html = response.getContentText();
  if (status !== 200) {
    Logger.log(JSON.stringify({
      success: false,
      httpStatus: status,
      message: 'FME catalogue did not return HTTP 200. No data was imported.'
    }, null, 2));
    return;
  }

  const samples = extractFmeResourceAnchorSamples_(html);
  const classNames = extractFmeRelevantClassNames_(html);
  const pagination = extractFmePagination_(html);
  const jsonLd = extractFmeJsonLdTypes_(html);
  const wpApiHints = extractFmeWpApiHints_(html);

  const result = {
    success: true,
    source: 'Federal Ministry of Education eLearn',
    catalogueUrl: TUPS_FME_INSPECTOR.CATALOGUE_URL,
    checkedAt: new Date().toISOString(),
    httpStatus: status,
    htmlLength: html.length,
    resourceAnchorSamples: samples,
    relevantCssClasses: classNames,
    paginationSamples: pagination,
    jsonLdTypes: jsonLd,
    wordpressApiHints: wpApiHints,
    spreadsheetChanged: false,
    nextStep: 'Use these verified card selectors and fields to implement the draft-only importer.'
  };

  let output = JSON.stringify(result, null, 2);
  if (output.length > TUPS_FME_INSPECTOR.MAX_LOG_CHARS) {
    output = output.substring(0, TUPS_FME_INSPECTOR.MAX_LOG_CHARS) + '\n...OUTPUT TRIMMED...';
  }
  Logger.log(output);
}

function extractFmeResourceAnchorSamples_(html) {
  const anchorRegex = /<a\b[^>]*href\s*=\s*(["'])(.*?)\1[^>]*>([\s\S]*?)<\/a\s*>/gi;
  const samples = [];
  const seen = {};
  let match;

  while ((match = anchorRegex.exec(html)) !== null) {
    const href = decodeFmeHtml_(match[2]).trim();
    const inner = match[3];
    const text = cleanFmeText_(inner);
    if (!href || !text || isFmeNavigationLink_(href, text)) continue;

    const absoluteUrl = resolveFmeUrl_(href);
    if (!absoluteUrl || !/^https?:\/\//i.test(absoluteUrl)) continue;
    if (/\/resources\/(?:page\/\d+\/)?(?:\?|$)/i.test(absoluteUrl)) continue;

    const key = absoluteUrl.toLowerCase();
    if (seen[key]) continue;
    seen[key] = true;

    const start = Math.max(0, match.index - TUPS_FME_INSPECTOR.CONTEXT_CHARS);
    const end = Math.min(html.length, anchorRegex.lastIndex + TUPS_FME_INSPECTOR.CONTEXT_CHARS);
    let context = html.substring(start, end)
      .replace(/\s+/g, ' ')
      .replace(/>\s*</g, '> <');

    samples.push({
      titleText: text.substring(0, 240),
      url: absoluteUrl,
      anchorHtml: match[0].substring(0, 700),
      surroundingMarkup: context.substring(0, 1500)
    });
    if (samples.length >= TUPS_FME_INSPECTOR.MAX_RESOURCE_SAMPLES) break;
  }
  return samples;
}

function extractFmeRelevantClassNames_(html) {
  const classRegex = /\bclass\s*=\s*(["'])(.*?)\1/gi;
  const found = {};
  let match;
  while ((match = classRegex.exec(html)) !== null) {
    const value = match[2];
    if (/(resource|card|post|entry|grid|pagination|filter|item)/i.test(value)) {
      found[value] = true;
    }
  }
  return Object.keys(found).slice(0, 80);
}

function extractFmePagination_(html) {
  const regex = /href\s*=\s*(["'])([^"']*\/resources\/page\/\d+\/[^"']*)\1/gi;
  const out = [];
  const seen = {};
  let match;
  while ((match = regex.exec(html)) !== null) {
    const url = resolveFmeUrl_(decodeFmeHtml_(match[2]));
    if (url && !seen[url]) {
      seen[url] = true;
      out.push(url);
    }
    if (out.length >= 12) break;
  }
  return out;
}

function extractFmeJsonLdTypes_(html) {
  const out = [];
  const regex = /<script[^>]+type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi;
  let match;
  while ((match = regex.exec(html)) !== null) {
    const raw = match[1].trim();
    const typeRegex = /["']@type["']\s*:\s*["']([^"']+)["']/g;
    let typeMatch;
    while ((typeMatch = typeRegex.exec(raw)) !== null) out.push(typeMatch[1]);
  }
  return Array.from(new Set(out)).slice(0, 20);
}

function extractFmeWpApiHints_(html) {
  const hints = [];
  const patterns = [
    /<link[^>]+rel=["']https:\/\/api\.w\.org\/["'][^>]+href=["']([^"']+)["']/i,
    /<link[^>]+href=["']([^"']+)["'][^>]+rel=["']https:\/\/api\.w\.org\/["']/i,
    /https?:\\?\/\\?\/elearn\.education\.gov\.ng\\?\/wp-json\\?\//i
  ];
  patterns.forEach(function(pattern) {
    const m = html.match(pattern);
    if (m) hints.push(m[1] || m[0]);
  });
  return Array.from(new Set(hints));
}

function isFmeNavigationLink_(href, text) {
  const h = String(href).toLowerCase();
  const t = String(text).toLowerCase();
  if (/^(#|javascript:|mailto:|tel:)/i.test(h)) return true;
  if (/^(skip to content|resources|latest platforms|talk to us|my account|log in|share page via|read more|more)$/i.test(t)) return true;
  if (/\/login\/?$|\/talk-to-us\/?$|\/platforms\/?$/.test(h)) return true;
  return false;
}

function resolveFmeUrl_(href) {
  let value = String(href || '').trim();
  if (!value) return '';
  value = value.replace(/#new_tab$/i, '');
  if (value.indexOf('//') === 0) return 'https:' + value;
  if (/^https?:\/\//i.test(value)) return value;
  if (value.charAt(0) === '/') return 'https://elearn.education.gov.ng' + value;
  return '';
}

function cleanFmeText_(html) {
  return decodeFmeHtml_(String(html || '')
    .replace(/<script\b[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style\b[\s\S]*?<\/style>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ')).trim();
}

function decodeFmeHtml_(value) {
  return String(value || '')
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&#0*39;/g, "'")
    .replace(/&apos;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&#0*8211;/g, '–')
    .replace(/&#0*8217;/g, '’')
    .replace(/&#0*8220;/g, '“')
    .replace(/&#0*8221;/g, '”');
}
