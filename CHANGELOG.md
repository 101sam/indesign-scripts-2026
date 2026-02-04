# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [1.0.0] - 2026-02-04

### Added
- Initial release with 29 scripts organized into 16 categories
- Compatibility fixes for InDesign 2024-2026+
- Comprehensive documentation (README, CREDITS, CONTRIBUTING)
- Organized folder structure for easy navigation

### Fixed
- Replaced `exit()` with `return` in 8 scripts to fix "JavaScript Error 89867" crash:
  - `runscript.jsx` (1 fix)
  - `pdf_individuals.jsx` (4 fixes)
  - `swap_thousands_decimals.jsx` (1 fix)
  - `missing_glyphs.jsx` (2 fixes)
  - `price_adjuster.jsx` (1 fix)
  - `tablesort.jsx` (4 fixes)
  - `sort_via_index.jsx` (1 fix)
  - `MultiPageImporter.jsx` (2 fixes)

### Scripts Included

**03-Text-Formatting:**
- compose.jsx
- missing_glyphs.jsx
- price_adjuster.jsx
- swap_thousands_decimals.jsx

**04-Tables-Charts:**
- tablesort.jsx

**05-Images:**
- unembed_images.jsx

**07-Styles:**
- clearOverrides.jsx

**08-Footnotes-Endnotes:**
- dynamic_endnotes.jsx
- endnotes.jsx
- foot_to_column.jsx
- foot_to_endnote.jsx
- sidenotes.jsx

**09-Variables-Hyperlinks:**
- createHyperlinks.jsx
- variables.jsx

**10-Sort:**
- sort.jsx
- sort_via_index.jsx

**11-Index:**
- index_charstyles.jsx
- index_independent.jsx
- index_pagerefs_from_topics.jsx

**12-Find-Replace-GREP:**
- grep_editor.jsx
- grep_query_manager.jsx
- Migrate_GREP_Styles.jsx

**13-Import-Export:**
- batch_convert.jsx
- mass-combine.jsx
- MultiPageImporter.jsx
- pdf_individuals.jsx
- press2id.jsx

**16-Utilities:**
- addScriptFolderToMenu.jsx
- runscript.jsx

---

## Version History Summary

| Version | Date | Changes |
|---------|------|---------|
| 1.0.0 | 2026-02-04 | Initial release with 29 scripts, InDesign 2026 compatibility |
