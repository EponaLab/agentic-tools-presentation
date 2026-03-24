# Building the Agentic Tools Presentation with Sli.dev

This guide shows you how to build and deploy the presentation locally or to GitHub Pages.

## Prerequisites

- **Node.js** (v18 or higher)
- **npm** (comes with Node.js)
- **Git** (for deployment)

## Quick Start

### 1. Install Dependencies

```bash
cd agentic-tools-presentation
npm install
```

This installs Sli.dev and all required packages.

### 2. Development Mode (Live Preview)

```bash
npm run dev
```

This starts a local development server at `http://localhost:3030`

**Features:**
- Live reload — changes appear instantly
- Presenter mode — press `P` key
- Overview mode — press `O` key
- Drawing mode — press `D` key

### 3. Build for Production

```bash
npm run build
```

This creates static files in the `dist/` directory.

### 4. Preview the Build

```bash
npx serve dist
```

Opens a local server to preview the built presentation.

---

## File Structure

```
agentic-tools-presentation/
├── slides.md              # Main presentation file (edit this!)
├── package.json           # Dependencies and scripts
├── vite.config.ts         # Build configuration (for GitHub Pages)
└── dist/                  # Built files (generated)
```

---

## Editing the Presentation

### Main File: `slides.md`

This is where all the content lives. It uses extended Markdown with special syntax:

#### Slide Separator

```markdown
---
```

Use `---` to create a new slide.

#### Frontmatter (First Slide)

```yaml
---
theme: default
background: https://images.unsplash.com/...
highlighter: shiki
title: Your Title
---
```

#### Layouts

```markdown
---
layout: center
---

# Centered Content
```

Available layouts:
- `default` — Standard slide
- `center` — Centered content
- `section` — Section divider
- `two-cols` — Two columns
- `image-right` — Image on right
- `image-left` — Image on left

#### Progressive Reveals

```markdown
<v-clicks>

- First point appears
- Then this one
- Finally this

</v-clicks>
```

Use `<v-click>` for single items:

```markdown
<v-click>

This appears on click

</v-click>
```

#### Code Blocks

````markdown
```python
def hello():
    print("Hello, World!")
```
````

Supported languages: Python, JavaScript, TypeScript, Rust, YAML, JSON, Bash, and many more.

#### Tables

```markdown
| Column 1 | Column 2 |
|----------|----------|
| Data 1   | Data 2   |
```

---

## Keyboard Shortcuts

**During Presentation:**
- `Space` or `→` — Next slide/animation
- `←` — Previous slide
- `O` — Overview mode (see all slides)
- `P` — Presenter mode (with notes)
- `D` — Drawing mode
- `F` — Fullscreen
- `G` — Go to slide (enter number)

**In Dev Mode:**
- `R` — Reload
- `Ctrl+C` — Stop server

---

## Deployment Options

### Option 1: GitHub Pages (Manual)

1. **Build the presentation:**
   ```bash
   npm run build
   ```

2. **Create a GitHub repo:**
   ```bash
   git init
   git add dist
   git commit -m "Deploy presentation"
   git remote add origin https://github.com/username/repo.git
   git push -u origin main
   ```

3. **Configure GitHub Pages:**
   - Go to repo → Settings → Pages
   - Source: Deploy from branch `main`
   - Folder: `/` (root)
   - Save

4. **Visit:** `https://username.github.io/repo/`

### Option 2: GitHub Pages (Using the github-pages-deploy Skill)

If you have the OpenClaw skill:

```bash
python3 ~/.openclaw/workspace/skills/github-pages-deploy/scripts/push_site.py \
  --site-dir ./dist \
  --repo YourOrg/your-repo \
  --token YOUR_GITHUB_TOKEN \
  --json
```

### Option 3: Export to PDF

```bash
npm run export
```

Generates a PDF file (requires Playwright to be installed).

---

## Configuration

### Base Path (for GitHub Pages)

In `package.json`, the build script includes:

```json
"build": "slidev build --base /agentic-tools-presentation/"
```

**Change this** if your repo has a different name:
- For `https://username.github.io/my-slides/`, use `--base /my-slides/`
- For custom domain (no subpath), use `--base /`

### Theme Customization

In `slides.md` frontmatter:

```yaml
theme: default  # or: seriph, apple-basic, dracula, etc.
```

Browse themes: https://sli.dev/themes/gallery.html

### Colors and Fonts

Add a `style.css` in the project root:

```css
:root {
  --slidev-theme-primary: #5d8392;
}
```

---

## Troubleshooting

### Port Already in Use

If port 3030 is taken:

```bash
PORT=3031 npm run dev
```

### Build Fails

1. **Clear cache:**
   ```bash
   rm -rf node_modules dist
   npm install
   ```

2. **Check Node version:**
   ```bash
   node --version  # Should be v18+
   ```

### 404 Errors on GitHub Pages

This usually means the base path is wrong.

**Fix:** Update `package.json`:
```json
"build": "slidev build --base /YOUR-REPO-NAME/"
```

Then rebuild and redeploy.

---

## Advanced Features

### Speaker Notes

Add notes below slides (only visible in presenter mode):

```markdown
# Slide Title

Content here

<!--
These are speaker notes.
Only you see them in presenter mode (press P).
-->
```

### Custom Components

Create Vue components in `components/`:

```vue
<!-- components/MyButton.vue -->
<template>
  <button @click="count++">
    Clicked {{ count }} times
  </button>
</template>

<script setup>
import { ref } from 'vue'
const count = ref(0)
</script>
```

Use in slides:

```markdown
<MyButton />
```

### Animations

```markdown
<v-click>

Appears on click

</v-click>

<v-after>

Appears after the previous v-click

</v-after>
```

---

## Resources

- **Sli.dev Documentation:** https://sli.dev
- **Theme Gallery:** https://sli.dev/themes/gallery
- **Showcases:** https://sli.dev/showcases
- **Icons:** https://icones.js.org (use `<carbon-arrow-right />`)
- **GitHub Repo:** https://github.com/slidevjs/slidev

---

## Tips for Great Presentations

1. **Keep slides simple** — One idea per slide
2. **Use visuals** — Diagrams beat walls of text
3. **Progressive reveals** — Build complexity gradually
4. **Code highlighting** — Use syntax highlighting for clarity
5. **Practice with presenter mode** — Use speaker notes
6. **Test on mobile** — Sli.dev is responsive
7. **Export to PDF** — For sharing or backup

---

## Example Workflow

```bash
# Clone or create project
mkdir my-presentation
cd my-presentation

# Initialize
npm init -y
npm install @slidev/cli @slidev/theme-default

# Create slides.md
# (Copy content or start fresh)

# Develop
npm run dev

# Build
npm run build

# Deploy to GitHub Pages
# (Use manual method or automation script)
```

---

## Need Help?

- **Sli.dev Discord:** https://chat.sli.dev
- **GitHub Issues:** https://github.com/slidevjs/slidev/issues
- **Stack Overflow:** Tag with `slidev`

---

## License

Your presentation content is yours. Sli.dev is MIT licensed.

---

**Happy presenting! 🎤**
