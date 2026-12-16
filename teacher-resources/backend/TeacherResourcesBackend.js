
/* =========================================================
   TUPS TEACHER RESOURCES
   INDEPENDENT BACKEND API
   Version 1.0
   Database: TUPS Teacher Resources Google Sheet
========================================================= */

const TR_CONFIG = {
  SHEET_NAME: "Resources",
  SUBJECTS_SHEET: "Subjects",
  CLASSES_SHEET: "Classes",
  CATEGORIES_SHEET: "Categories",

  DEFAULT_PAGE_SIZE: 12,
  MAX_PAGE_SIZE: 50,

  ADMIN_KEY_PROPERTY: "TUPS_RESOURCES_ADMIN_KEY",

  HEADERS: [
    "Resource ID",
    "Title",
    "Education Level",
    "Class",
    "Subject",
    "Term",
    "Resource Type",
    "Topic",
    "Description",
    "File Name",
    "File URL",
    "Status",
    "Date Added",
    "Last Updated",
    "Source",
    "Contributor",
    "Copyright / Licence",
    "Featured",
    "Thumbnail URL"
  ],

  EDITABLE_FIELDS: [
    "Title",
    "Education Level",
    "Class",
    "Subject",
    "Term",
    "Resource Type",
    "Topic",
    "Description",
    "File Name",
    "File URL",
    "Source",
    "Contributor",
    "Copyright / Licence",
    "Featured",
    "Thumbnail URL"
  ]
};


/* =========================================================
   PUBLIC GET API
========================================================= */

function doGet(e) {
  try {
    ensureResourceHeaders_();

    const params = (e && e.parameter) || {};
    const action = String(params.action || "list").toLowerCase();

    if (action === "options") {
      return jsonResponse_(getResourceOptions_());
    }

    if (action !== "list") {
      return jsonResponse_({
        success: false,
        error: "Unsupported request."
      });
    }

    return jsonResponse_(getPublishedResources_(params));

  } catch (error) {
    return jsonResponse_({
      success: false,
      error: error.message || "Unable to retrieve resources."
    });
  }
}


/* =========================================================
   PUBLIC RESOURCE RETRIEVAL
========================================================= */

function getPublishedResources_(params) {

  const sheet = getResourceSheet_();
  const data = sheet.getDataRange().getValues();

  if (data.length < 2) {
    return {
      success: true,
      items: [],
      page: 1,
      limit: TR_CONFIG.DEFAULT_PAGE_SIZE,
      total: 0,
      hasMore: false
    };
  }

  const headers = data[0].map(String);
  const rows = data.slice(1);

  const page = Math.max(
    1,
    parseInt(params.page, 10) || 1
  );

  const requestedLimit = parseInt(params.limit, 10);

  const limit = Math.min(
    TR_CONFIG.MAX_PAGE_SIZE,
    Math.max(
      1,
      requestedLimit || TR_CONFIG.DEFAULT_PAGE_SIZE
    )
  );

  const search = normalise_(params.search);
  const level = normalise_(params.level);
  const className = normalise_(params.class);
  const subject = normalise_(params.subject);
  const term = normalise_(params.term);
  const type = normalise_(params.type);

  let records = rows.map(function(row) {
    return rowToResource_(headers, row);
  });

  // Public visitors can only retrieve Published resources.
  records = records.filter(function(item) {
    return normalise_(item.status) === "published";
  });

  if (search) {
    records = records.filter(function(item) {
      const searchable = [
        item.title,
        item.topic,
        item.description,
        item.subject,
        item.class,
        item.educationLevel,
        item.resourceType,
        item.source
      ].join(" ").toLowerCase();

      return searchable.includes(search);
    });
  }

  if (level) {
    records = records.filter(function(item) {
      return normalise_(item.educationLevel) === level;
    });
  }

  if (className) {
    records = records.filter(function(item) {
      return normalise_(item.class) === className;
    });
  }

  if (subject) {
    records = records.filter(function(item) {
      return normalise_(item.subject) === subject;
    });
  }

  if (term) {
    records = records.filter(function(item) {
      return normalise_(item.term) === term;
    });
  }

  if (type) {
    records = records.filter(function(item) {
      return normalise_(item.resourceType) === type;
    });
  }

  // Newest records first.
  records.sort(function(a, b) {
    return String(b.dateAdded).localeCompare(
      String(a.dateAdded)
    );
  });

  const total = records.length;
  const start = (page - 1) * limit;
  const items = records.slice(start, start + limit);

  return {
    success: true,
    items: items,
    page: page,
    limit: limit,
    total: total,
    hasMore: start + limit < total
  };
}


