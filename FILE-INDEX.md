# Agentic Tools Presentation - Complete Package

## 📊 Live Presentation

**URL:** https://eponalab.github.io/agentic-tools-presentation/

**Total Slides:** 81 slides covering:
- Tool basics and common problems
- Context engineering principles
- MCP (Model Context Protocol)
- AWS Bedrock AgentCore
- Security (Cedar policies, Interceptors)
- Semantic tool discovery
- Future trends

---

## 📁 Files in Your Google Drive

### 1. Presentation Source Files

#### **Agentic Tools - Presentation Source (slides.md)**
- **File:** [View in Drive](https://drive.google.com/file/d/11Xe12skBIdw-pLu6YmDSrzm9TwdV1-oZ/view?usp=drivesdk)
- **Description:** The main Sli.dev source file. This is what you edit to change the presentation.
- **Format:** Markdown with Sli.dev extensions
- **Size:** ~81 slides
- **Usage:** Edit this file to update the presentation content

#### **Agentic Tools - package.json**
- **File:** [View in Drive](https://drive.google.com/file/d/1oTXfv6RV44JYBNlvqxaSPAlyAqnVmpu0/view?usp=drivesdk)
- **Description:** Node.js dependencies and build scripts
- **Usage:** Defines Sli.dev version and build commands

---

### 2. Documentation Files

#### **Sli.dev - Build Instructions.md**
- **File:** [View in Drive](https://drive.google.com/file/d/1eWPFA2mFYyGY4t6YiAStO5kr6XWCC65n/view?usp=drivesdk)
- **Description:** Complete guide to building, editing, and deploying the presentation
- **Topics:**
  - Prerequisites and setup
  - Development mode (live preview)
  - Building for production
  - Editing Markdown syntax
  - Keyboard shortcuts
  - Deployment to GitHub Pages
  - Troubleshooting

#### **Agentic Tools - Full Presentation Guide.md**
- **File:** [View in Drive](https://drive.google.com/file/d/1XzB-guIpFDw7JNuU-InacMAg1XfWO0ZI/view?usp=drivesdk)
- **Description:** Narrative version with all content, examples, and detailed explanations
- **Format:** Extended markdown with code examples
- **Size:** ~65KB
- **Usage:** Reference for understanding the content in depth

#### **AWS AgentCore - Integration Guide.md**
- **File:** [View in Drive](https://drive.google.com/file/d/1CS5wFaX7Ymua9d3uFymjGjzia1Kxiyxq/view?usp=drivesdk)
- **Description:** Full AgentCore documentation with Cedar examples, Lambda code, semantic routing patterns
- **Topics:**
  - Cedar policy engine examples
  - Request/response interceptors
  - Semantic tool discovery
  - Gateway architecture
  - Integration examples

#### **AWS AgentCore - Integration Summary.md**
- **File:** [View in Drive](https://drive.google.com/file/d/11pz7John2hEUPmm1-Aqs16Yfp8LWRWpE/view?usp=drivesdk)
- **Description:** Quick reference showing what AgentCore content was added and where
- **Usage:** Guide for understanding the AgentCore additions to the presentation

---

### 3. Archived/Reference Files

#### **Agentic Tools - Slide Outline.md**
- **File:** [View in Drive](https://drive.google.com/file/d/1Ftile-s4bKNqJW8XyXN504HZ5tLVVtcQ/view?usp=drivesdk)
- **Description:** Original 43-slide outline (before AgentCore additions)
- **Status:** Superseded by slides.md

#### **Agentic Tools - Full Presentation Guide (Updated).md**
- **File:** [View in Drive](https://drive.google.com/file/d/1XzB-guIpFDw7JNuU-InacMAg1XfWO0ZI/view?usp=drivesdk)
- **Description:** First version with MCP and security sections (before AgentCore)
- **Status:** Use for reference on general patterns

---

## 🛠️ How to Use These Files

### To View the Presentation

Just visit: https://eponalab.github.io/agentic-tools-presentation/

**Controls:**
- `Space` or `→` — Next slide
- `←` — Previous slide
- `O` — Overview mode
- `P` — Presenter mode
- `F` — Fullscreen

---

### To Edit the Presentation

1. **Download `slides.md` from Google Drive**

2. **Set up local environment:**
   ```bash
   mkdir my-presentation
   cd my-presentation
   
   # Download package.json too, then:
   npm install
   ```

3. **Edit `slides.md` in your favorite editor**

4. **Preview changes live:**
   ```bash
   npm run dev
   ```

5. **Build for deployment:**
   ```bash
   npm run build
   ```

6. **Deploy:**
   - Upload `dist/` folder to GitHub Pages
   - Or follow deployment instructions in BUILD-INSTRUCTIONS.md

---

## 📋 Quick Reference

### Presentation Structure

```
Part I: The Basics
  - What are tools?
  - The magic moment
  
Part II: What Goes Wrong
  - Tool confusion
  - Context pollution
  - Decision paralysis
  
Part III: Context Engineering
  - Precision in descriptions
  - The skill pattern
  - Results engineering
  
Part IV: Hard Problems
  - Result size management
  - Tool orchestration
  - Graceful degradation
  
Part V: MCP Revolution
  - MCP overview
  - Context problem (different agents need different formats)
  - Discovery + code execution pattern
  - Gateway with semantic search
  
Part VI: Security
  - HITL patterns
  - Permissions (RBAC)
  - Parameter verification
  - Response redaction
  - Tool authentication
  - AWS AgentCore (Cedar, Interceptors)
  
Part VII: The Future
  - Learning tool composition
  - Self-improving descriptions
  - Meta-tools
```

---

## 🎯 Key Features

### Content Coverage
- ✅ General agentic patterns
- ✅ MCP (Model Context Protocol)
- ✅ AWS Bedrock AgentCore specifics
- ✅ Security best practices
- ✅ Real-world examples with code

### AWS AgentCore Integration
- ✅ Cedar policy engine
- ✅ Lambda interceptors (request & response)
- ✅ Semantic tool discovery
- ✅ Gateway architecture
- ✅ Production deployment patterns

### Presentation Features
- ✅ Syntax-highlighted code blocks
- ✅ Progressive reveals (<v-click>)
- ✅ Professional theme
- ✅ Presenter mode with notes
- ✅ Responsive design
- ✅ Export to PDF support

---

## 🚀 Quick Commands

```bash
# Install dependencies
npm install

# Start development server (live reload)
npm run dev

# Build for production
npm run build

# Preview build locally
npx serve dist

# Export to PDF
npm run export
```

---

## 📦 Dependencies

- **Sli.dev** v0.49.x — Presentation framework
- **@slidev/theme-default** — Default theme
- **Node.js** v18+ — Runtime
- **Vite** — Build tool (included)

---

## 🔧 Configuration Files

### vite.config.ts
```typescript
export default defineConfig({
  base: '/agentic-tools-presentation/',
})
```
**Change the base path** if deploying to a different URL.

### package.json
```json
{
  "scripts": {
    "dev": "slidev",
    "build": "slidev build --base /agentic-tools-presentation/",
    "export": "slidev export"
  }
}
```

---

## 📊 Slide Count Breakdown

- **Original outline:** 43 slides
- **With MCP & Security:** 69 slides
- **With AWS AgentCore:** 81 slides

**Added AgentCore content:**
- 6 security slides (Cedar policies, Interceptors)
- 6 MCP gateway slides (Semantic discovery, routing)
- 1 conclusion slide
- Updated takeaways

---

## 🎨 Customization

### Change Theme
In `slides.md` frontmatter:
```yaml
theme: default  # or: seriph, apple-basic, etc.
```

### Change Colors
Add `style.css`:
```css
:root {
  --slidev-theme-primary: #5d8392;
}
```

### Add Custom Components
Create `components/MyComponent.vue` and use in slides:
```markdown
<MyComponent />
```

---

## 🐛 Troubleshooting

### Common Issues

1. **Port 3030 in use:**
   ```bash
   PORT=3031 npm run dev
   ```

2. **404 on GitHub Pages:**
   - Check `--base` path in package.json
   - Should match repo name

3. **Build fails:**
   ```bash
   rm -rf node_modules dist
   npm install
   ```

4. **Assets not loading:**
   - Verify base path configuration
   - Check browser console for 404s

---

## 📚 Additional Resources

- **Sli.dev Docs:** https://sli.dev
- **Theme Gallery:** https://sli.dev/themes/gallery
- **GitHub Repo:** https://github.com/slidevjs/slidev
- **Discord Community:** https://chat.sli.dev

---

## ✉️ Export Options

### As PDF
```bash
npm run export
```
Output: `slides-export.pdf`

### As PNG Images
```bash
slidev export --format png
```

### As Static HTML
```bash
npm run build
```
Output: `dist/` folder (what's deployed to GitHub Pages)

---

## 🎤 Presentation Tips

1. **Practice with presenter mode** (press `P`) — See notes and next slide
2. **Use overview mode** (press `O`) — Navigate slides visually
3. **Enable drawing mode** (press `D`) — Annotate live
4. **Test keyboard shortcuts** — Space, arrows, G (go to slide)
5. **Have a PDF backup** — Export before presenting
6. **Check on different devices** — Mobile, tablet, desktop

---

## 📞 Need Help?

- **Sli.dev Issues:** https://github.com/slidevjs/slidev/issues
- **Stack Overflow:** Tag with `slidev`
- **Discord:** https://chat.sli.dev

---

## ✅ Checklist for Updates

- [ ] Edit `slides.md` with new content
- [ ] Run `npm run dev` to preview
- [ ] Test all progressive reveals (`<v-click>`)
- [ ] Check code syntax highlighting
- [ ] Review in presenter mode (press `P`)
- [ ] Build with `npm run build`
- [ ] Test built version locally
- [ ] Deploy to GitHub Pages
- [ ] Upload updated `slides.md` to Google Drive
- [ ] Update documentation if structure changed

---

**Last Updated:** 2026-03-22

**Presentation Version:** 2.0 (with AWS AgentCore)

**Live URL:** https://eponalab.github.io/agentic-tools-presentation/
