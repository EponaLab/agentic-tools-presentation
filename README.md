# Tools and Skills for Agentic AI

A comprehensive presentation on context engineering, tools, and skills for agentic AI systems, covering MCP (Model Context Protocol), AWS Bedrock AgentCore, and security best practices.

## 🎯 Live Presentation

**View the presentation:** https://eponalab.github.io/agentic-tools-presentation/

## 📊 Content

This presentation covers:

- **Part I: The Basics** - What tools are and why they matter
- **Part II: What Goes Wrong** - Tool confusion, context pollution, decision paralysis
- **Part III: Context Engineering** - Precision in descriptions, skill patterns, result engineering
- **Part IV: Hard Problems** - Result size management, orchestration, graceful degradation
- **Part V: MCP Revolution** - Model Context Protocol, discovery + code execution patterns, semantic routing
- **Part VI: Security** - HITL, permissions, parameter/response verification, AWS AgentCore (Cedar policies, Interceptors)
- **Part VII: The Future** - Tool composition, self-improving descriptions, meta-tools

**Total:** 81 slides with code examples and real-world patterns

## 🚀 Quick Start

### Prerequisites

- Node.js (v18+)
- npm

### Development

```bash
# Install dependencies
npm install

# Start dev server with live reload
npm run dev
```

Open http://localhost:3030 to view the presentation.

### Build for Production

```bash
# Build static files
npm run build
```

Output goes to `dist/` directory.

### Export to PDF

```bash
# Export as PDF
npm run export
```

## 📝 Editing

The main presentation file is **`slides.md`** - edit this to change content.

### Slide Structure

```markdown
---
layout: center
---

# Slide Title

Content here

<v-clicks>

- Point 1
- Point 2

</v-clicks>
```

### Key Syntax

- `---` - New slide
- `<v-clicks>` - Progressive reveals
- `<v-click>` - Single item reveal
- ` ```language` - Code blocks with syntax highlighting
- `layout: center|section|default` - Slide layouts

## 🎨 Customization

### Change Theme

Edit frontmatter in `slides.md`:

```yaml
theme: default  # or: seriph, apple-basic, dracula, etc.
```

### Change Colors

Create `style.css`:

```css
:root {
  --slidev-theme-primary: #5d8392;
}
```

## 📚 Documentation

- **BUILD-INSTRUCTIONS.md** - Complete build and deployment guide
- **FILE-INDEX.md** - File reference and troubleshooting
- [Sli.dev Documentation](https://sli.dev)

## 🎮 Keyboard Shortcuts

During presentation:

- `Space` / `→` - Next slide/animation
- `←` - Previous slide
- `O` - Overview mode
- `P` - Presenter mode (with notes)
- `D` - Drawing mode
- `F` - Fullscreen
- `G` - Go to slide (type number)

## 🔧 Configuration

### GitHub Pages Base Path

If deploying to a different repo name, update `package.json`:

```json
"build": "slidev build --base /YOUR-REPO-NAME/"
```

And `vite.config.ts`:

```typescript
export default defineConfig({
  base: '/YOUR-REPO-NAME/',
})
```

## 📦 Project Structure

```
agentic-tools-presentation/
├── slides.md              # Main presentation source
├── package.json           # Dependencies and scripts
├── vite.config.ts         # Build configuration
├── BUILD-INSTRUCTIONS.md  # Detailed build guide
├── FILE-INDEX.md          # File reference
└── .gitignore            # Git ignore rules
```

## 🛠️ Built With

- [Sli.dev](https://sli.dev) - Presentation framework
- [Vite](https://vitejs.dev) - Build tool
- [Vue](https://vuejs.org) - UI framework
- [Shiki](https://shiki.matsu.io) - Syntax highlighting
- [UnoCSS](https://unocss.dev) - CSS engine

## 📄 License

Content is proprietary. Sli.dev framework is MIT licensed.

## 🤝 Contributing

This is a presentation project. For issues or suggestions, please open an issue.

## 📧 Contact

For questions about the content or AWS Bedrock AgentCore implementations, please reach out through GitHub issues.

---

**Last Updated:** March 2026  
**Version:** 2.0 (with AWS AgentCore)
