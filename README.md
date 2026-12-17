# Kaif Tanveer — Digital Brand Designer & Graphic Designer

> Visual identities. Digital experiences. Thoughtful design.

**Live site:** [kaiftanveer.vercel.app](https://kaiftanveer.vercel.app)

I'm Kaif Tanveer, a digital brand and graphic designer based in Kanpur, India, available for remote opportunities worldwide. I create visual systems, brand identities and digital experiences shaped by strong concepts, considered typography and purposeful art direction.

> Every decision should have a reason. Distinctive is not the same as decorative — I would rather give you one choice I can explain than five that only look impressive.

This repository is my personal portfolio: a static site with no build step. Open `index.html` and it runs.

## Selected Work

### Digital Experiences
- **Tannex Leather** — Website for a leather-export brand, from visual direction to front-end. Freelance graphic & website designer for Tannex since April 2026: website, brand identity, catalogues, social media and on-page SEO. [Live site](https://www.tannexleather.com)
- **Dentora** — A modern dental clinic website that guides visitors towards booking. [Live demo](https://dentora-phi.vercel.app)
- **Brewn Cafe** — A cafe website for browsing the menu, the space and booking a table. [Live site](https://brewnkanpur.vercel.app/)
- **PrimeShine Solutions** — A multi-page website for a cleaning and facility services company. [Live site](https://primeshinesoloutions.vercel.app/)

### Graphic Design
Visual communication and poster design — typography, imagery, layout and visual storytelling, each piece developed around a distinct concept. The homepage shows a curated selection; more on [Behance](https://behance.net/kaiftanveerxfx).

## Expertise
1. **Brand Identity & Visual Systems** — logos, typography, colour systems, design systems
2. **Graphic Design & Visual Communication** — campaigns, promotional communication, art direction
3. **Digital & Web Design** — responsive layouts, visual hierarchy, interface consistency
4. **Motion Design** — animation, transitions, typography in motion
5. **3D & Visual Exploration** — modelling and digital production

## How I Work
1. **Listen first** — your business, your audience, how you want people to feel
2. **Find one clear idea** — a single concept, with reasoning I can defend
3. **Handle the details** — sizes, formats, responsive layouts, consistency
4. **Hand over, ready to use** — organised files and clear guidelines

## Creative Toolkit
- **Design & Visual Production:** Figma · Adobe Photoshop · Adobe Illustrator · Adobe After Effects · Adobe Premiere Pro · Autodesk 3ds Max
- **Digital Development:** HTML · CSS · Python · GitHub · VS Code

## Education
- **BCA** — Dr. Virendra Swarup College of Management Studies (Expected 2029)
- **ADVFX Plus** — MAAC, Kanpur (Expected 2028)
- **Class XII, CBSE** — The Ganges World School (2026)

## Run It Locally
No build step and no dependencies to install:

```bash
python3 -m http.server 3000
# then open http://localhost:3000
```

(or `npm run dev` if you prefer the script in `package.json`.)

## Deploy (GitHub → Vercel)
Push this folder to a GitHub repository, then in Vercel choose **Add New → Project**, import the repository and press **Deploy** — no framework or build command is needed. Every later push to the main branch deploys automatically.

> **Avoid GitHub's 100-file web-upload limit:** don't drag-and-drop files into the GitHub website — it only accepts 100 files at a time. Push with Git instead (or use GitHub Desktop); there is no file-count limit that way:

```bash
git init
git add .
git commit -m "portfolio"
git branch -M main
git remote add origin https://github.com/<your-username>/<your-repo>.git
git push -u origin main
```

After that, every update is just:

```bash
git add .
git commit -m "update"
git push
```

The included `.gitignore` keeps `node_modules/`, `.env`, `.DS_Store` and `.vercel` out of the repository.

## Project Structure
```
index.html            Page markup for every view (hash-routed)
404.html              Not-found page
assets/
  css/styles.css      Design tokens, layout and components
  js/main.js          Router (URL hash) and project data
  js/posters.js       Posters section: drifting, draggable poster rows
  js/connect.js       "Start your project" enquiry dialog
  js/cv.js            CV page animation
  js/motion.js        Motion section behaviour
  js/lightbox.js      Poster lightbox
  js/theme.js         Light and dark mode
  js/neurons.js       Generative artwork
  js/analytics.js     Analytics
  img/                Posters, project and card images
  video/              Motion promo videos
  Kaif_Tanveer_CV.pdf CV download
favicon.svg · favicon-48.png · apple-touch-icon.png
robots.txt · vercel.json   Clean URLs, security headers, caching
```

## Editing Content
- Projects and their pages: the `P`, `C` and `CFG` objects at the top of `assets/js/main.js`.
- CV page text: the `DATA` array at the top of `assets/js/cv.js`.
- CV download: replace `assets/Kaif_Tanveer_CV.pdf`.

## Let's Work Together
- **Email:** [kaiftnvr@gmail.com](mailto:kaiftnvr@gmail.com)
- **Instagram:** [@webzoniankaif](https://instagram.com/webzoniankaif)
- **Behance:** [behance.net/kaiftanveerxfx](https://behance.net/kaiftanveerxfx)
- **LinkedIn:** [linkedin.com/in/kaiftanveerspc](https://linkedin.com/in/kaiftanveerspc)

---

*Designed & built by Kaif Tanveer · Kanpur, India · Available for remote work worldwide*
