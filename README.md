# Vaishali's portfolio

A portfolio website built with Angular, with a 3D city that moves to each project as you scroll.

## Run it on your computer

1. Install **Node.js 24 LTS** from https://nodejs.org. Angular 22 needs Node 22.22.3 or newer, or 24.15 or newer. Check yours with `node -v`.
2. Open this folder in VS Code, then open **Terminal > New Terminal**.
3. Run these two commands:

```bash
npm install
npm start
```

4. Open http://localhost:4200. The page updates by itself when you save a file.

## Edit your content

| To change | Open this file |
| --- | --- |
| Email, LinkedIn, GitHub, contact form keys | `src/app/data/site.config.ts` |
| Projects, skills, education, certificates | `src/app/data/portfolio.data.ts` |
| Your introduction | `src/app/sections/journey/journey.html` |
| The About text | `src/app/sections/about/about.ts` |
| Colours and fonts | `src/styles.css` |
| Resume | replace `public/resume/Vaishali-Resume.pdf`, same file name |
| Photo and certificates | replace the files in `public/images` |

Links left empty are hidden. Add `repoUrl: 'https://github.com/...'` to a project to show a "View code" link.

## Turn on the contact form

Without setup, **Send message** opens the visitor's email app with the message filled in. To receive messages directly:

1. Create an account at https://www.emailjs.com and add your email as a service.
2. Create a template that uses `{{from_name}}`, `{{reply_to}}` and `{{message}}`.
3. Copy the service ID, template ID and public key into `emailJs` in `src/app/data/site.config.ts`.
4. Send yourself a test message.

The public key is meant to be visible in the browser. Never put your EmailJS **private** key in this project.

## Put it on Netlify

`netlify.toml` already holds the build settings.

- **From GitHub:** push this folder to a repository, then in Netlify import it as an existing project. Leave the settings as they are. If `package.json` isn't at the top of the repository, set the **Base directory** to the folder that has it.
- **By hand:** run `npm run build`, then drag `dist/vaishali-portfolio/browser` onto https://app.netlify.com/drop.

Netlify uses credits for each production deploy, so check your changes with `npm start` before you publish.

## Or put it on Vercel

```bash
git init
git add .
git commit -m "Portfolio website"
```

Create an empty repository on GitHub and follow its instructions to push. Then on https://vercel.com choose **Add New > Project**, pick the repository and press **Deploy**. The build settings are already in `vercel.json`.

## Folder structure

```
public/            images, resume, browser tab icon
src/
  styles.css       shared colours, fonts and buttons
  app/
    data/          all your content and links
    city/          the 3D city (Three.js)
    layout/        header and mobile menu, back-to-top button
    sections/      journey (intro and projects), about, skills,
                   experience, certificates, contact
    services/      sends the contact form
    shared/        project icons
```

## Commands

| Command | What it does |
| --- | --- |
| `npm start` | Runs the site on your computer |
| `npm run build` | Makes the finished site in `dist/` |
| `npm test` | Runs the automatic checks |

If your device asks for reduced motion, animations are off. On Windows: Settings > Accessibility > Visual effects > Animation effects.
