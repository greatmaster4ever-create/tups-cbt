/**
 * TUPS MULTI-SOURCE TEACHER RESOURCES FRAMEWORK
 * Version: 1.0
 *
 * Add this as a NEW .gs file to the existing Teacher Resources bound Apps Script.
 * Do NOT replace TeacherResourcesBackend or any FME importer.
 *
 * This module creates/updates ONLY:
 *   1. Source Connectors
 *   2. Discovery Queue
 *
 * It does not change Resources, Subjects, Classes, Categories, Settings,
 * Sources, Source Verification, or the existing website API.
 *
 * Safety:
 * - No provider is automatically scraped merely because it is registered.
 * - Only ACTIVE connectors with an approved feed URL and connector type run.
 * - Initial source registry deliberately leaves new providers in research states.
 * - Discovery writes candidates to Discovery Queue only; it never publishes.
 * - Import into Resources is intentionally not included in v1.
 */

var TUPS_MULTI_SOURCE = {
  VERSION: '1.0',
  CONNECTORS_SHEET: 'Source Connectors',
  QUEUE_SHEET: 'Discovery Queue',
  DEFAULT_MAX_ITEMS_PER_SOURCE: 50,
  FETCH_TIMEOUT_NOTE: 'Apps Script UrlFetchApp uses platform-managed timeouts.',
  CONNECTOR_HEADERS: [
    'Source Code', 'Source Name', 'Country / Region', 'Website',
    'Connector Type', 'Feed / Catalogue URL', 'Connection Status',
    'Permission Status', 'Commercial / Ads Compatibility',
    'Discovery Enabled', 'Last Checked', 'Last Successful Run',
    'Last Result', 'Items Discovered', 'Items Queued', 'Next Review',
    'Source Notes'
  ],
  QUEUE_HEADERS: [
    'Candidate ID', 'Source Code', 'Source Name', 'Title', 'Resource URL',
    'Description', 'Resource Type', 'Language', 'Country / Origin',
    'Licence', 'Licence URL', 'Source Item ID', 'Discovered At',
    'Candidate Status', 'Review Notes', 'Content Fingerprint'
  ],
  // Registration is not approval. New connectors are deliberately disabled.
  INITIAL_CONNECTORS: [
    ['FME_ELEARN', 'Federal Ministry of Education eLearn', 'Nigeria',
      'https://elearn.education.gov.ng/resources/', 'EXTERNAL_EXISTING', '',
      'EXISTING_CONNECTOR', 'REVIEW_PER_ITEM',
      'REVIEW_PER_ITEM', 'NO', '', '', 'Existing FME importer remains separate.',
      0, 0, '', 'Do not replace or modify the existing FME importer.'],
    ['NLP', 'Nigeria Learning Passport', 'Nigeria',
      'https://nlp.education.gov.ng/', 'RESEARCH', '',
      'RESEARCH_REQUIRED', 'LINK_ONLY_REVIEW',
      'REVIEW_REQUIRED', 'NO', '', '', 'Official platform and subject catalogues identified.',
      0, 0, '', 'Investigate permitted public catalogue/feed/API access. Do not bypass login.'],
    ['IGNITE', 'IGNITE Education Platform', 'Nigeria',
      'https://ignite.education.gov.ng/', 'RESEARCH', '',
      'RESEARCH_REQUIRED', 'REVIEW_REQUIRED',
      'REVIEW_REQUIRED', 'NO', '', '', 'Listed by FME as a learning platform.',
      0, 0, '', 'Inspect public catalogue and terms before any automated discovery.'],
    ['UBEC', 'Universal Basic Education Commission', 'Nigeria',
      'https://ubec.gov.ng/', 'RESEARCH', '',
      'RESEARCH_REQUIRED', 'REVIEW_REQUIRED',
      'REVIEW_REQUIRED', 'NO', '', '', 'Potential source for basic education materials.',
      0, 0, '', 'Find official resource catalogue/feed and confirm collection terms.'],
    ['FLNHUB', 'FLN Hub', 'International / Nigeria relevance',
      'https://www.flnhub.org/', 'RESEARCH', '',
      'RESEARCH_REQUIRED', 'REVIEW_REQUIRED',
      'REVIEW_REQUIRED', 'NO', '', '', 'Foundational literacy and numeracy resources.',
      0, 0, '', 'Confirm resource-level licences and permitted automated access.'],
    ['BCCAMPUS', 'BCcampus Open Collection', 'Canada / International',
      'https://collection.bccampus.ca/', 'RESEARCH', '',
      'RESEARCH_REQUIRED', 'OPEN_LICENCE_ITEM_LEVEL',
      'REVIEW_PER_ITEM', 'NO', '', '', 'Collection states materials are openly licensed; inspect each item licence.',
      0, 0, '', 'No feed/API endpoint has been verified in this setup. Do not assume bulk scraping permission.'],
    ['LIBRETEXTS', 'LibreTexts', 'United States / International',
      'https://libretexts.org/', 'RESEARCH', '',
      'RESEARCH_REQUIRED', 'OPEN_LICENCE_ITEM_LEVEL',
      'REVIEW_PER_ITEM', 'NO', '', '', 'Potential open textbook and teaching material source.',
      0, 0, '', 'Verify API/documentation, robots policy and item-level licensing.'],
    ['OER_COMMONS', 'OER Commons', 'International',
      'https://www.oercommons.org/', 'RESEARCH', '',
      'API_NOT_VERIFIED', 'OPEN_LICENCE_ITEM_LEVEL',
      'REVIEW_PER_ITEM', 'NO', '', '', 'Search supports educational metadata and licence filters.',
      0, 0, '', 'Do not use unverified API endpoints or scrape until approved.'],
    ['OPENTEXTBOOK', 'Open Textbook Library', 'United States / International',
      'https://open.umn.edu/opentextbooks', 'RESEARCH', '',
      'RESEARCH_REQUIRED', 'OPEN_LICENCE_ITEM_LEVEL',
      'REVIEW_PER_ITEM', 'NO', '', '', 'Open textbook catalogue candidate.',
      0, 0, '', 'Verify access method, robots policy and each textbook licence.'],
    ['OPENSTAX', 'OpenStax', 'United States / International',
      'https://openstax.org/', 'RESEARCH', '',
      'RESEARCH_REQUIRED', 'NONCOMMERCIAL_REVIEW',
      'ADS_COMPATIBILITY_REVIEW', 'NO', '', '', 'Useful textbooks; noncommercial terms may affect TUPS listing.',
      0, 0, '', 'No automatic inclusion until advertising/commercial compatibility is resolved.'],
    ['PHET', 'PhET Interactive Simulations', 'United States / International',
      'https://phet.colorado.edu/', 'RESEARCH', '',
      'RESEARCH_REQUIRED', 'NONCOMMERCIAL_REVIEW',
      'ADS_COMPATIBILITY_REVIEW', 'NO', '', '', 'Interactive science and mathematics simulations.',
      0, 0, '', 'Confirm commercial permission before listing on ad-supported TUPS pages.'],
    ['KHAN', 'Khan Academy', 'United States / International',
      'https://www.khanacademy.org/', 'RESEARCH', '',
      'RESEARCH_REQUIRED', 'TERMS_REVIEW',
      'ADS_COMPATIBILITY_REVIEW', 'NO', '', '', 'Lessons, exercises and instructional videos.',
      0, 0, '', 'Linking and automated access terms require review; no scraping in v1.'],
    ['CK12', 'CK-12', 'United States / International',
      'https://www.ck12.org/', 'RESEARCH', '',
      'BLOCKED_PERMISSION', 'WRITTEN_PERMISSION_REQUIRED',
      'REVIEW_REQUIRED', 'NO', '', '', 'Digital textbooks and interactive learning resources.',
      0, 0, '', 'Do not automate collection without written permission.'],
    ['UNESCO', 'UNESCO Education Resources', 'International',
      'https://www.unesco.org/en/education', 'RESEARCH', '',
      'RESEARCH_REQUIRED', 'AUTOMATION_PERMISSION_REQUIRED',
      'REVIEW_REQUIRED', 'NO', '', '', 'Potential policy, teacher and education resources.',
      0, 0, '', 'No systematic scraping or bulk extraction without authorisation.']
  ]
};