/* =========================================================
   RESOURCE OPTIONS
   Subjects, classes and categories for future filters
========================================================= */

function getResourceOptions_() {
  return {
    success: true,
    educationLevels: readOptionSheetColumn_(TR_CONFIG.SUBJECTS_SHEET, ["Education Level"]),
    subjects: readOptionSheetColumn_(TR_CONFIG.SUBJECTS_SHEET, ["Subject"]),
    classes: readOptionSheetColumn_(TR_CONFIG.CLASSES_SHEET, ["Class"]),
    categories: readOptionSheetColumn_(TR_CONFIG.CATEGORIES_SHEET, ["Resource Type", "Category"]),
    terms: ["First Term", "Second Term", "Third Term"]
  };
}

/**
 * Reads values by their header name instead of assuming that the first
 * column contains the requested option. This supports the live catalogue
 * layout: Education Level | Subject | Active and Education Level | Class | Active.
 */
function readOptionSheetColumn_(sheetName, preferredHeaders) {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(sheetName);
  if (!sheet || sheet.getLastRow() < 2 || sheet.getLastColumn() < 1) return [];

  const values = sheet.getDataRange().getDisplayValues();
  const headers = values[0].map(function(value) {
    return String(value || "").trim().toLowerCase();
  });

  let valueIndex = -1;
  for (let i = 0; i < preferredHeaders.length; i++) {
    valueIndex = headers.indexOf(String(preferredHeaders[i]).toLowerCase());
    if (valueIndex !== -1) break;
  }
  if (valueIndex === -1) valueIndex = 0;

  const activeIndex = headers.indexOf("active");
  const seen = {};
  const output = [];

  for (let r = 1; r < values.length; r++) {
    const value = String(values[r][valueIndex] || "").trim();
    if (!value) continue;

    if (activeIndex !== -1) {
      const active = String(values[r][activeIndex] || "").trim().toLowerCase();
      if (["false", "no", "inactive", "0"].includes(active)) continue;
    }

    const key = value.toLowerCase();
    if (!seen[key]) {
      seen[key] = true;
      output.push(value);
    }
  }

  return output.sort(function(a, b) {
    return a.localeCompare(b);
  });
}


/* =========================================================
   ADMIN POST API
   Requires a private key stored in Script Properties.
========================================================= */

function doPost(e) {

  try {

    ensureResourceHeaders_();

    const payload = JSON.parse(
      e.postData.contents || "{}"
    );

    const savedKey = PropertiesService
      .getScriptProperties()
      .getProperty(TR_CONFIG.ADMIN_KEY_PROPERTY);

    if (!savedKey || payload.apiKey !== savedKey) {
      return jsonResponse_({
        success: false,
        error: "Unauthorised request."
      });
    }

    const action = String(
      payload.action || ""
    ).toLowerCase();

    let result;

    if (action === "add") {
      result = addResource_(payload.resource || {});
    } else if (action === "update") {
      result = updateResource_(payload.resource || {});
    } else if (action === "status") {
      result = updateResourceStatus_(
        payload.resourceId,
        payload.status
      );
    } else {
      throw new Error("Unsupported admin action.");
    }

    return jsonResponse_({
      success: true,
      data: result
    });

  } catch (error) {

    return jsonResponse_({
      success: false,
      error: error.message || "Request failed."
    });

  }
}


/* =========================================================
   ADD RESOURCE
========================================================= */

