# Contributing to InDesign Scripts 2026

Thank you for your interest in contributing to this project. This guide explains how to report issues, submit fixes, and add new scripts.

## Table of Contents

- [Code of Conduct](#code-of-conduct)
- [Reporting Issues](#reporting-issues)
- [Submitting Changes](#submitting-changes)
- [Adding New Scripts](#adding-new-scripts)
- [Coding Standards](#coding-standards)
- [Testing](#testing)
- [Documentation](#documentation)

## Code of Conduct

- Be respectful and constructive
- Focus on the technical merits of contributions
- Give credit to original authors
- Respect existing licenses

## Reporting Issues

### Bug Reports

If a script is not working correctly:

1. Go to [Issues](https://github.com/101sam/indesign-scripts-2026/issues)
2. Click **New Issue**
3. Select **Bug Report**
4. Provide the following information:
   - Script name
   - InDesign version (e.g., 2026, v21.0)
   - Operating system (macOS/Windows)
   - Steps to reproduce the issue
   - Expected behavior
   - Actual behavior
   - Error message (copy the full text)
   - Screenshots if applicable

### Compatibility Issues

If a script does not work with a specific InDesign version:

1. Go to [Issues](https://github.com/101sam/indesign-scripts-2026/issues)
2. Click **New Issue**
3. Select **Compatibility Issue**
4. Specify:
   - Script name
   - InDesign version where it fails
   - InDesign version where it works (if known)
   - Error details

### Feature Requests

For suggestions and improvements:

1. Go to [Issues](https://github.com/101sam/indesign-scripts-2026/issues)
2. Click **New Issue**
3. Select **Feature Request**
4. Describe:
   - What you would like to see
   - Why it would be useful
   - Any implementation ideas

## Submitting Changes

### Fork and Clone

1. Fork this repository
2. Clone your fork:
   ```bash
   git clone https://github.com/YOUR-USERNAME/indesign-scripts-2026.git
   cd indesign-scripts-2026
   ```
3. Add the upstream remote:
   ```bash
   git remote add upstream https://github.com/101sam/indesign-scripts-2026.git
   ```

### Create a Branch

Create a branch for your changes:

```bash
git checkout -b fix/script-name-issue
```

Use descriptive branch names:
- `fix/script-name-issue` - Bug fixes
- `feat/new-script-name` - New scripts
- `docs/update-readme` - Documentation changes

### Make Changes

1. Make your changes
2. Test thoroughly in InDesign
3. Update documentation if needed

### Commit Guidelines

Use clear, descriptive commit messages:

```
fix(script-name): description of fix

- Detail 1
- Detail 2
```

Examples:
- `fix(runscript): replace exit() with return for ID2026 compatibility`
- `feat(text-formatting): add new word-count script`
- `docs(readme): update installation instructions`

### Submit Pull Request

1. Push your branch:
   ```bash
   git push origin fix/script-name-issue
   ```
2. Go to GitHub and create a Pull Request
3. Fill in the PR template:
   - Describe what changes were made
   - Reference any related issues
   - List testing performed

## Adding New Scripts

### Requirements

New scripts must:

1. **Work with InDesign 2024+** - Test on current versions
2. **Have clear licensing** - GPL, MIT, or similar open-source license
3. **Include attribution** - Credit the original author
4. **Be useful** - Provide value to the community
5. **Not duplicate** - Check existing scripts first

### Steps to Add a Script

1. Determine the appropriate category folder
2. Add the script file with proper naming:
   - Use lowercase with underscores: `my_script.jsx`
   - Be descriptive: `sort_paragraphs.jsx` not `sp.jsx`
3. Add header comment with:
   - Description
   - Original author
   - Original source URL
   - License
4. Apply compatibility fixes if needed (replace `exit()` with `return`)
5. Update documentation:
   - Add to README.md scripts table
   - Add to CREDITS.md
   - Add to CHANGELOG.md

### Script Header Template

```javascript
// DESCRIPTION: Brief description of what the script does
// Original Author: Author Name
// Original Source: https://original-source-url.com
// License: GPL-2.0 / MIT / etc.
// Modified: 2026-02-04 - InDesign 2026 compatibility fixes

(function() {
    // Script code here
}());
```

## Coding Standards

### JavaScript Style

- Use consistent indentation (tabs or spaces, match existing code)
- Add comments for complex logic
- Use descriptive variable names
- Wrap scripts in IIFE to avoid global pollution:
  ```javascript
  (function() {
      // code here
  }());
  ```

### Compatibility

- Avoid `exit()` - use `return` instead
- Test on multiple InDesign versions
- Handle errors gracefully with try/catch
- Check for required features before using them

### Do Not Use

- `exit()` - Causes crashes in InDesign 2024+
- Global variables without namespacing
- Deprecated InDesign APIs

## Testing

Before submitting:

1. **Test in InDesign** - Run the script multiple times
2. **Test error cases** - What happens with invalid input?
3. **Test on different documents** - Various page sizes, content types
4. **Check for memory leaks** - Scripts should clean up after themselves

### Test Checklist

- [ ] Script runs without errors
- [ ] Script produces expected results
- [ ] Script handles edge cases
- [ ] Script works with InDesign 2024+
- [ ] No `exit()` calls remain
- [ ] Documentation is updated

## Documentation

### README Updates

When adding scripts, update the scripts table in README.md:

```markdown
| `script_name.jsx` | Brief description | Original Author |
```

### CREDITS Updates

Add new authors to CREDITS.md with:
- Author name
- Website/GitHub link
- List of contributed scripts

### CHANGELOG Updates

Add changes to CHANGELOG.md under the appropriate version:

```markdown
### Added
- `new_script.jsx` - Description (Original Author)

### Fixed
- `existing_script.jsx` - Description of fix
```

## Questions?

If you have questions about contributing:

1. Check existing [Issues](https://github.com/101sam/indesign-scripts-2026/issues)
2. Open a new issue with the **Question** label
3. Be specific about what you need help with

---

Thank you for contributing to the InDesign scripting community.
