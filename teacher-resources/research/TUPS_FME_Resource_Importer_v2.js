/**
 * TUPS TEACHER RESOURCES — FME eLEARN CATALOGUE IMPORTER
 * Version 2.0 — follows the pagination links supplied by FME.
 *
 * Add this as a NEW .gs file in the existing Teacher Resources Apps Script
 * project. Do NOT replace TeacherResourcesBackend.gs or any other module.
 *
 * Safety:
 * - Reads public FME catalogue listing pages only.
 * - Extracts resource-card title and destination URL from h3.loop-title.
 * - Adds new records as Draft only; never publishes or downloads documents.
 * - Deduplicates against existing Resources > File URL values.
 * - Never overwrites or deletes existing resource rows.
 * - Follows the actual Elementor pagination query parameter found in FME's
 *   page HTML (e-page-714960a4), rather than guessing /page/2/ URLs.
 *
 * Run previewTupsFmeImportBatchV2() first. It makes no sheet changes.
 * Then run importTupsFmeResourcesBatchV2() to add the first Draft batch.
 */

var TUPS_FME_IMPORTER_V2 = {
  BASE_URL: 'https://elearn.education.gov.ng',
  CATALOGUE_URL: 'https://elearn.education.gov.ng/resources/',
  SOURCE_NAME: 'Federal Ministry of Education eLearn',
  SOURCE_LABEL: 'FME eLearn catalogue',
  PAGINATION_PARAMETER: 'e-page-714960a4',
  PAGES_PER_RUN: 2,
  MAX_NEW_RECORDS_PER_RUN: 30,
  USER_AGENT: 'TUPS Teacher Resources catalogue link indexer',
  PROPERTY_NEXT_URL: 'TUPS_FME_NEXT_URL_V2'
};

/** Preview up to two linked catalogue pages. No spreadsheet writes/checkpoint changes. */
function previewTupsFmeImportBatchV2() {
  var currentUrl = TUPS_FME_IMPORTER_V2.CATALOGUE_URL;
  var currentPage = 1;
  var all = [];
  var inspected = [];

  for (var i = 0; i < TUPS_FME_IMPORTER_V2.PAGES_PER_RUN; i++) {
    var fetched = tupsFmeV2FetchPage_(currentUrl);
    if (!fetched.ok) throw new Error('FME catalogue page ' + currentPage + ' failed: ' + fetched.error);
    var cards = tupsFmeV2ExtractCards_(fetched.html);
    all = all.concat(cards);
    inspected.push({page: currentPage, url: currentUrl, cardsFound: cards.length});
    var next = tupsFmeV2FindNextPage_(fetched.html, currentUrl, currentPage);
    if (!next) break;
    currentUrl = next.url;
    currentPage = next.page;
  }

  var existing = tupsFmeV2GetExistingUrlSet_();
  var fresh = all.filter(function(item) { return !existing[item.url]; });
  Logger.log(JSON.stringify({
    success: true,
    mode: 'PREVIEW_ONLY',
    pagesInspected: inspected,
    cardsFound: all.length,
    newUniqueCandidates: fresh.length,
    samples: fresh.slice(0, 12).map(function(x) { return {title: x.title, url: x.url}; }),
    nextPageUrl: currentUrl,
    note: 'No spreadsheet records were added, changed, or checkpointed.'
  }, null, 2));
}