function addResource_(resource) {

  const lock = LockService.getScriptLock();
  lock.waitLock(15000);

  try {

    const sheet = getResourceSheet_();
    const now = new Date();

    const values = normaliseResourceInput_(resource);

    if (!values.Title) {
      throw new Error("Resource title is required.");
    }

    if (!isSafeExternalUrl_(values["File URL"])) {
      throw new Error("A valid HTTP or HTTPS document URL is required.");
    }

    if (
      values["Thumbnail URL"] &&
      !isSafeExternalUrl_(values["Thumbnail URL"])
    ) {
      throw new Error("Thumbnail URL must be a valid HTTP or HTTPS URL.");
    }

    const id = Utilities.getUuid();

    const record = {
      "Resource ID": id,
      "Title": values.Title,
      "Education Level": values["Education Level"],
      "Class": values.Class,
      "Subject": values.Subject,
      "Term": values.Term,
      "Resource Type": values["Resource Type"],
      "Topic": values.Topic,
      "Description": values.Description,
      "File Name": values["File Name"],
      "File URL": values["File URL"],
      "Status": "Draft",
      "Date Added": now,
      "Last Updated": now,
      "Source": values.Source,
      "Contributor": values.Contributor,
      "Copyright / Licence": values["Copyright / Licence"],
      "Featured": values.Featured || "No",
      "Thumbnail URL": values["Thumbnail URL"]
    };

    appendResourceRecord_(sheet, record);

    return {
      resourceId: id,
      message: "Resource created as Draft."
    };

  } finally {
    lock.releaseLock();
  }
}


/* =========================================================
   UPDATE RESOURCE
========================================================= */

function updateResource_(resource) {

  const id = String(resource.resourceId || "").trim();

  if (!id) {
    throw new Error("Resource ID is required.");
  }

  const lock = LockService.getScriptLock();
  lock.waitLock(15000);

  try {

    const sheet = getResourceSheet_();
    const data = sheet.getDataRange().getValues();
    const headers = data[0].map(String);

    const idColumn = headers.indexOf("Resource ID");

    if (idColumn === -1) {
      throw new Error("Resource ID column is missing.");
    }

    const rowIndex = data.findIndex(function(row, index) {
      return index > 0 && String(row[idColumn]) === id;
    });

    if (rowIndex === -1) {
      throw new Error("Resource not found.");
    }

    const updates = normaliseResourceInput_(resource);
    const rowNumber = rowIndex + 1;

    if (
      updates["File URL"] &&
      !isSafeExternalUrl_(updates["File URL"])
    ) {
      throw new Error("Invalid document URL.");
    }

    if (
      updates["Thumbnail URL"] &&
      !isSafeExternalUrl_(updates["Thumbnail URL"])
    ) {
      throw new Error("Invalid thumbnail URL.");
    }

    TR_CONFIG.EDITABLE_FIELDS.forEach(function(field) {

      if (
        Object.prototype.hasOwnProperty.call(updates, field)
      ) {

        const column = headers.indexOf(field);

        if (column !== -1) {
          sheet.getRange(rowNumber, column + 1)
            .setValue(updates[field]);
        }

      }

    });

    const updatedColumn = headers.indexOf("Last Updated");

    if (updatedColumn !== -1) {
      sheet.getRange(rowNumber, updatedColumn + 1)
        .setValue(new Date());
    }

    return {
      resourceId: id,
      message: "Resource updated successfully."
    };

  } finally {
    lock.releaseLock();
  }
}


/* =========================================================
   PUBLISH / UNPUBLISH / ARCHIVE
========================================================= */

function updateResourceStatus_(resourceId, status) {

  const id = String(resourceId || "").trim();
  const newStatus = String(status || "").trim();

  const allowedStatuses = [
    "Draft",
    "Published",
    "Archived"
  ];

  if (!id) {
    throw new Error("Resource ID is required.");
  }

  if (allowedStatuses.indexOf(newStatus) === -1) {
    throw new Error("Invalid resource status.");
  }

  const sheet = getResourceSheet_();
  const data = sheet.getDataRange().getValues();
  const headers = data[0].map(String);

  const idColumn = headers.indexOf("Resource ID");
  const statusColumn = headers.indexOf("Status");
  const updatedColumn = headers.indexOf("Last Updated");

  for (let i = 1; i < data.length; i++) {

    if (String(data[i][idColumn]) === id) {

      sheet.getRange(i + 1, statusColumn + 1)
        .setValue(newStatus);

      sheet.getRange(i + 1, updatedColumn + 1)
        .setValue(new Date());

      return {
        resourceId: id,
        status: newStatus,
        message: "Resource status updated."
      };

    }

  }

  throw new Error("Resource not found.");
}


/* =========================================================
   HELPERS
========================================================= */

function getResourceSheet_() {

  const sheet = SpreadsheetApp
    .getActiveSpreadsheet()
    .getSheetByName(TR_CONFIG.SHEET_NAME);

  if (!sheet) {
    throw new Error("Resources worksheet was not found.");
  }

  return sheet;
}


