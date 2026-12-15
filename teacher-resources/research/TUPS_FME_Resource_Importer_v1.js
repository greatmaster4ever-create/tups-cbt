/**
 * TUPS TEACHER RESOURCES — FME eLEARN CATALOGUE IMPORTER
 * Version 1.0
 *
 * Add as a NEW .gs file to the existing Teacher Resources Apps Script project.
 * Do NOT replace TeacherResourcesBackend.gs or any other TUPS module.
 *
 * This first importer is deliberately conservative:
 * - Reads only the public FME catalogue listing pages.
 * - Extracts resource-card title and destination URL from h3.loop-title.
 * - Imports metadata/link records as Drafts; it does not download or copy files.
 * - Does not publish anything or alter existing records.
 * - Deduplicates by canonical destination URL.
 * - Processes a small number of pages per run to avoid Apps Script timeouts.
 * - Leaves subject/class blank rather than guessing. A later detail-page mapper
 *   can classify records after we inspect representative detail-page markup.
 *
 * Run: previewTupsFmeImportBatch() first (no sheet writes).
 * Then: importTupsFmeResourcesBatch() to add Draft records.
 */

var TUPS_FME_IMPORTER = {
  BASE_URL: 'https://elearn.education.gov.ng',
  CATALOGUE_URL: 'https://elearn.education.gov.ng/resources/',
  SOURCE_NAME: 'Federal Ministry of Education eLearn',
  SOURCE_LABEL: 'FME eLearn catalogue',
  PAGES_PER_RUN: 2,
  MAX_NEW_RECORDS_PER_RUN: 30,
  USER_AGENT: 'TUPS Teacher Resources catalogue link indexer',
  PROPERTY_NEXT_PAGE: 'TUPS_FME_NEXT_PAGE',
  PROPERTY_SEEN_URLS: 'TUPS_FME_SEEN_URLS_V1' // reserved; deduplication reads the Resources sheet
};

/** Preview a small batch. Does not write to any spreadsheet. */
function previewTupsFmeImportBatch() {
  var pageState = tupsFmeGetPageState_();
  var all = [];
  for (var i = 0; i < TUPS_FME_IMPORTER.PAGES_PER_RUN; i++) {
    var pageUrl = tupsFmePageUrl_(pageState.nextPage);
    var result = tupsFmeFetchPage_(pageUrl);
    if (!result.ok) throw new Error('FME page ' + pageState.nextPage + ' failed: ' + result.error);
    var cards = tupsFmeExtractCards_(result.html);
    all = all.concat(cards);
    pageState.nextPage++;
    if (!cards.length) break;
  }
  var seen = tupsFmeLoadSeenUrls_();
  var fresh = all.filter(function(item) { return !seen[item.url]; });
  Logger.log(JSON.stringify({
    success: true,
    mode: 'PREVIEW_ONLY',
    pagesInspected: TUPS_FME_IMPORTER.PAGES_PER_RUN,
    nextPageToInspect: pageState.nextPage,
    cardsFound: all.length,
    newUniqueCandidates: fresh.length,
    samples: fresh.slice(0, 12).map(function(x) { return {title:x.title, url:x.url}; }),
    note: 'No spreadsheet records were added or changed.'
  }, null, 2));
}

/**
 * Imports a small batch of FME catalogue links into Resources as Drafts.
 * Safe to rerun: existing URLs are skipped. No resource is published.
 */