/**
 * Run once. Idempotent: creates missing tabs/headers and adds missing source codes.
 * Existing source rows and queue records are preserved.
 */
function setupTupsMultiSourceFramework() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  if (!ss) throw new Error('No active spreadsheet. Open the bound Teacher Resources spreadsheet.');

  var connectorSheet = tupsMsEnsureSheet_(ss, TUPS_MULTI_SOURCE.CONNECTORS_SHEET,
    TUPS_MULTI_SOURCE.CONNECTOR_HEADERS);
  var queueSheet = tupsMsEnsureSheet_(ss, TUPS_MULTI_SOURCE.QUEUE_SHEET,
    TUPS_MULTI_SOURCE.QUEUE_HEADERS);

  var existing = tupsMsReadRows_(connectorSheet);
  var existingCodes = {};
  existing.forEach(function(row) {
    var code = String(row[0] || '').trim();
    if (code) existingCodes[code] = true;
  });

  var additions = TUPS_MULTI_SOURCE.INITIAL_CONNECTORS.filter(function(row) {
    return !existingCodes[String(row[0])];
  });

  if (additions.length) {
    connectorSheet.getRange(connectorSheet.getLastRow() + 1, 1,
      additions.length, TUPS_MULTI_SOURCE.CONNECTOR_HEADERS.length).setValues(additions);
  }

  tupsMsStyleHeader_(connectorSheet, TUPS_MULTI_SOURCE.CONNECTOR_HEADERS.length);
  tupsMsStyleHeader_(queueSheet, TUPS_MULTI_SOURCE.QUEUE_HEADERS.length);
  connectorSheet.setFrozenRows(1);
  queueSheet.setFrozenRows(1);
  connectorSheet.autoResizeColumns(1, TUPS_MULTI_SOURCE.CONNECTOR_HEADERS.length);
  queueSheet.autoResizeColumns(1, TUPS_MULTI_SOURCE.QUEUE_HEADERS.length);

  var report = {
    success: true,
    version: TUPS_MULTI_SOURCE.VERSION,
    connectorSheet: TUPS_MULTI_SOURCE.CONNECTORS_SHEET,
    queueSheet: TUPS_MULTI_SOURCE.QUEUE_SHEET,
    registeredSources: TUPS_MULTI_SOURCE.INITIAL_CONNECTORS.length,
    newlyAddedSources: additions.length,
    existingQueueRecordsPreserved: true,
    discoveryEnabled: 0,
    note: 'Registration only. No external sites were fetched and no Resources records were changed.'
  };
  Logger.log(JSON.stringify(report, null, 2));
  return report;
}


