# Documentation

Placeholder for project documentation. Store **SVG figures** under [`images/`](./images/) so diagrams stay versioned with the repo.

## SVG guidelines

Authoring rules for AI-assisted diagrams live in the project root [`.cursorrules`](../.cursorrules). Generated assets belong in `docs/images/` using kebab-case filenames.

## Stack diagram (sample)

This file lives in `docs/` next to `images/`, so the path is relative to **this** Markdown file:

![Doc-gen stack overview](./images/sample-architecture.svg)

Same syntax for your own figures:

```markdown
![Short description](./images/your-diagram.svg)
```

### SVG preview in VS Code / Cursor

The built-in Markdown preview uses **Strict** security by default and **does not render SVG images** (`<img src="*.svg">`), while PNG/JPEG/GIF still work. That behavior is intentional; see **Markdown preview security** in the [VS Code Markdown docs](https://code.visualstudio.com/docs/languages/markdown).

**Fix (once per workspace folder):**

1. Open this repo as a folder (**File → Open Folder…** → `doc-gen`), not as a loose single file, so relative paths resolve correctly.
2. Open the Markdown preview for `docs/README.md`.
3. Run **Markdown: Change preview security settings** from the Command Palette (`Cmd+Shift+P` on macOS, `Ctrl+Shift+P` on Windows/Linux).
4. Choose **Allow insecure content** (keeps scripts disabled but allows **local SVG** in the preview). Alternatively use **Allow insecure local content** if you only need localhost/http edge cases.

Refresh the preview if needed (**Markdown: Refresh preview**). After this, the SVG above should appear.

On **GitHub**, **GitLab**, and most published doc sites, normal `![alt](./images/foo.svg)` references usually render without this step.