function importTupsFmeResourcesBatch() {
  var lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    var ss = SpreadsheetApp.getActiveSpreadsheet();
    if (!ss) throw new Error('Open the Teacher Resources spreadsheet-bound Apps Script project.');
    var sheet = ss.getSheetByName('Resources');
    if (!sheet) throw new Error('Resources sheet was not found.');

    var headers = sheet.getRange(1, 1, 1, sheet.getLastColumn()).getDisplayValues()[0].map(function(x){return String(x).trim();});
    var required = ['Resource ID','Title','File URL','Status','Date Added','Last Updated','Source','Copyright / Licence'];
    required.forEach(function(h){ if (headers.indexOf(h) === -1) throw new Error('Resources sheet is missing required column: ' + h); });

    var props = PropertiesService.getScriptProperties();
    var nextPage = Math.max(1, Number(props.getProperty(TUPS_FME_IMPORTER.PROPERTY_NEXT_PAGE) || 1));
    var urlColumn = headers.indexOf('File URL');
    var existingUrls = {};
    if (sheet.getLastRow() > 1 && urlColumn !== -1) {
      sheet.getRange(2, urlColumn + 1, sheet.getLastRow() - 1, 1).getDisplayValues().forEach(function(r) {
        var key = tupsFmeCanonicalUrl_(r[0]);
        if (key) existingUrls[key] = true;
      });
    }
    var rowsToAdd = [];
    var inspected = [];
    var pagesDone = 0;

    for (var p = 0; p < TUPS_FME_IMPORTER.PAGES_PER_RUN; p++) {
      var pageUrl = tupsFmePageUrl_(nextPage);
      var fetched = tupsFmeFetchPage_(pageUrl);
      if (!fetched.ok) throw new Error('FME page ' + nextPage + ' failed: ' + fetched.error);
      var cards = tupsFmeExtractCards_(fetched.html);
      inspected.push({page:nextPage, cards:cards.length});
      pagesDone++;
      nextPage++;
      for (var c = 0; c < cards.length; c++) {
        var item = cards[c];
        if (existingUrls[item.url]) continue;
        if (rowsToAdd.length >= TUPS_FME_IMPORTER.MAX_NEW_RECORDS_PER_RUN) break;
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
          'Source': TUPS_FME_IMPORTER.SOURCE_LABEL,
          'Contributor': TUPS_FME_IMPORTER.SOURCE_NAME,
          'Copyright / Licence': 'Not established from catalogue listing. Verify destination resource licence and permitted use before publishing.',
          'Featured': 'No',
          'Thumbnail URL': ''
        };
        rowsToAdd.push(headers.map(function(h){ return Object.prototype.hasOwnProperty.call(record,h) ? record[h] : ''; }));
        existingUrls[item.url] = true;
      }
      if (rowsToAdd.length >= TUPS_FME_IMPORTER.MAX_NEW_RECORDS_PER_RUN) break;
    }

    if (rowsToAdd.length) {
      sheet.getRange(sheet.getLastRow()+1, 1, rowsToAdd.length, headers.length).setValues(rowsToAdd);
    }
    props.setProperty(TUPS_FME_IMPORTER.PROPERTY_NEXT_PAGE, String(nextPage));

    var summary = {
      success:true,
      importedAsDrafts:rowsToAdd.length,
      pagesInspected:inspected,
      nextPageToProcess:nextPage,
      published:0,
      existingRecordsChanged:0,
      note:'No documents were downloaded or copied. New records remain Draft until classification and licence review.'
    };
    Logger.log(JSON.stringify(summary, null, 2));
    return summary;
  } finally {
    lock.releaseLock();
  }
}

/** Reset only this importer's pagination checkpoint; never deletes sheet rows. */
function resetTupsFmeImporterCheckpoint() {
  var props = PropertiesService.getScriptProperties();
  props.deleteProperty(TUPS_FME_IMPORTER.PROPERTY_NEXT_PAGE);
  Logger.log('FME importer checkpoint reset. No spreadsheet records were deleted.');
}

function tupsFmeGetPageState_() {
  var props = PropertiesService.getScriptProperties();
  return {nextPage:Math.max(1, Number(props.getProperty(TUPS_FME_IMPORTER.PROPERTY_NEXT_PAGE) || 1))};
}

function tupsFmePageUrl_(page) {
  return page <= 1 ? TUPS_FME_IMPORTER.CATALOGUE_URL : TUPS_FME_IMPORTER.CATALOGUE_URL + 'page/' + page + '/';
}

