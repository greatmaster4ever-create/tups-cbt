/**
 * TUPS TEACHER RESOURCES — SOURCE VERIFICATION & DISCOVERY GATE
 * Version: 1.0
 *
 * IMPORTANT:
 * - Add this as a NEW .gs file to the existing Teacher Resources Apps Script project.
 * - Do NOT replace TeacherResourcesBackend.
 * - This module creates/updates only:
 *     1) "Source Verification"
 *     2) "Discovery Log"
 * - It does NOT edit Resources, Subjects, Classes, Categories, Settings, or Sources.
 * - It does NOT scrape websites, download documents, or publish resources.
 * - Discovery remains blocked until a source has an approved production API/feed
 *   and a source-specific connector has been implemented and reviewed.
 *
 * Run setupTeacherResourceSourceVerification() first.
 * Run runTeacherResourceDiscovery() only to record readiness checks.
 */

const TR_SOURCE_GATE = {
  VERSION: "1.0",
  VERIFICATION_SHEET: "Source Verification",
  LOG_SHEET: "Discovery Log",
  VERIFICATION_HEADERS: [
    "Source ID",
    "Source Name",
    "Country",
    "Source Website",
    "Resource Catalogue",
    "Source Type",
    "Automated Discovery Permission",
    "Approved Discovery Method",
    "Production API / Feed Endpoint",
    "Resource Licence Approach",
    "Advertising Compatibility",
    "Automation Status",
    "TUPS Decision",
    "Evidence URL 1",
    "Evidence URL 2",
    "Last Verified",
    "Review Due",
    "Verification Notes"
  ],
  LOG_HEADERS: [
    "Run ID",
    "Timestamp",
    "Source ID",
    "Source Name",
    "Result",
    "Details"
  ],
  // No source is currently approved for automated collection.
  DISCOVERY_ENABLED: false,
  AUTO_PUBLISH_ENABLED: false
};

