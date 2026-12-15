# TUPS Teacher Resources — Maintenance Guide

This guide covers safe maintenance of the current Teacher Resources Apps Script source. It is written for the existing arrangement: a Google Spreadsheet is the catalogue database, Apps Script is the backend, and the TUPS website consumes the public API.

## 1. System components and boundaries

| Component | Current role |
|---|---|
| Google Spreadsheet | Live catalogue data and configuration sheets |
| Google Apps Script | Public JSON API, admin operations, catalogue setup, source verification |
| TUPS website | Displays and administers resources through its integration with the Apps Script API |
| GitHub repository | Version-controlled source backup and change history |

Teacher Resources must remain separate from Jobs & Vacancies, News, School Gist, and TUPS CBT. Do not change their data, website code, Supabase configuration, or deployments as part of Teacher Resources maintenance.

The current backend source in this repository does not include the website frontend. Confirm the actual frontend request format and configuration before changing API response fields or endpoint behavior.

## 2. Source folders

### `backend/`

These are the five files currently backed up as the maintained backend/catalogue foundation:

- `Code.js` — original database setup and formatting routines.
- `TeacherResourcesBackend.js` — public GET API, admin POST API, resource CRUD/status operations, JSON serialization, and admin-key setup.
- `TeacherResourcesCatalogue.js` — expanded Nigerian subject/class catalogue, resource metadata headers, source registry, and settings.
- `SourceVerification.js` — source verification register and discovery-readiness log.
- `appsscript.json` — Apps Script V8 runtime and web-app manifest.

### `research/`

Contains connector diagnostics, importer versions, and the multi-source framework. Treat these as research/reference scripts. Do not copy all of them into production or run an importer merely because its file is present. First inspect its code, intended destination, permissions, duplicate handling, and impact on existing records.

## 3. Important setup-function cautions

The setup functions have different purposes and historical assumptions. Do not run them all as a routine maintenance step.

| Function | Purpose | Caution |
|---|---|---|
| `setupTeacherResourcesDatabase()` | Original sheet setup and initial headers/data validation | Legacy layout. It creates missing sheets and seeds some initial values. Do not rerun on the live catalogue without checking the current sheet structure first. |
| `setupTeacherResourcesFullCatalogue()` | Expanded subjects, classes, categories, settings, sources, and metadata headers | Designed to add missing headers/rows without deleting existing resource records, but it can still change sheet structure, append catalogue rows, and apply formatting. Review the live sheet and take a backup first. |
| `setupTeacherResourceSourceVerification()` | Creates/updates Source Verification and Discovery Log | Writes to those two sheets. It does not scrape providers or publish resources. |
| `runTeacherResourceDiscovery()` | Records a discovery-readiness check in Discovery Log | Despite the function name, the current code makes no external requests and imports/publishes nothing. |
| `configureTeacherResourcesAdminKey()` | Prompts for and stores the admin key in Script Properties | Run only when intentionally setting or rotating the key. It requires a new secret of at least 32 characters. |

### Schema compatibility warning

The source files preserve different generations of the spreadsheet layout:

- The original `Code.js` Resources header list has 18 columns.
- The backend requires 19 headers, including `Thumbnail URL`.
- The expanded catalogue defines additional metadata columns for curriculum, country, licence, access, discovery, and review.
- The original Categories layout uses `Resource Type`, while the expanded catalogue uses `Category`.

The backend's `ensureResourceHeaders_()` appends any missing backend headers to the Resources sheet; it does not reconcile or rename older columns. The options endpoint reads the first column of each options sheet. Because the historical Categories layouts differ, confirm the live Categories header and the website's expected option values before relying on that filter.

Do not delete, rename, reorder, or rebuild live columns to make the files look uniform without first auditing the actual spreadsheet and frontend dependencies.

## 4. Public API behavior

The Apps Script web app implements a JSON GET API.

### List resources

A request with no action, or with `action=list`, returns published resources only.

Supported query parameters:

| Parameter | Purpose |
|---|---|
| `action=list` | Resource listing; also the default action |
| `page` | Page number; minimum 1 |
| `limit` | Page size; defaults to 12 and is capped at 50 |
| `search` | Searches title, topic, description, subject, class, level, resource type, and source |
| `level` | Education-level filter |
| `class` | Class filter |
| `subject` | Subject filter |
| `term` | Term filter |
| `type` | Resource-type filter |

The JSON response includes `success`, `items`, `page`, `limit`, `total`, and `hasMore`.

### Retrieve filter options

Use `action=options`. The current code returns `subjects`, `classes`, `categories`, and `terms`.

### GET side effect to remember

Before responding, `doGet` calls `ensureResourceHeaders_()`. If required columns are missing, it appends them to the Resources header row. Check the sheet schema before using a live GET request as a diagnostic.

## 5. Admin API and key security

The POST handler accepts JSON with an `action` and checks `payload.apiKey` against the Apps Script Script Property `TUPS_RESOURCES_ADMIN_KEY`.

Supported actions:

- `add`: accepts a `resource` object; the backend assigns a Resource ID and creates the row as Draft.
- `update`: accepts a `resource` object containing its `resourceId` and editable fields.
- `status`: accepts `resourceId` and a status exactly matching `Draft`, `Published`, or `Archived`.

