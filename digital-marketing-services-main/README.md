# GrowthForge — Digital Marketing Services Template

A modern, responsive, conversion-focused digital marketing services webpage built for the **Web & Product Development internship assignment (Option 3: UI/UX + Functional Frontend)**.

**Stack:** Vanilla HTML, CSS, JavaScript (no build step, hosts anywhere, fast-loading).

## ✨ Features
- Sticky nav with mobile hamburger menu
- Hero with headline, sub-headline, dual CTA & animated proof cards
- Pain points → solution/value sections
- **Services carousel** (SEO, Paid Ads, Social, Branding, Content, Web/CRO) with arrows, dots, autoplay & swipe
- **Pricing**: 4 plans (Brand Kickstart, Growth Engine, Revenue Accelerator, Infinity Enterprise) with GST line & Buy buttons
- Feature **comparison table**
- Trust section: result stats, testimonials carousel, client logos (dummy data)
- Final CTA + inquiry form with live validation (Buy buttons pre-fill the plan)
- Fully responsive (desktop / laptop / tablet / mobile) + scroll reveal animations

## 📁 Files
| File | Purpose |
|---|---|
| `index.html` | Page markup & all sections |
| `styles.css` | Design system & responsive styles |
| `script.js` | Sliders, mobile nav, form validation, scroll reveal |
| `DESIGN.md` | UI/UX design system (for the Figma/design deliverable) |
| `.gitlab-ci.yml` | Auto-deploy to GitLab Pages |

## 🚀 Run locally
Just open `index.html` in a browser. (Optional: `python3 -m http.server` then visit http://localhost:8000.)

## 🌐 Live link options
**GitLab Pages (automatic):** every push to the default branch runs the `pages` job. After it finishes, find the URL under **Deploy > Pages** — typically `https://sairamuk2005-group.gitlab.io/digital-marketing-services/`.

**Netlify:** drag-and-drop the project folder at https://app.netlify.com/drop for an instant `*.netlify.app` link.

## 🎨 Design deliverable
See `DESIGN.md` for the full design system. To produce an editable Figma file fast, use the **html.to.design** Figma plugin and paste the live Pages URL.
