# 🚀 Pardeep Sharma Portfolio

A modern, responsive, and animated personal portfolio website built with **Next.js, Tailwind CSS, and Framer Motion**.
Designed to showcase projects, skills, and experience through a clean interface, a warm espresso and caramel color theme, and smooth user interactions.

🔗 **Live:** [pardeep-sharma-portfolio.vercel.app](https://pardeep-sharma-portfolio.vercel.app)

---

## ✨ Features

* 🎨 Warm, premium dark theme (Espresso & Caramel) with a single accent color
* 🧩 Centralized color system: the entire theme is controlled from one file
* 🎬 Smooth animations using Framer Motion
* 📱 Fully responsive (mobile, tablet, desktop)
* 🧭 Interactive navigation with a mobile drawer
* 💼 Featured projects showcase
* 📊 Skills, core competencies, and experience timeline
* 📬 Contact form UI
* 🔗 Social media integration (GitHub, LinkedIn, Twitter)
* ⏳ Custom animated loader on startup

---

## 🛠️ Tech Stack

* **Framework:** Next.js (App Router)
* **Styling:** Tailwind CSS v4
* **Animations:** Framer Motion
* **Icons:** Lucide React
* **Fonts:** Geist (via next/font)

---

## 🎨 Color System

All colors are defined as semantic design tokens in a single file:

```
app/styles/colors.css
```

Components use only the semantic token names (for example `bg-surface-card`, `text-text-muted`, `border-border-subtle`) and never raw color values. Changing the theme therefore requires editing only this one file.

### Current theme: Espresso & Caramel

| Role | Token | Value |
| --- | --- | --- |
| Page background | `--bg-canvas` | `#231813` |
| Cards | `--surface-card` | `#2B1D17` |
| Elevated surfaces | `--surface-elevated` | `#38271F` |
| Borders | `--border-subtle` | `#3E2D24` |
| Headings | `--text-primary` | `#FAF6F0` |
| Body text | `--text-muted` | `#BFAA94` |
| Accent (buttons, links, highlights) | `--brand-primary` | `#C68A5A` |

### Design guidelines

* **Single accent color.** Caramel is the only accent. Secondary tokens are tone-on-tone shades of the same hue.
* **No gradient text and no glow effects.** Surfaces are flat, with subtle borders.
* **Button text** on accent backgrounds uses the dark background color (`text-bg-canvas`) for readable contrast.
* **Accent usage** is limited to buttons, links, tags, and timeline markers, roughly 10% of the interface.

### Changing the theme

1. Open `app/styles/colors.css`.
2. Update the hex values inside the `:root` block. Keep the token names unchanged.
3. Save the file. Every component updates automatically.

---

## 🚀 Getting Started

```bash
# Clone the repository
git clone <your-repository-url>
cd <your-project-folder>

# Install dependencies
npm install

# Start the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Production build

```bash
npm run build
npm start
```

---

## 📧 Contact

* Email: **[sharmaji336659@gmail.com](mailto:sharmaji336659@gmail.com)**
* Location: Yamuna Nagar, Haryana

---

## ⭐ Show your support

If you like this project, give it a ⭐ on GitHub!