/**
 * Lists connector readiness. No network requests and no sheet changes.
 */
function previewTupsMultiSourceRegistry() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sh = ss.getSheetByName(TUPS_MULTI_SOURCE.CONNECTORS_SHEET);
  if (!sh) throw new Error('Run setupTupsMultiSourceFramework first.');

  var rows = tupsMsReadRows_(sh);
  var result = rows.map(function(r) {
    return {
      sourceCode: r[0],
      sourceName: r[1],
      connectorType: r[4],
      connectionStatus: r[6],
      permissionStatus: r[7],
      adsCompatibility: r[8],
      discoveryEnabled: r[9],
      feedUrlConfigured: !!String(r[5] || '').trim()
    };
  });

  var summary = {
    success: true,
    sourcesRegistered: result.length,
    activeFeedConnectors: result.filter(function(x) {
      return String(x.connectionStatus).toUpperCase() === 'ACTIVE' &&
        String(x.discoveryEnabled).toUpperCase() === 'YES' && x.feedUrlConfigured;
    }).length,
    sources: result,
    note: 'This is a registry preview. No external sites were fetched.'
  };
  Logger.log(JSON.stringify(summary, null, 2));
  return summary;
}


/**
 * Runs only approved RSS, Atom or JSON feed connectors.
 * Each source is isolated: one failure does not stop other sources.
 * Discovered candidates are staged in Discovery Queue as PENDING_REVIEW.
 *
 * To activate a source, an authorised administrator must set its row to:
 *   Connector Type = RSS, ATOM or JSON
 *   Feed / Catalogue URL = verified endpoint
 *   Connection Status = ACTIVE
 *   Permission Status = APPROVED or OPEN_LICENCE_ITEM_LEVEL
 *   Discovery Enabled = YES
 *
 * OPEN_LICENCE_ITEM_LEVEL is only suitable where the source has authorised
 * the feed/catalogue access; every candidate still requires item-level licence review.
 */