/** Imports up to 30 new catalogue links as Drafts, following FME's own next links. */
function importTupsFmeResourcesBatchV2() {
  var lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    var ss = SpreadsheetApp.getActiveSpreadsheet();
    if (!ss) throw new Error('Open the Teacher Resources spreadsheet-bound Apps Script project.');
    var sheet = ss.getSheetByName('Resources');
    if (!sheet) throw new Error('Resources sheet was not found.');
    var headers = sheet.getRange(1, 1, 1, sheet.getLastColumn()).getDisplayValues()[0].map(function(x) { return String(x).trim(); });
    var required = ['Resource ID', 'Title', 'File URL', 'Status', 'Date Added', 'Last Updated', 'Source', 'Copyright / Licence'];
    required.forEach(function(h) { if (headers.indexOf(h) === -1) throw new Error('Resources sheet is missing required column: ' + h); });

    var props = PropertiesService.getScriptProperties();
    var currentUrl = props.getProperty(TUPS_FME_IMPORTER_V2.PROPERTY_NEXT_URL) || TUPS_FME_IMPORTER_V2.CATALOGUE_URL;
    var currentPage = tupsFmeV2PageNumber_(currentUrl) || 1;
    var existing = tupsFmeV2GetExistingUrlSet_();
    var rowsToAdd = [];
    var inspected = [];
    var hasNext = true;

    for (var p = 0; p < TUPS_FME_IMPORTER_V2.PAGES_PER_RUN && hasNext; p++) {
      var fetched = tupsFmeV2FetchPage_(currentUrl);
      if (!fetched.ok) throw new Error('FME catalogue page ' + currentPage + ' failed: ' + fetched.error);
      var cards = tupsFmeV2ExtractCards_(fetched.html);
      inspected.push({page: currentPage, url: currentUrl, cardsFound: cards.length});

      for (var c = 0; c < cards.length; c++) {
        var item = cards[c];
        if (existing[item.url]) continue;
        var record = {
          'Resource ID': Utilities.getUuid(),
          'Title': item.title,
          'Education Level': '',
          'Class': '',
          'Subject': '',
          'Term': '',
          'Resource Type': 'Teaching Materials',
          'Topic': '',
          'Description': 'Discovered in the public FME eLearn resource catalogue. Subject and class classification pending review.',
          'File Name': '',
          'File URL': item.url,
          'Status': 'Draft',
          'Date Added': new Date(),
          'Last Updated': new Date(),
          'Source': TUPS_FME_IMPORTER_V2.SOURCE_LABEL,
          'Contributor': TUPS_FME_IMPORTER_V2.SOURCE_NAME,
          'Copyright / Licence': 'Not established from catalogue listing. Verify destination resource licence and permitted use before publishing.',
          'Featured': 'No',
          'Thumbnail URL': ''
        };
        rowsToAdd.push(headers.map(function(h) { return Object.prototype.hasOwnProperty.call(record, h) ? record[h] : ''; }));
        existing[item.url] = true;
        if (rowsToAdd.length >= TUPS_FME_IMPORTER_V2.MAX_NEW_RECORDS_PER_RUN) break;
      }

      if (rowsToAdd.length >= TUPS_FME_IMPORTER_V2.MAX_NEW_RECORDS_PER_RUN) {
        var nextAfterCurrent = tupsFmeV2FindNextPage_(fetched.html, currentUrl, currentPage);
        if (nextAfterCurrent) {
          currentUrl = nextAfterCurrent.url;
          currentPage = nextAfterCurrent.page;
        }
        break;
      }

      var nextPage = tupsFmeV2FindNextPage_(fetched.html, currentUrl, currentPage);
      if (!nextPage) {
        hasNext = false;
      } else {
        currentUrl = nextPage.url;
        currentPage = nextPage.page;
      }
    }

    if (rowsToAdd.length) {
      sheet.getRange(sheet.getLastRow() + 1, 1, rowsToAdd.length, headers.length).setValues(rowsToAdd);
    }
    if (hasNext) props.setProperty(TUPS_FME_IMPORTER_V2.PROPERTY_NEXT_URL, currentUrl);
    else props.deleteProperty(TUPS_FME_IMPORTER_V2.PROPERTY_NEXT_URL);

    var summary = {
      success: true,
      importedAsDrafts: rowsToAdd.length,
      pagesInspected: inspected,
      nextPageUrl: hasNext ? currentUrl : null,
      published: 0,
      existingRecordsChanged: 0,
      note: 'No documents were downloaded or copied. New records remain Draft pending classification and licence review.'
    };
    Logger.log(JSON.stringify(summary, null, 2));
    return summary;
  } finally {
    lock.releaseLock();
  }
}

/** Resets only the V2 pagination checkpoint. Does not touch sheet records. */
function resetTupsFmeImporterCheckpointV2() {
  PropertiesService.getScriptProperties().deleteProperty(TUPS_FME_IMPORTER_V2.PROPERTY_NEXT_URL);
  Logger.log('FME V2 importer checkpoint reset. No spreadsheet records were deleted.');
}

function tupsFmeV2FetchPage_(url) {
  try {
    var response = UrlFetchApp.fetch(url, {
      method: 'get',
      followRedirects: true,
      muteHttpExceptions: true,
      headers: {'User-Agent': TUPS_FME_IMPORTER_V2.USER_AGENT, 'Accept': 'text/html,application/xhtml+xml'}
    });
    var code = response.getResponseCode();
    if (code < 200 || code >= 300) return {ok: false, error: 'HTTP ' + code + ' for ' + url};
    return {ok: true, html: response.getContentText()};
  } catch (e) {
    return {ok: false, error: String(e && e.message || e)};
  }
}

