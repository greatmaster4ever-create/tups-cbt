/**
 * TUPS Teacher Resources - FME eLearn Connector (Phase 1: Resilient Safe Discovery Test)
 * Add this as a NEW .gs file to the existing Teacher Resources Apps Script project.
 * It does not replace the existing backend and does not modify any catalogue rows.
 * It only fetches the public catalogue page and robots.txt, then logs diagnostics.
 */

var TUPS_FME_CONNECTOR = {
  SOURCE_NAME: 'Federal Ministry of Education eLearn',
  BASE_URL: 'https://elearn.education.gov.ng',
  RESOURCE_URL: 'https://elearn.education.gov.ng/resources/',
  ROBOTS_URL: 'https://elearn.education.gov.ng/robots.txt',
  TIMEOUT_NOTE: 'Transient DNS/network errors are retried up to three times.'

};

/** Run this first. No spreadsheet data is changed. */
function testTupsFmeElearnConnection() {
  var report = {
    source: TUPS_FME_CONNECTOR.SOURCE_NAME,
    checkedAt: new Date().toISOString(),
    robots: null,
    catalogue: null,
    findings: []
  };

  var robotsResponse;
  try {
    robotsResponse = fetchFmeWithRetry_(TUPS_FME_CONNECTOR.ROBOTS_URL, {
      method: 'get', muteHttpExceptions: true, followRedirects: true,
      headers: { 'User-Agent': 'TUPS-TeacherResources/1.0 (educational resource link catalogue)' }
    }, 'robots.txt');
    var robotsCode = robotsResponse.getResponseCode();
    var robotsText = robotsResponse.getContentText();
    report.robots = { httpStatus: robotsCode, preview: robotsText.substring(0, 2500) };
    if (robotsCode >= 400) report.findings.push('robots.txt could not be read successfully; do not start automated collection until reviewed.');
    var robotsPolicy = parseFmeRobotsPolicy_(robotsText);
    report.robots.policyForAllCrawlers = robotsPolicy;
    if (robotsPolicy.blocksEntireSite) {
      report.findings.push('robots.txt explicitly disallows the site root (Disallow: /) for all crawlers. Catalogue fetching is stopped.');
      Logger.log(JSON.stringify(report, null, 2));
      return report;
    }
    report.findings.push(robotsPolicy.disallowedPaths.length
      ? 'robots.txt restricts selected paths only; public catalogue paths are not blocked by the site-wide rule.'
      : 'No site-wide or path-specific Disallow rule was found for all crawlers.');
  } catch (err) {
    report.robots = { error: String(err) };
    report.findings.push('Could not verify robots.txt. No catalogue page was fetched.');
    Logger.log(JSON.stringify(report, null, 2));
    return report;
  }

  try {
    var pageResponse = UrlFetchApp.fetch(TUPS_FME_CONNECTOR.RESOURCE_URL, {
      method: 'get', muteHttpExceptions: true, followRedirects: true,
      headers: {
        'User-Agent': 'TUPS-TeacherResources/1.0 (educational resource link catalogue)',
        'Accept': 'text/html,application/xhtml+xml'
      }
    });
    var status = pageResponse.getResponseCode();
    var html = pageResponse.getContentText();
    var titleMatch = html.match(/<title[^>]*>([\s\S]*?)<\/title>/i);
    var headings = extractFmeHeadings_(html);
    var anchors = extractFmeAnchors_(html);
    var pagination = html.match(/(?:e-page-[a-z0-9_-]+|page\/)[^"'\s<>]{0,100}/gi) || [];
    report.catalogue = {
      httpStatus: status,
      finalUrl: pageResponse.getHeaders()['X-Final-URL'] || TUPS_FME_CONNECTOR.RESOURCE_URL,
      htmlLength: html.length,
      pageTitle: titleMatch ? cleanFmeText_(titleMatch[1]) : '(title not detected)',
      headings: headings.slice(0, 35),
      anchorSamples: anchors.slice(0, 45),
      paginationSamples: uniqueFmeValues_(pagination).slice(0, 20),
      htmlPreview: html.substring(0, 1200)
    };
    if (status < 200 || status >= 300) report.findings.push('Catalogue returned a non-success HTTP status.');
    if (headings.length === 0) report.findings.push('No headings were extracted; page may be rendered dynamically or use a different card structure.');
    report.findings.push('This is a read-only diagnostic. No resource records were imported or published.');
  } catch (err2) {
    report.catalogue = { error: String(err2) };
    report.findings.push('Catalogue request failed.');
  }

  Logger.log(JSON.stringify(report, null, 2));
  return report;
}


/**
 * Retry transient DNS/network exceptions and temporary server responses.
 * Delays are 1s, 2s, then 4s. Fails closed after the final attempt.
 * This does not bypass robots.txt or access controls.
 */
function fetchFmeWithRetry_(url, options, label) {
  var delays = [1000, 2000, 4000];
  var lastError = null;

  for (var attempt = 0; attempt < 4; attempt++) {
    try {
      var response = UrlFetchApp.fetch(url, options);
      var code = response.getResponseCode();

      if ((code === 429 || code >= 500) && attempt < 3) {
        Utilities.sleep(delays[attempt]);
        continue;
      }
      return response;
    } catch (err) {
      lastError = err;
      if (attempt < 3) {
        Logger.log(label + ' request attempt ' + (attempt + 1) +
          ' failed: ' + String(err) + '. Retrying.');
        Utilities.sleep(delays[attempt]);
      }
    }
  }

  throw new Error(label + ' request failed after 4 attempts. Last error: ' +
    String(lastError || 'temporary HTTP server failure'));
}

/**
 * Reads the robots.txt group for User-agent: *.
 * A path is considered a site-wide block only when the directive is exactly
 * "Disallow: /". For example, "Disallow: /wp-admin/" does NOT block the
 * public website or its resource catalogue.
 */
function parseFmeRobotsPolicy_(robotsText) {
  var lines = String(robotsText || '').split(/\r?\n/);
  var groups = [];
  var currentAgents = [];
  var currentDirectives = [];

  function finishGroup_() {
    if (currentAgents.length || currentDirectives.length) {
      groups.push({
        agents: currentAgents.slice(),
        directives: currentDirectives.slice()
      });
    }
    currentAgents = [];
    currentDirectives = [];
  }

  lines.forEach(function(rawLine) {
    var line = rawLine.replace(/#.*$/, '').trim();
    if (!line) {
      if (currentAgents.length || currentDirectives.length) finishGroup_();
      return;
    }
    var match = line.match(/^([^:]+)\s*:\s*(.*)$/);
    if (!match) return;
    var field = match[1].trim().toLowerCase();
    var value = match[2].trim();

    if (field === 'user-agent') {
      // A new User-agent after directives begins a new group.
      if (currentDirectives.length) finishGroup_();
      currentAgents.push(value.toLowerCase());
    } else if (field === 'disallow' || field === 'allow') {
      currentDirectives.push({ field: field, path: value });
    }
  });
  finishGroup_();

  var wildcardDirectives = [];
  groups.forEach(function(group) {
    if (group.agents.indexOf('*') !== -1) {
      wildcardDirectives = wildcardDirectives.concat(group.directives);
    }
  });

  var disallowedPaths = wildcardDirectives
    .filter(function(item) { return item.field === 'disallow' && item.path !== ''; })
    .map(function(item) { return item.path; });

  return {
    wildcardGroupsFound: groups.some(function(group) {
      return group.agents.indexOf('*') !== -1;
    }),
    disallowedPaths: disallowedPaths,
    allowedPaths: wildcardDirectives
      .filter(function(item) { return item.field === 'allow' && item.path !== ''; })
      .map(function(item) { return item.path; }),
    blocksEntireSite: disallowedPaths.some(function(path) {
      return path === '/';
    })
  };
}

/** Extract visible heading text for diagnostics only. */
function extractFmeHeadings_(html) {
  var out = [], re = /<h[1-6]\b[^>]*>([\s\S]*?)<\/h[1-6]>/gi, m;
  while ((m = re.exec(html)) !== null) {
    var value = cleanFmeText_(m[1]);
    if (value && out.indexOf(value) === -1) out.push(value);
  }
  return out;
}

/** Extract anchor text and href samples for diagnostics only. */
function extractFmeAnchors_(html) {
  var out = [], re = /<a\b([^>]*)>([\s\S]*?)<\/a>/gi, m;
  while ((m = re.exec(html)) !== null) {
    var hrefMatch = m[1].match(/href\s*=\s*["']([^"']+)["']/i);
    if (!hrefMatch) continue;
    var href = decodeFmeEntities_(hrefMatch[1]);
    var label = cleanFmeText_(m[2]);
    if (!label || label.length < 3 || label.length > 180) continue;
    if (/^(home|about|contact|login|register|next|previous|read more|learn more|report|text|image)$/i.test(label)) continue;
    out.push({ text: label, href: href });
    if (out.length >= 100) break;
  }
  return out;
}

function cleanFmeText_(value) {
  return decodeFmeEntities_(String(value || '').replace(/<script\b[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style\b[\s\S]*?<\/style>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ')).trim();
}

function decodeFmeEntities_(value) {
  return String(value || '').replace(/&amp;/g, '&').replace(/&quot;/g, '"')
    .replace(/&#0*39;/g, "'").replace(/&apos;/g, "'")
    .replace(/&nbsp;/g, ' ').replace(/&lt;/g, '<').replace(/&gt;/g, '>');
}

function uniqueFmeValues_(values) {
  var seen = {};
  return values.filter(function(value) {
    if (seen[value]) return false;
    seen[value] = true;
    return true;
  });
}