function runTupsMultiSourceDiscovery() {
  var lock = LockService.getScriptLock();
  if (!lock.tryLock(10000)) throw new Error('Another TUPS discovery run is already in progress.');

  try {
    var ss = SpreadsheetApp.getActiveSpreadsheet();
    var sourceSheet = ss.getSheetByName(TUPS_MULTI_SOURCE.CONNECTORS_SHEET);
    var queueSheet = ss.getSheetByName(TUPS_MULTI_SOURCE.QUEUE_SHEET);
    if (!sourceSheet || !queueSheet) throw new Error('Run setupTupsMultiSourceFramework first.');

    var sourceData = sourceSheet.getDataRange().getValues();
    if (sourceData.length < 2) return { success: true, sourcesRun: 0, note: 'No connectors registered.' };

    var sourceHeaders = sourceData[0];
    var col = tupsMsHeaderMap_(sourceHeaders);
    var queueExisting = tupsMsExistingQueueKeys_(queueSheet);
    var summary = { success: true, sourcesRun: 0, sourcesSkipped: 0, candidatesFound: 0, queued: 0, sourceResults: [] };

    for (var i = 1; i < sourceData.length; i++) {
      var row = sourceData[i];
      var code = String(row[col['Source Code']] || '').trim();
      var type = String(row[col['Connector Type']] || '').trim().toUpperCase();
      var status = String(row[col['Connection Status']] || '').trim().toUpperCase();
      var permission = String(row[col['Permission Status']] || '').trim().toUpperCase();
      var enabled = String(row[col['Discovery Enabled']] || '').trim().toUpperCase();
      var feedUrl = String(row[col['Feed / Catalogue URL']] || '').trim();

      if (!code || status !== 'ACTIVE' || enabled !== 'YES' || !feedUrl ||
          ['RSS', 'ATOM', 'JSON'].indexOf(type) === -1 ||
          ['APPROVED', 'OPEN_LICENCE_ITEM_LEVEL'].indexOf(permission) === -1) {
        summary.sourcesSkipped++;
        continue;
      }

      var sourceResult = { sourceCode: code, sourceName: row[col['Source Name']], success: false };
      try {
        var items = tupsMsFetchFeed_(type, feedUrl);
        var sourceName = String(row[col['Source Name']] || code);
        var newRows = [];
        items.slice(0, TUPS_MULTI_SOURCE.DEFAULT_MAX_ITEMS_PER_SOURCE).forEach(function(item) {
          var url = tupsMsSafeUrl_(item.url);
          var title = tupsMsClean_(item.title);
          if (!url || !title) return;
          var key = code + '|' + url.toLowerCase();
          if (queueExisting[key]) return;

          var candidateId = Utilities.getUuid();
          var fingerprint = Utilities.base64EncodeWebSafe(
            Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, (title + '|' + url).toLowerCase())
          );
          newRows.push([
            candidateId, code, sourceName, title, url,
            tupsMsClean_(item.description), 'Unclassified',
            tupsMsClean_(item.language), tupsMsClean_(item.country),
            tupsMsClean_(item.license), tupsMsSafeUrl_(item.licenseUrl) || '',
            tupsMsClean_(item.itemId), new Date(), 'PENDING_REVIEW',
            'Verify Nigerian curriculum relevance, resource quality and item-level licence before publication.',
            fingerprint
          ]);
          queueExisting[key] = true;
        });

        if (newRows.length) {
          queueSheet.getRange(queueSheet.getLastRow() + 1, 1, newRows.length,
            TUPS_MULTI_SOURCE.QUEUE_HEADERS.length).setValues(newRows);
        }

        sourceResult.success = true;
        sourceResult.itemsFound = items.length;
        sourceResult.itemsQueued = newRows.length;
        sourceResult.itemsSkippedAsDuplicatesOrInvalid = Math.max(0, items.length - newRows.length);
        summary.sourcesRun++;
        summary.candidatesFound += items.length;
        summary.queued += newRows.length;

        sourceData[i][col['Last Checked']] = new Date();
        sourceData[i][col['Last Successful Run']] = new Date();
        sourceData[i][col['Last Result']] = 'SUCCESS';
        sourceData[i][col['Items Discovered']] = Number(row[col['Items Discovered']] || 0) + items.length;
        sourceData[i][col['Items Queued']] = Number(row[col['Items Queued']] || 0) + newRows.length;
      } catch (err) {
        sourceResult.error = String(err && err.message ? err.message : err);
        sourceData[i][col['Last Checked']] = new Date();
        sourceData[i][col['Last Result']] = 'ERROR: ' + sourceResult.error.substring(0, 400);
      }
      summary.sourceResults.push(sourceResult);
    }

    sourceSheet.getRange(1, 1, sourceData.length, sourceData[0].length).setValues(sourceData);
    summary.note = 'Only approved, active RSS/Atom/JSON feed connectors were fetched. Candidates remain in Discovery Queue; nothing was published or added to Resources.';
    Logger.log(JSON.stringify(summary, null, 2));
    return summary;
  } finally {
    lock.releaseLock();
  }
}


/**
 * Helper: feed retrieval. Feed URLs must be verified and approved before activation.
 */