/** Reads the real Elementor pagination links from the returned HTML. */
function tupsFmeV2FindNextPage_(html, currentUrl, currentPage) {
  var anchorRegex = /<a\b[^>]*href\s*=\s*(["'])(.*?)\1[^>]*>([\s\S]*?)<\/a>/gi;
  var match;
  var candidates = [];
  while ((match = anchorRegex.exec(html)) !== null) {
    var href = tupsFmeV2DecodeHtml_(match[2]).trim();
    var text = tupsFmeV2CleanText_(match[3]);
    if (!href || href.charAt(0) === '#') continue;
    var paramPattern = new RegExp('[?&]' + TUPS_FME_IMPORTER_V2.PAGINATION_PARAMETER + '=(\\d+)', 'i');
    var pageMatch = href.match(paramPattern);
    if (!pageMatch) continue;
    var page = Number(pageMatch[1]);
    if (page <= currentPage) continue;
    // Prefer the closest higher page exposed by the catalogue pagination.
    var absolute = href.indexOf('http') === 0 ? href : (href.indexOf('//') === 0 ? 'https:' + href : TUPS_FME_IMPORTER_V2.BASE_URL + (href.charAt(0) === '/' ? href : '/' + href));
    candidates.push({page: page, url: absolute, text: text});
  }
  if (!candidates.length) return null;
  candidates.sort(function(a, b) { return a.page - b.page; });
  return {page: candidates[0].page, url: candidates[0].url};
}

function tupsFmeV2PageNumber_(url) {
  var pattern = new RegExp('[?&]' + TUPS_FME_IMPORTER_V2.PAGINATION_PARAMETER + '=(\\d+)', 'i');
  var match = String(url || '').match(pattern);
  return match ? Number(match[1]) : 1;
}

function tupsFmeV2ExtractCards_(html) {
  var output = [];
  var regex = /<h3\b[^>]*class=["'][^"']*\bloop-title\b[^"']*["'][^>]*>[\s\S]*?<a\b[^>]*href=["']([^"']+)["'][^>]*>([\s\S]*?)<\/a>[\s\S]*?<\/h3>/gi;
  var match;
  var localSeen = {};
  while ((match = regex.exec(html)) !== null) {
    var url = tupsFmeV2CanonicalUrl_(tupsFmeV2DecodeHtml_(match[1]));
    var title = tupsFmeV2CleanText_(match[2]);
    if (!title || !url || !/^https?:\/\//i.test(url)) continue;
    if (/^(home|resources|platforms|talk to us|log in|my account|teachers|learners)$/i.test(title)) continue;
    if (localSeen[url]) continue;
    localSeen[url] = true;
    output.push({title: title, url: url});
  }
  return output;
}

function tupsFmeV2GetExistingUrlSet_() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  if (!ss) throw new Error('Open the Teacher Resources spreadsheet-bound Apps Script project.');
  var sheet = ss.getSheetByName('Resources');
  if (!sheet) throw new Error('Resources sheet was not found.');
  var headers = sheet.getRange(1, 1, 1, sheet.getLastColumn()).getDisplayValues()[0].map(function(x) { return String(x).trim(); });
  var urlColumn = headers.indexOf('File URL');
  if (urlColumn < 0) throw new Error('Resources sheet is missing the File URL column.');
  var set = {};
  if (sheet.getLastRow() > 1) {
    sheet.getRange(2, urlColumn + 1, sheet.getLastRow() - 1, 1).getDisplayValues().forEach(function(row) {
      var key = tupsFmeV2CanonicalUrl_(row[0]);
      if (key) set[key] = true;
    });
  }
  return set;
}

function tupsFmeV2CanonicalUrl_(url) {
  var value = String(url || '').trim().replace(/#.*$/, '');
  if (value.indexOf('//') === 0) value = 'https:' + value;
  if (value.charAt(0) === '/') value = TUPS_FME_IMPORTER_V2.BASE_URL + value;
  if (!/^https?:\/\//i.test(value)) return '';
  value = value.replace(/[?&](utm_[^=]+|fbclid|gclid)=[^&]*/gi, '').replace(/[?&]$/, '');
  return value;
}

function tupsFmeV2CleanText_(html) {
  return tupsFmeV2DecodeHtml_(String(html || '').replace(/<script[\s\S]*?<\/script>/gi, ' ').replace(/<style[\s\S]*?<\/style>/gi, ' ').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ')).trim();
}

function tupsFmeV2DecodeHtml_(value) {
  return String(value || '')
    .replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#0*39;/g, "'")
    .replace(/&#8217;|&rsquo;/g, '’').replace(/&#8216;|&lsquo;/g, '‘')
    .replace(/&#8220;|&ldquo;/g, '“').replace(/&#8221;|&rdquo;/g, '”')
    .replace(/&#8211;|&ndash;/g, '–').replace(/&#8212;|&mdash;/g, '—')
    .replace(/&nbsp;/g, ' ').replace(/&lt;/g, '<').replace(/&gt;/g, '>')
    .replace(/&#(\d+);/g, function(_, n) { return String.fromCharCode(Number(n)); })
    .replace(/&#x([0-9a-f]+);/gi, function(_, n) { return String.fromCharCode(parseInt(n, 16)); });
}
