/**
 * TUPS BCcampus Connector Diagnostic v1.0
 * Add as a NEW .gs file to the Teacher Resources Apps Script project.
 * Diagnostic only: no catalogue imports, no sheet writes, no publication.
 * Checks public robots.txt, sitemap.xml, catalogue shell and limited first-party JS.
 */
var TUPS_BCC_DIAG = {
  BASE: 'https://collection.bccampus.ca',
  ROBOTS: 'https://collection.bccampus.ca/robots.txt',
  SITEMAP: 'https://collection.bccampus.ca/sitemap.xml',
  MAX_SCRIPT_FILES: 4,
  MAX_SCRIPT_CHARS: 1200000,
  USER_AGENT: 'TUPS-Teacher-Resources-Research/1.0 (+https://info.tupstechnologies.com)'
};

function previewTupsBcCampusConnectorReadiness() {
  var report = {
    success: false,
    source: 'BCcampus B.C. Open Collection',
    checkedAt: new Date().toISOString(),
    mode: 'DIAGNOSTIC_ONLY',
    robots: null,
    sitemap: null,
    catalogue: null,
    scriptsInspected: [],
    possibleApiRoutes: [],
    note: 'No resources were imported, no spreadsheet tabs or rows were changed, and nothing was published.'
  };

  try {
    var robots = tupsBccFetch_(TUPS_BCC_DIAG.ROBOTS, 250000);
    report.robots = {
      httpStatus: robots.status,
      preview: robots.body.substring(0, 3500),
      blocksEntireSite: tupsBccRobotsBlocksRoot_(robots.body)
    };
    if (robots.status < 200 || robots.status >= 300) {
      report.finding = 'Could not verify robots.txt. No catalogue pages were fetched.';
      Logger.log(JSON.stringify(report, null, 2));
      return report;
    }
    if (report.robots.blocksEntireSite) {
      report.finding = 'robots.txt appears to disallow the entire site for general crawlers. No catalogue pages were fetched.';
      Logger.log(JSON.stringify(report, null, 2));
      return report;
    }

    var sitemap = tupsBccFetch_(TUPS_BCC_DIAG.SITEMAP, 500000);
    report.sitemap = {
      httpStatus: sitemap.status,
      contentType: sitemap.contentType,
      preview: sitemap.body.substring(0, 1800),
      urlSamples: tupsBccExtractUrls_(sitemap.body, 12)
    };

    var home = tupsBccFetch_(TUPS_BCC_DIAG.BASE + '/', 700000);
    report.catalogue = {
      httpStatus: home.status,
      finalUrl: home.finalUrl,
      contentType: home.contentType,
      htmlLength: home.body.length,
      title: tupsBccExtractTitle_(home.body),
      scriptCount: (home.body.match(/<script\b/gi) || []).length,
      scriptSamples: tupsBccExtractScripts_(home.body, TUPS_BCC_DIAG.BASE).slice(0, 12)
    };

    if (home.status >= 200 && home.status < 300) {
      var scripts = tupsBccExtractScripts_(home.body, TUPS_BCC_DIAG.BASE).slice(0, TUPS_BCC_DIAG.MAX_SCRIPT_FILES);
      scripts.forEach(function(scriptUrl) {
        try {
          var js = tupsBccFetch_(scriptUrl, TUPS_BCC_DIAG.MAX_SCRIPT_CHARS);
          var routes = tupsBccExtractRoutes_(js.body);
          report.scriptsInspected.push({
            url: scriptUrl,
            httpStatus: js.status,
            contentLength: js.body.length,
            possibleRoutes: routes.slice(0, 20)
          });
          routes.forEach(function(route) {
            if (report.possibleApiRoutes.indexOf(route) === -1) report.possibleApiRoutes.push(route);
          });
        } catch (scriptErr) {
          report.scriptsInspected.push({ url: scriptUrl, error: String(scriptErr).substring(0, 250) });
        }
      });
    }

    report.success = home.status >= 200 && home.status < 300;
    report.finding = report.possibleApiRoutes.length
      ? 'Public application assets expose possible catalogue/API routes for further verification. These are not approved endpoints yet.'
      : 'No clear API routes were identified in the limited public assets. Do not guess endpoints or scrape the catalogue.';
  } catch (err) {
    report.error = String(err && err.message ? err.message : err);
  }

  Logger.log(JSON.stringify(report, null, 2));
  return report;
}

function tupsBccFetch_(url, maxChars) {
  var response = UrlFetchApp.fetch(url, {
    method: 'get',
    muteHttpExceptions: true,
    followRedirects: true,
    headers: { 'User-Agent': TUPS_BCC_DIAG.USER_AGENT }
  });
  var status = response.getResponseCode();
  var body = response.getContentText();
  if (body.length > maxChars) body = body.substring(0, maxChars);
  var headers = response.getAllHeaders();
  var contentType = headers['Content-Type'] || headers['content-type'] || '';
  return {
    status: status,
    body: body,
    finalUrl: url,
    contentType: String(contentType)
  };
}

function tupsBccRobotsBlocksRoot_(body) {
  var lines = String(body || '').split(/\r?\n/);
  var activeWildcard = false;
  for (var i = 0; i < lines.length; i++) {
    var line = lines[i].replace(/#.*/, '').trim();
    if (!line) continue;
    var m = line.match(/^user-agent\s*:\s*(.+)$/i);
    if (m) {
      activeWildcard = m[1].trim() === '*';
      continue;
    }
    if (activeWildcard && /^disallow\s*:\s*\/$/i.test(line)) return true;
  }
  return false;
}

function tupsBccExtractScripts_(html, base) {
  var out = [];
  var re = /<script\b[^>]*\bsrc=["']([^"']+)["'][^>]*>/gi;
  var m;
  while ((m = re.exec(html)) !== null) {
    var src = m[1].trim();
    if (src.indexOf('//') === 0) src = 'https:' + src;
    else if (src.charAt(0) === '/') src = base + src;
    else if (!/^https?:\/\//i.test(src)) src = base + '/' + src.replace(/^\.\//, '');
    if (/^https:\/\//i.test(src) && out.indexOf(src) === -1) out.push(src);
  }
  return out;
}

function tupsBccExtractTitle_(html) {
  var m = String(html).match(/<title[^>]*>([\s\S]*?)<\/title>/i);
  return m ? m[1].replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim() : '';
}

function tupsBccExtractUrls_(xml, limit) {
  var out = [];
  var re = /<loc>\s*([^<]+)\s*<\/loc>/gi;
  var m;
  while ((m = re.exec(xml)) !== null && out.length < limit) out.push(m[1].trim());
  return out;
}

function tupsBccExtractRoutes_(js) {
  var out = [];
  var patterns = [
    /["']([^"']*(?:\/api\/|\/graphql|\/search|\/resources|\/courses|\/textbooks|\/catalogue|\/catalog|\/materials)[^"']*)["']/gi,
    /baseURL\s*[:=]\s*["']([^"']+)["']/gi
  ];
  patterns.forEach(function(re) {
    var m;
    while ((m = re.exec(js)) !== null && out.length < 100) {
      var value = m[1];
      if (value && value.length < 260 && out.indexOf(value) === -1) out.push(value);
    }
  });
  return out;
}