function setupTeacherResourceSourceVerification() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  if (!ss) {
    throw new Error("No active spreadsheet. Open the Teacher Resources spreadsheet and run this from its bound Apps Script project.");
  }

  const now = new Date();
  const reviewDue = new Date(now.getTime() + 90 * 24 * 60 * 60 * 1000);

  const sourceRows = [
    [
      "FME_ELEARN",
      "Federal Ministry of Education eLearn",
      "Nigeria",
      "https://elearn.education.gov.ng/",
      "https://elearn.education.gov.ng/resources/",
      "Government educational resource catalogue",
      "Not yet verified for automated third-party collection",
      "Written approval, official API, or provider-supplied feed",
      "",
      "Check rights for each individual resource and contributor",
      "Needs clarification before any ad-supported listing or use",
      "RESEARCH_REQUIRED",
      "PRIORITY_PARTNERSHIP",
      "https://elearn.education.gov.ng/resources/",
      "https://elearn.education.gov.ng/suggest-a-resource/",
      now,
      reviewDue,
      "Public resource catalogue with Nigerian class/subject metadata. The platform invites resource suggestions and allows a submitter to propose an externally hosted link or document hosting with permission. Public visibility is not permission to crawl. Ask the Ministry for an approved catalogue feed/API or written discovery permission."
    ],
    [
      "OER_COMMONS",
      "OER Commons",
      "United States / International",
      "https://www.oercommons.org/",
      "https://www.oercommons.org/",
      "Open educational resource catalogue",
      "Production API / automated access not verified",
      "Verified production API or written permission only",
      "",
      "Item-level licence check is mandatory; CC0, CC BY and CC BY-SA may permit commercial reuse with conditions; NC licences do not",
      "Depends on each item's licence and the exact use; ad-supported listing/reuse requires licence review",
      "API_NOT_VERIFIED",
      "PRIORITY_API_RESEARCH",
      "https://help.oercommons.org/support/solutions/articles/42000120234-usage-rights",
      "https://github.com/ISKME/OER-Commons-API/blob/master/SEARCH/HOWTO",
      now,
      reviewDue,
      "OER Commons documents item-level usage rights. The public API documentation located so far points to a staging endpoint, not a verified production API. Do not call the staging endpoint and do not scrape the catalogue. Obtain production API confirmation or written permission."
    ],
    [
      "NERDC",
      "Nigerian Educational Research and Development Council",
      "Nigeria",
      "https://nerdc.gov.ng/",
      "https://nerdc.gov.ng/content_manager/curriculum.html",
      "Curriculum authority / reference source",
      "Not approved for automated resource harvesting",
      "Use as curriculum reference; obtain permission for any resource feed",
      "",
      "Check rights and access terms for each curriculum document or teaching aid",
      "Not assessed for resource redistribution or advertising-supported use",
      "REFERENCE_ONLY",
      "CURRICULUM_REFERENCE",
      "https://nerdc.gov.ng/content_manager/curriculum.html",
      "https://nerdc.gov.ng/content_manager/cd.html",
      now,
      reviewDue,
      "Use NERDC to validate Nigerian curriculum names, levels and subject alignment. Do not treat curriculum pages or subscription/personal-study materials as an open resource feed."
    ],
    [
      "CK12",
      "CK-12",
      "United States / International",
      "https://www.ck12.org/",
      "https://www.ck12.org/",
      "Digital learning platform",
      "Automated collection and aggregator distribution restricted by current terms",
      "No automated discovery; written permission required for aggregator use",
      "",
      "Platform and curriculum materials are subject to CK-12 terms and separate curriculum-materials licence",
      "Not approved for TUPS catalogue aggregation or ad-supported reuse",
      "BLOCKED_PERMISSION",
      "DO_NOT_AUTOMATE",
      "https://help.ck12.org/hc/en-us/articles/51042851054235-CK-12-Terms-of-Use",
      "",
      now,
      reviewDue,
      "Current terms prohibit aggregators from obtaining educational materials to distribute through their own services and prohibit automated collection for information gathering. Do not scrape, harvest or import CK-12 materials. Reconsider only with express written permission."
    ],
    [
      "OPENSTAX",
      "OpenStax",
      "United States / International",
      "https://openstax.org/",
      "https://openstax.org/subjects",
      "Open textbook provider",
      "Automated discovery not verified; direct linking is described as acceptable in provider guidance",
      "Use provider-approved links or an approved feed; no scraping",
      "",
      "Books generally use CC BY-NC-SA; attribution and non-commercial conditions apply to use/reuse of the content",
      "Unclear for a platform that may carry advertising; do not embed, copy, adapt or redistribute without permission/clear licence basis",
      "LINK_ONLY_REVIEW",
      "LINK_ONLY_PENDING_ADS_REVIEW",
      "https://help.openstax.org/s/article/Commercial-use-under-the-Creative-Commons-License",
      "https://help.openstax.org/s/article/Openstax-textbook-licensing-and-customization",
      now,
      reviewDue,
      "OpenStax permits instructors to share direct links, but its textbook content is CC BY-NC-SA. A plain external link is different from copying or embedding content; nevertheless, confirm whether listing links on an ad-supported TUPS site is acceptable before enabling automated listings."
    ],
    [
      "PHET",
      "PhET Interactive Simulations",
      "United States / International",
      "https://phet.colorado.edu/",
      "https://phet.colorado.edu/en/simulations",
      "Interactive science and mathematics simulations",
      "No automated collection approval established",
      "Direct link only after provider terms/permission review; no scraping",
      "",
      "Regular HTML simulations use CC BY-NC 4.0",
      "Provider explicitly identifies use on ad-supported websites as commercial use",
      "BLOCKED_ADS_COMPATIBILITY",
      "HOLD_PENDING_PERMISSION",
      "https://phet.colorado.edu/en/licensing",
      "",
      now,
      reviewDue,
      "Because TUPS may carry advertising, the CC BY-NC licence is not a safe basis for embedding, redistributing or promoting PhET simulations within the monetised site. Obtain a commercial licence or written permission first. Do not scrape."
    ],
    [
      "KHAN_ACADEMY",
      "Khan Academy",
      "United States / International",
      "https://www.khanacademy.org/",
      "https://www.khanacademy.org/",
      "Non-profit learning platform",
      "Scraping and automated extraction prohibited by current guidance",
      "Direct links only; no scraping or content extraction; seek clarification for ad-supported TUPS",
      "",
      "Content use is subject to attribution and non-commercial restrictions",
      "Provider says advertisements on a website are commercial use",
      "BLOCKED_ADS_AND_AUTOMATION",
      "LINK_ONLY_REQUIRES_PERMISSION_OR_NO_ADS",
      "https://support.khanacademy.org/hc/en-us/articles/202262954-Can-I-use-Khan-Academy-s-videos-name-materials-links-in-my-project",
      "https://support.khanacademy.org/hc/en-us/articles/42929097425037-What-s-allowed-and-not-allowed-under-Khan-Academy-s-Terms-of-Service",
      now,
      reviewDue,
      "Khan Academy says users may link to its materials, but its guidance defines website advertisements as commercial use and prohibits scraping. Do not automatically collect its catalogue. Obtain written clarification if TUPS will carry ads anywhere on the site."
    ]
  ];

  const verificationSheet = trGateGetOrCreateSheet_(ss, TR_SOURCE_GATE.VERIFICATION_SHEET);
  trGateEnsureHeaders_(verificationSheet, TR_SOURCE_GATE.VERIFICATION_HEADERS);
  trGateUpsertByKey_(verificationSheet, TR_SOURCE_GATE.VERIFICATION_HEADERS, sourceRows, "Source ID");

  const logSheet = trGateGetOrCreateSheet_(ss, TR_SOURCE_GATE.LOG_SHEET);
  trGateEnsureHeaders_(logSheet, TR_SOURCE_GATE.LOG_HEADERS);

  trGateFormatSheet_(verificationSheet, TR_SOURCE_GATE.VERIFICATION_HEADERS.length);
  trGateFormatSheet_(logSheet, TR_SOURCE_GATE.LOG_HEADERS.length);

  const message =
    "Source verification register created/updated.\n\n" +
    "7 sources reviewed.\n" +
    "No source is approved for automated collection yet.\n" +
    "No websites were scraped and no resources were imported or published.\n\n" +
    "Existing resource catalogue and backend were not changed.";

  Logger.log(message);
  return message;
}