function tupsMsFetchFeed_(type, url) {
  var safeUrl = tupsMsSafeUrl_(url);
  if (!safeUrl) throw new Error('Invalid HTTPS feed URL.');
  var response = UrlFetchApp.fetch(safeUrl, {
    method: 'get',
    muteHttpExceptions: true,
    followRedirects: true,
    headers: { 'User-Agent': 'TUPS-Teacher-Resources/1.0 (+https://info.tupstechnologies.com)' }
  });
  var status = response.getResponseCode();
  if (status < 200 || status >= 300) throw new Error('Feed returned HTTP ' + status + ': ' + safeUrl);
  var body = response.getContentText();
  if (body.length > 5000000) throw new Error('Feed exceeds 5 MB safety limit.');

  if (type === 'JSON') {
    var parsed = JSON.parse(body);
    var entries = Array.isArray(parsed) ? parsed : (parsed.items || parsed.resources || parsed.results || []);
    return entries.map(function(x) {
      return {
        title: x.title || x.name,
        url: x.url || x.link || x.href || x.resource_url,
        description: x.description || x.summary || x.excerpt,
        language: x.language || x.lang,
        country: x.country || x.origin,
        license: x.license || x.licence,
        licenseUrl: x.license_url || x.licence_url,
        itemId: x.id || x.identifier
      };
    });
  }

  var doc = XmlService.parse(body);
  var root = doc.getRootElement();
  var ns = root.getNamespace();
  var entriesXml = [];
  if (type === 'ATOM') {
    entriesXml = root.getChildren('entry', ns);
    return entriesXml.map(function(entry) {
      var link = '';
      entry.getChildren('link', ns).some(function(el) {
        var rel = el.getAttribute('rel');
        if (!rel || rel.getValue() === 'alternate') {
          var href = el.getAttribute('href');
          if (href) link = href.getValue();
          return !!link;
        }
        return false;
      });
      return {
        title: tupsMsXmlText_(entry, 'title', ns),
        url: link,
        description: tupsMsXmlText_(entry, 'summary', ns) || tupsMsXmlText_(entry, 'content', ns),
        itemId: tupsMsXmlText_(entry, 'id', ns),
        language: ''
      };
    });
  }

  // RSS 2.0
  var channel = root.getChild('channel');
  if (!channel) throw new Error('Unrecognised RSS feed: channel element missing.');
  entriesXml = channel.getChildren('item');
  return entriesXml.map(function(item) {
    return {
      title: tupsMsXmlText_(item, 'title'),
      url: tupsMsXmlText_(item, 'link'),
      description: tupsMsXmlText_(item, 'description'),
      itemId: tupsMsXmlText_(item, 'guid')
    };
  });
}


function tupsMsXmlText_(element, childName, namespace) {
  var child = namespace ? element.getChild(childName, namespace) : element.getChild(childName);
  return child ? child.getText() : '';
}


function tupsMsEnsureSheet_(ss, name, headers) {
  var sh = ss.getSheetByName(name);
  if (!sh) sh = ss.insertSheet(name);
  if (sh.getLastRow() === 0) {
    sh.getRange(1, 1, 1, headers.length).setValues([headers]);
    return sh;
  }

  var current = sh.getRange(1, 1, 1, Math.max(sh.getLastColumn(), 1)).getValues()[0];
  var missing = headers.filter(function(h) { return current.indexOf(h) === -1; });
  if (missing.length) {
    sh.getRange(1, current.length + 1, 1, missing.length).setValues([missing]);
  }
  return sh;
}


function tupsMsReadRows_(sheet) {
  if (sheet.getLastRow() < 2) return [];
  return sheet.getRange(2, 1, sheet.getLastRow() - 1, sheet.getLastColumn()).getValues();
}


function tupsMsStyleHeader_(sheet, count) {
  sheet.getRange(1, 1, 1, count).setFontWeight('bold').setWrap(true);
}


function tupsMsHeaderMap_(headers) {
  var out = {};
  headers.forEach(function(h, i) { out[String(h)] = i; });
  return out;
}


function tupsMsExistingQueueKeys_(sheet) {
  var out = {};
  if (sheet.getLastRow() < 2) return out;
  var data = sheet.getRange(2, 1, sheet.getLastRow() - 1, 5).getValues();
  data.forEach(function(r) {
    var code = String(r[1] || '').trim();
    var url = String(r[4] || '').trim().toLowerCase();
    if (code && url) out[code + '|' + url] = true;
  });
  return out;
}


function tupsMsSafeUrl_(value) {
  var s = String(value || '').trim();
  if (!/^https:\/\/[^\\s]+$/i.test(s)) return '';
  if (/[\r\n<>]/.test(s)) return '';
  return s;
}


function tupsMsClean_(value) {
  return String(value == null ? '' : value)
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<[^>]*>/g, ' ')
    .replace(/&nbsp;/gi, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/&quot;/gi, '"')
    .replace(/&#39;/g, "'")
    .replace(/\s+/g, ' ')
    .trim()
    .substring(0, 3000);
}
