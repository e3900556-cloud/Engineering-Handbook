# The Engineering Handbook

A static website edition of *The Engineering Handbook* — 21 chapters covering the discipline, its foundations, and engineering practice. Built as plain HTML, CSS and JavaScript: no build step, no dependencies, no framework.

## What's in this repository

```
.
├── index.html              # Landing page with the full table of contents
├── chapters/               # One page per chapter (21 files)
├── assets/
│   ├── css/site.css        # All styling
│   └── js/site.js          # Mobile menu + arrow-key navigation
├── engineering-handbook.pdf  # The print edition, for download
├── render.yaml             # Render Blueprint (one-click deploy)
├── .gitignore
└── README.md
```

## Run it locally

Any static file server works. From the repository root:

```bash
python3 -m http.server 8000
```

Then open <http://localhost:8000>. (Opening `index.html` directly from the file system also works, but a local server matches how it will behave in production.)

## Push to GitHub

1. Create a new empty repository on GitHub — for example `engineering-handbook`. Do **not** initialise it with a README, .gitignore or licence, so the push is clean.

2. In this folder, run:

```bash
git init
git add .
git commit -m "The Engineering Handbook — static site"
git branch -M main
git remote add origin https://github.com/<your-username>/engineering-handbook.git
git push -u origin main
```

Replace `<your-username>` with your GitHub account name. If you use SSH, the remote URL is `git@github.com:<your-username>/engineering-handbook.git`.

## Deploy on Render

### Option A — Blueprint (recommended)

The repository includes `render.yaml`, so Render can configure the service for you.

1. Sign in at <https://dashboard.render.com>.
2. Click **New +** → **Blueprint**.
3. Connect your GitHub account and select the `engineering-handbook` repository.
4. Render reads `render.yaml` and shows a **Static Site** named `engineering-handbook`. Click **Apply**.
5. Wait for the first deploy to finish, then open the URL Render gives you (something like `https://engineering-handbook.onrender.com`).

### Option B — Manual static site

1. **New +** → **Static Site**.
2. Connect the repository.
3. Fill in the settings:
   - **Build Command:** leave empty
   - **Publish Directory:** `.`
4. Click **Create Static Site**.

### Notes

- There is no build step, so deploys take only a few seconds.
- Every push to `main` triggers a new deploy automatically.
- To use a custom domain, open the service in Render → **Settings** → **Custom Domains** and follow the DNS instructions.
- Render serves the site over HTTPS by default.

## Editing the content

Each chapter is a self-contained HTML file in `chapters/`. The shared look lives in `assets/css/site.css`; the chapter list in the sidebar is repeated in each file, so if you add or rename a chapter, update the sidebar links in the other pages too (or regenerate them from a template).

## Licence

The text is provided as a general reference for orientation and study. It is not a substitute for applicable codes, standards, manufacturer data, or the judgement of a qualified engineer.

## Troubleshooting

**"Could not open requirements file: requirements.txt" / "Installing Python version…"**

This means Render created a **Web Service** (Python runtime) instead of a **Static Site**. This site has no server and no Python code, so there is nothing to install or run.

Fix it in one of two ways:

- **Delete the service and redeploy as a Static Site.** In Render: open the service → **Settings** → scroll to the bottom → **Delete Web Service**. Then **New +** → **Static Site** (or **New +** → **Blueprint**), pick the repository, leave **Build Command** empty and set **Publish Directory** to `.`.
- **Or change the existing service:** **Settings** → **Build & Deploy** → set **Build Command** to empty and **Publish Directory** to `.`, then **Manual Deploy** → **Deploy latest commit**. If Render will not let you clear the build command, delete the service and use the Static Site route above.

**"Not found" / blank page after deploy**

Check that `index.html` sits at the **root** of the repository, not inside a subfolder. The repository root should look like this:

```
index.html
chapters/
assets/
render.yaml
README.md
```

If you see a single folder (for example `engineering-handbook/`) at the root, move its contents up one level and push again.