/**
 * Safe readiness pass.
 * This function deliberately makes NO external requests.
 * It records which sources remain blocked until their permission and connector
 * status have been approved. It does not add resources to the Resources tab.
 */
function runTeacherResourceDiscovery() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const verificationSheet = ss.getSheetByName(TR_SOURCE_GATE.VERIFICATION_SHEET);
  if (!verificationSheet) {
    throw new Error('Run setupTeacherResourceSourceVerification() first.');
  }

  const logSheet = trGateGetOrCreateSheet_(ss, TR_SOURCE_GATE.LOG_SHEET);
  trGateEnsureHeaders_(logSheet, TR_SOURCE_GATE.LOG_HEADERS);

  const values = verificationSheet.getDataRange().getValues();
  if (values.length < 2) {
    throw new Error("The Source Verification sheet has no registered sources.");
  }

  const headers = values[0].map(String);
  const sourceIdIndex = headers.indexOf("Source ID");
  const sourceNameIndex = headers.indexOf("Source Name");
  const statusIndex = headers.indexOf("Automation Status");

  if ([sourceIdIndex, sourceNameIndex, statusIndex].some(i => i < 0)) {
    throw new Error("The Source Verification sheet is missing required columns.");
  }

  const runId = Utilities.getUuid();
  const now = new Date();
  const logRows = [];

  for (let r = 1; r < values.length; r++) {
    const row = values[r];
    const sourceId = String(row[sourceIdIndex] || "").trim();
    const sourceName = String(row[sourceNameIndex] || "").trim();
    const status = String(row[statusIndex] || "").trim();

    if (!sourceId || !sourceName) continue;

    logRows.push([
      runId,
      now,
      sourceId,
      sourceName,
      "NOT RUN — APPROVAL REQUIRED",
      "No external request was made. Current status: " + (status || "UNVERIFIED") +
      ". An approved production API/feed and a reviewed source-specific connector are required before discovery can run."
    ]);
  }

  if (logRows.length) {
    logSheet.getRange(logSheet.getLastRow() + 1, 1, logRows.length, TR_SOURCE_GATE.LOG_HEADERS.length)
      .setValues(logRows);
  }

  const summary =
    "Discovery readiness check recorded for " + logRows.length + " sources.\n" +
    "No external requests were made.\n" +
    "No resources were imported or published.\n" +
    "Automated discovery remains disabled.";

  Logger.log(summary);
  return summary;
}