The key setup helper is `configureTeacherResourcesAdminKey()`. It prompts for a key and stores it in Script Properties. Use a long, unique secret (at least 32 characters). Never paste the actual key into GitHub, this documentation, a public spreadsheet cell, a URL/query string, or frontend code.

**Important review limitation:** the current backend accepts a valid admin request to set a resource status to Published. It does not automatically enforce the source-verification, licence-review, or quality-review checklist before publication. The administrator must complete those checks before publishing. Do not assume the backend currently blocks publication when licence fields are blank.

## 6. Safe backup and GitHub workflow

The local Git repository is:

`C:\Users\ESE\tups-cbt`

The Apps Script clone is separate:

`C:\Users\ESE\TUPS-Teacher-Resources`

Keep these directories distinct. The Apps Script clone contains its project binding file; do not copy `.clasp.json` into the GitHub repository.

Open Command Prompt and enter one command at a time.

### Check repository state

```cmd
cd /d C:\Users\ESE\tups-cbt
git status
```

If there are uncommitted changes, inspect them before proceeding.

### Review and commit source/documentation changes

```cmd
git diff
git status
git add teacher-resources
git diff --cached --check
git diff --cached --stat
git status
```

Review the staged file list and confirm that no secrets, `.clasp.json`, unrelated website files, or CBT files are included.

Then commit and push:

```cmd
git commit -m "Describe the Teacher Resources change"
git push origin main
git status
```

A successful push should show the branch update or `Everything up-to-date`. A clean final status should report that the working tree is clean and the branch is up to date with `origin/main`.

Do not create another commit if the commit has already succeeded; retry the push after resolving authentication or network issues.

## 7. Safe Apps Script update workflow

**A GitHub push is only a source backup. It does not update Apps Script or the live website.**

Before any live Apps Script change:

1. Confirm the correct Apps Script project and the correct Teacher Resources spreadsheet are open.
2. Make a fresh backup of the current deployed/source project. Do not rely only on an older GitHub copy.
3. Compare the live Apps Script files with the repository files. Resolve differences deliberately; do not overwrite newer live work with an older backup.
4. Check the website's current API calls and admin integration before changing request/response formats.
5. Review all affected spreadsheet tabs, headers, formulas, validations, and existing records.
6. Test the change in a safe copy/test deployment where practical.
7. Test public listing, filters, pagination, options, admin add, admin update, and status changes. Confirm that a new resource starts as Draft and that only reviewed resources are published.
8. Only after successful testing and explicit approval should a live deployment be updated.
9. Verify the live website and Apps Script endpoint after deployment, and record the deployment/change details.

### Clasp reminders

- `clasp pull` downloads the Apps Script project source into the local Apps Script clone.
- `clasp push` uploads local clone files to the Apps Script project.
- `clasp deploy` creates or updates a deployment depending on the command/options used; do not run it casually.

Before using clasp, confirm the working directory and inspect the project binding. The `.clasp.json` file must remain in the local Apps Script clone and out of GitHub. Never run `clasp push` just to test GitHub backup.

## 8. Source verification and discovery rules

The current `SourceVerification.js` configuration sets both `DISCOVERY_ENABLED` and `AUTO_PUBLISH_ENABLED` to false. The readiness function only writes log entries stating that approval is required; it deliberately makes no external requests.

Before enabling any provider connector:

1. Confirm the provider permits the proposed discovery method (API, feed, or written permission).
2. Verify the endpoint is a production endpoint and that its use is permitted.
3. Check the licence for each individual item, including attribution, adaptation, redistribution, and commercial-use conditions.
4. Confirm compatibility with the TUPS website's actual operating model.
5. Implement a source-specific connector with rate limits, error handling, and deduplication.
6. Test with a small sample and ensure every new record is Draft.
7. Require human quality and licence review before publication.

A provider being listed in the Sources or Source Verification sheet does not mean it is approved for automated collection.

## 9. Recovery principles

- If a code change causes an issue, stop further edits and identify the last known-good Git commit and the last known-good Apps Script version/deployment.
- Compare the affected file(s) before restoring anything.
- Restore only the necessary file(s); do not reset or overwrite the entire spreadsheet or repository as a first response.
- Never delete or recreate the live Resources sheet to solve a code problem.
- If data appears missing, stop writes/imports and inspect the sheet/version history and backups before attempting recovery.
- Record the cause, fix, test results, and commit/deployment identifiers.

## 10. Current documented limitations

These are observations from the source files in this repository, not claims that every feature has been tested in production:

- The backend source is version 1.0.
- The public list endpoint filters to Published records.
- New records created through the add action start as Draft.
- The admin status action can set Draft, Published, or Archived.
- The source-verification readiness function does not perform actual discovery.
- Automated discovery and auto-publication are disabled in the current source configuration.
- The source files contain different generations of spreadsheet headers; the live sheet must be checked before setup or schema changes.
- The website frontend source and current live deployment configuration are not included in this repository folder.

Update this guide whenever the source, spreadsheet schema, API contract, or deployment process changes.