function ensureResourceHeaders_() {

  const sheet = getResourceSheet_();

  const lastColumn = Math.max(
    sheet.getLastColumn(),
    1
  );

  const existing = sheet
    .getRange(1, 1, 1, lastColumn)
    .getDisplayValues()[0]
    .map(function(value) {
      return String(value).trim();
    });

  TR_CONFIG.HEADERS.forEach(function(header) {

    if (existing.indexOf(header) === -1) {

      const nextColumn = sheet.getLastColumn() + 1;

      sheet.getRange(1, nextColumn)
        .setValue(header)
        .setFontWeight("bold")
        .setFontColor("#FFFFFF")
        .setBackground("#172554");

    }

  });

  sheet.setFrozenRows(1);
}


function rowToResource_(headers, row) {

  const record = {};

  headers.forEach(function(header, index) {
    record[header] = row[index];
  });

  return {
    resourceId: String(record["Resource ID"] || ""),
    title: String(record["Title"] || ""),
    educationLevel: String(record["Education Level"] || ""),
    class: String(record["Class"] || ""),
    subject: String(record["Subject"] || ""),
    term: String(record["Term"] || ""),
    resourceType: String(record["Resource Type"] || ""),
    topic: String(record["Topic"] || ""),
    description: String(record["Description"] || ""),
    fileName: String(record["File Name"] || ""),
    fileUrl: String(record["File URL"] || ""),
    status: String(record["Status"] || ""),
    dateAdded: dateToIso_(record["Date Added"]),
    lastUpdated: dateToIso_(record["Last Updated"]),
    source: String(record["Source"] || ""),
    contributor: String(record["Contributor"] || ""),
    copyrightLicence: String(record["Copyright / Licence"] || ""),
    featured: String(record["Featured"] || "").toLowerCase() === "yes",
    thumbnailUrl: String(record["Thumbnail URL"] || "")
  };
}


function appendResourceRecord_(sheet, record) {

  const headers = sheet
    .getRange(1, 1, 1, sheet.getLastColumn())
    .getDisplayValues()[0];

  const row = headers.map(function(header) {
    return Object.prototype.hasOwnProperty.call(record, header)
      ? record[header]
      : "";
  });

  sheet.appendRow(row);
}


function normaliseResourceInput_(resource) {

  const output = {};

  TR_CONFIG.EDITABLE_FIELDS.forEach(function(field) {

    if (
      Object.prototype.hasOwnProperty.call(resource, field)
    ) {

      output[field] = String(
        resource[field] == null ? "" : resource[field]
      ).trim();

    }

  });

  return output;
}


function normalise_(value) {
  return String(value || "")
    .trim()
    .toLowerCase();
}


function isSafeExternalUrl_(value) {

  if (!value) {
    return false;
  }

  try {

    const url = new URL(String(value));

    return (
      url.protocol === "https:" ||
      url.protocol === "http:"
    );

  } catch (error) {
    return false;
  }
}


function dateToIso_(value) {

  if (!value) {
    return "";
  }

  const date = value instanceof Date
    ? value
    : new Date(value);

  if (isNaN(date.getTime())) {
    return String(value);
  }

  return date.toISOString();
}


function jsonResponse_(data) {

  return ContentService
    .createTextOutput(JSON.stringify(data))
    .setMimeType(ContentService.MimeType.JSON);
}


/* =========================================================
   ADMIN KEY SETUP
   Run once from the Apps Script editor.
========================================================= */

function configureTeacherResourcesAdminKey() {

  const ui = SpreadsheetApp.getUi();

  const response = ui.prompt(
    "Teacher Resources Admin Key",
    "Enter a long, unique secret key. Do not share it publicly.",
    ui.ButtonSet.OK_CANCEL
  );

  if (response.getSelectedButton() !== ui.Button.OK) {
    return;
  }

  const key = response.getResponseText().trim();

  if (key.length < 32) {
    ui.alert("Please use a key containing at least 32 characters.");
    return;
  }

  PropertiesService
    .getScriptProperties()
    .setProperty(TR_CONFIG.ADMIN_KEY_PROPERTY, key);

  ui.alert("Teacher Resources admin key saved successfully.");
}