/**
 * Utility: returns a concise status summary for the Apps Script execution log.
 */
function getTeacherResourceSourceStatus() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const sheet = ss && ss.getSheetByName(TR_SOURCE_GATE.VERIFICATION_SHEET);
  if (!sheet) {
    return "Source Verification sheet not found. Run setupTeacherResourceSourceVerification() first.";
  }

  const data = sheet.getDataRange().getValues();
  if (data.length < 2) return "No source records found.";

  const headers = data[0].map(String);
  const idCol = headers.indexOf("Source ID");
  const nameCol = headers.indexOf("Source Name");
  const statusCol = headers.indexOf("Automation Status");
  const decisionCol = headers.indexOf("TUPS Decision");

  const lines = [];
  for (let i = 1; i < data.length; i++) {
    const row = data[i];
    if (!row[idCol]) continue;
    lines.push(
      String(row[nameCol]) + " [" + String(row[idCol]) + "]: " +
      String(row[statusCol]) + " — " + String(row[decisionCol])
    );
  }

  const report = lines.join("\n");
  Logger.log(report);
  return report;
}

/* ------------------------- PRIVATE HELPERS ------------------------- */

function trGateGetOrCreateSheet_(ss, name) {
  return ss.getSheetByName(name) || ss.insertSheet(name);
}

function trGateEnsureHeaders_(sheet, requiredHeaders) {
  const lastColumn = Math.max(sheet.getLastColumn(), 1);
  const existing = sheet.getRange(1, 1, 1, lastColumn).getValues()[0]
    .map(value => String(value || "").trim());

  const hasAnyHeader = existing.some(Boolean);
  if (!hasAnyHeader) {
    sheet.getRange(1, 1, 1, requiredHeaders.length).setValues([requiredHeaders]);
    return;
  }

  const missing = requiredHeaders.filter(header => existing.indexOf(header) === -1);
  if (missing.length) {
    sheet.getRange(1, lastColumn + 1, 1, missing.length).setValues([missing]);
  }
}

function trGateUpsertByKey_(sheet, headers, rows, keyHeader) {
  const data = sheet.getDataRange().getValues();
  const currentHeaders = data[0].map(value => String(value || "").trim());
  const keyIndex = currentHeaders.indexOf(keyHeader);

  if (keyIndex < 0) {
    throw new Error("Could not find key column: " + keyHeader);
  }

  const rowByKey = {};
  for (let i = 1; i < data.length; i++) {
    const key = String(data[i][keyIndex] || "").trim();
    if (key) rowByKey[key] = i + 1;
  }

  rows.forEach(sourceRow => {
    const key = String(sourceRow[headers.indexOf(keyHeader)] || "").trim();
    const output = new Array(currentHeaders.length).fill("");

    headers.forEach((header, sourceIndex) => {
      const targetIndex = currentHeaders.indexOf(header);
      if (targetIndex >= 0) output[targetIndex] = sourceRow[sourceIndex];
    });

    if (rowByKey[key]) {
      // Update only this source's verification record; no other sheet is touched.
      sheet.getRange(rowByKey[key], 1, 1, output.length).setValues([output]);
    } else {
      sheet.appendRow(output);
    }
  });
}

function trGateFormatSheet_(sheet, columnCount) {
  sheet.setFrozenRows(1);
  sheet.getRange(1, 1, 1, columnCount).setFontWeight("bold");
  sheet.getRange(1, 1, Math.max(sheet.getLastRow(), 1), columnCount)
    .setVerticalAlignment("top")
    .setWrap(true);
  sheet.autoResizeColumns(1, Math.min(columnCount, 8));
}