function tupsFmeFetchPage_(url) {
  try {
    var response = UrlFetchApp.fetch(url, {
      method:'get',
      followRedirects:true,
      muteHttpExceptions:true,
      headers:{'User-Agent':TUPS_FME_IMPORTER.USER_AGENT, 'Accept':'text/html,application/xhtml+xml'}
    });
    var code = response.getResponseCode();
    if (code < 200 || code >= 300) return {ok:false,error:'HTTP ' + code + ' for ' + url};
    return {ok:true,html:response.getContentText(),finalUrl:url};
  } catch (e) {
    return {ok:false,error:String(e && e.message || e)};
  }
}

/** Extracts only resource-card headings, not navigation/menu links. */
function tupsFmeExtractCards_(html) {
  var output = [];
  var regex = /<h3\b[^>]*class=["'][^"']*\bloop-title\b[^"']*["'][^>]*>[\s\S]*?<a\b[^>]*href=["']([^"']+)["'][^>]*>([\s\S]*?)<\/a>[\s\S]*?<\/h3>/gi;
  var match;
  var localSeen = {};
  while ((match = regex.exec(html)) !== null) {
    var url = tupsFmeCanonicalUrl_(tupsFmeDecodeHtml_(match[1]));
    var title = tupsFmeCleanText_(match[2]);
    if (!title || !url || !/^https?:\/\//i.test(url)) continue;
    if (/^(home|resources|platforms|talk to us|log in|my account|teachers|learners)$/i.test(title)) continue;
    if (localSeen[url]) continue;
    localSeen[url] = true;
    output.push({title:title,url:url});
  }
  return output;
}

function tupsFmeCanonicalUrl_(url) {
  var value = String(url || '').trim().replace(/#.*$/, '');
  if (value.indexOf('//') === 0) value = 'https:' + value;
  if (value.charAt(0) === '/') value = TUPS_FME_IMPORTER.BASE_URL + value;
  if (!/^https?:\/\//i.test(value)) return '';
  // Remove common tracking parameters while preserving the destination.
  value = value.replace(/[?&](utm_[^=]+|fbclid|gclid)=[^&]*/gi, '').replace(/[?&]$/, '');
  return value;
}

function tupsFmeCleanText_(html) {
  return tupsFmeDecodeHtml_(String(html || '').replace(/<script[\s\S]*?<\/script>/gi,' ').replace(/<style[\s\S]*?<\/style>/gi,' ').replace(/<[^>]+>/g,' ').replace(/\s+/g,' ')).trim();
}

function tupsFmeDecodeHtml_(value) {
  return String(value || '')
    .replace(/&amp;/g,'&').replace(/&quot;/g,'"').replace(/&#0*39;/g,"'")
    .replace(/&#8217;|&rsquo;/g,'’').replace(/&#8216;|&lsquo;/g,'‘')
    .replace(/&#8220;|&ldquo;/g,'“').replace(/&#8221;|&rdquo;/g,'”')
    .replace(/&#8211;|&ndash;/g,'–').replace(/&#8212;|&mdash;/g,'—')
    .replace(/&nbsp;/g,' ').replace(/&lt;/g,'<').replace(/&gt;/g,'>')
    .replace(/&#(\d+);/g,function(_,n){return String.fromCharCode(Number(n));})
    .replace(/&#x([0-9a-f]+);/gi,function(_,n){return String.fromCharCode(parseInt(n,16));});
}

function tupsFmeLoadSeenUrls_() {
  var raw = PropertiesService.getScriptProperties().getProperty(TUPS_FME_IMPORTER.PROPERTY_SEEN_URLS);
  if (!raw) return {};
  try { return JSON.parse(raw) || {}; } catch (e) { return {}; }
}

function tupsFmeSaveSeenUrls_(seen) {
  // Script Properties have a per-value size limit. Store only a bounded rolling set.
  var keys = Object.keys(seen);
  if (keys.length > 3500) {
    var trimmed = {};
    keys.slice(keys.length - 3000).forEach(function(k){trimmed[k]=true;});
    seen = trimmed;
  }
  PropertiesService.getScriptProperties().setProperty(TUPS_FME_IMPORTER.PROPERTY_SEEN_URLS, JSON.stringify(seen));
}
