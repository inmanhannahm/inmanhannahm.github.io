# Setting up your website: step by step

You only do Parts 1–4 once. Part 5 is how you'll update the site from then on.
Time needed: about 30 minutes, plus waiting for the domain to connect (anywhere from a few minutes to a few hours).

Throughout this guide, replace:
- `USERNAME` with your GitHub username
- `yourdomain.com` with the domain you bought on Porkbun

---

## What's in the folder

| Folder / file | What it is | Will you edit it? |
|---|---|---|
| `_projects/` | One text file per project. **This is the main thing you'll edit.** | Yes, often |
| `_areas/` | The overview page for each area (Baja, Seaspan, Type One, School) | When a role changes |
| `_data/resume.yml` | Your resume content | Yes |
| `_data/sections.yml` | The project groups (Baja, Seaspan, Type One, School) and their banner photos | When you start a new co-op |
| `_data/skills.yml` | The skills in the home page Toolbox | Sometimes |
| `_config.yml` | Your name, email, LinkedIn, domain, and PDF file names | Once |
| `assets/files/` | Your resume and portfolio PDFs | When they change |
| `index.html`, `about.html` | Home and About page text (look for ✏️) | Once, then rarely |
| `assets/images/` | All photos. `projects/` for project photos, `me/` for photos of you | Yes |
| `assets/css/style.css` | Colours and styling (colours are at the very top) | Only to change the look |
| `_layouts/`, `_includes/`, `assets/js/` | The machinery that builds the pages | No |

---

## Part 1: Make a GitHub account

1. Go to **github.com** and click **Sign up**.
2. Choose your username carefully, because it appears in the site's backup address (`USERNAME.github.io`). Something like `hannahinman` is good.
3. Verify your email when GitHub asks.
4. The free plan is all you need.

## Part 2: Create the repository (the folder that holds your site)

1. Once you're logged in, click the **+** in the top-right corner, then **New repository**.
2. For **Repository name**, type exactly: `USERNAME.github.io` (your username in lowercase, then `.github.io`).
   - Using this exact name makes the site live at the main address instead of a sub-folder. If you name it anything else, the styling will break.
3. Set it to **Public**. GitHub Pages is free for public repositories.
4. Leave "Add a README", ".gitignore", and "license" **unticked**.
5. Click **Create repository**.

## Part 3: Put the website files into the repository

The site has about 140 files, and GitHub's website only takes 100 at a time, so use the free **GitHub Desktop** app. It's also the easiest way to update the site later.

1. Install **GitHub Desktop** from desktop.github.com and sign in with your GitHub account.
2. Go back to your new repository on github.com. Click the green **Code** button, then **Open with GitHub Desktop**. (Or in GitHub Desktop: **File → Clone repository**, then pick `USERNAME.github.io`.)
3. GitHub Desktop asks where to save it. The default is fine; just remember the location (e.g. `Documents/GitHub/USERNAME.github.io`). Click **Clone**.
4. Unzip `hannah-website.zip` (Mac: double-click; Windows: right-click → **Extract All**).
5. Open the unzipped `hannah-website` folder, select **everything inside it** (Ctrl+A / Cmd+A) and **copy** it.
6. Open the repository folder from step 3 (in GitHub Desktop: **Repository → Show in Finder/Explorer**) and **paste**. The repository folder should now directly contain `_config.yml`, `index.html`, `_projects`, `assets`, etc. (not a `hannah-website` folder).
7. Back in GitHub Desktop, you'll see all the files listed as changes. At the bottom left, type a summary like `First version of site` and click **Commit to main**.
8. Click **Push origin** at the top. Your files are now on GitHub.

## Part 4: Turn the site on and connect your domain

### 4a. Turn on GitHub Pages
1. In your repository, click **Settings** (the gear tab at the top).
2. In the left sidebar, under "Code and automation", click **Pages**.
3. Under **Build and deployment**, set:
   - **Source:** Deploy from a branch
   - **Branch:** `main`, folder `/ (root)`. Then click **Save**.
4. Wait 1–3 minutes. Click the **Actions** tab at the top of the repository. A green tick next to "pages build and deployment" means the site is live.
5. Go to `https://USERNAME.github.io` and your site should appear. 🎉

### 4b. Tell GitHub about your domain
1. Go back to **Settings → Pages**.
2. Under **Custom domain**, type `yourdomain.com` (no `https://` and no `www`), then click **Save**.
   - GitHub adds a file called `CNAME` to your repository. That's expected, so leave it.
3. GitHub will say the DNS check is failing or in progress. That's normal until you finish the next step.

### 4c. Point your Porkbun domain at GitHub
**The easy way (Quick Connect):**
1. Log in at **porkbun.com**, then click **Account → Domain Management**.
2. Find your domain and click **Details** to expand it.
3. Next to **Quick DNS Config** (sometimes called Quick Connect), click to open it and choose **GitHub**.
4. Enter your GitHub username when it asks and confirm. Porkbun adds the right records for you.

**The manual way (if Quick Connect isn't there):**
1. In Domain Management, open your domain's **DNS** records. Hover over the domain and click **DNS**.
2. **Delete** the default Porkbun records that point at a parking page. These are usually an `ALIAS` record for the blank host and a `CNAME` for `*`, pointing to something like `pixie.porkbun.com`.
3. Add four **A** records. Leave **Host** blank each time, and use these **Answers**:
   - `185.199.108.153`
   - `185.199.109.153`
   - `185.199.110.153`
   - `185.199.111.153`
4. Add one **CNAME** record with Host `www` and Answer `USERNAME.github.io`.
5. Leave TTL at the default.

### 4d. Wait, then turn on HTTPS
1. DNS changes take anywhere from a few minutes to a few hours (rarely up to 24 hours).
2. Check **Settings → Pages** now and then. When the domain check shows a green tick, tick **Enforce HTTPS**. If the box is greyed out, GitHub is still making your security certificate. Give it up to an hour, then refresh.
3. Visit `https://yourdomain.com`. You're live!

### 4e. Put in your details
1. In your repository, click `_config.yml`, then the **pencil icon** (Edit) in the top right.
2. Change `email`, `linkedin`, and `url` (use `https://yourdomain.com`).
3. Click **Commit changes…**, then **Commit changes** again.

---

## Part 5: Updating your site (the everyday stuff)

**How every edit works:** open a file on github.com → click the pencil → make your change → **Commit changes**. The live site updates in about 1–2 minutes. If you don't see a change, refresh with Ctrl+Shift+R (Windows) or Cmd+Shift+R (Mac), because your browser may be showing an old copy.

> Tip: since you have GitHub Desktop, you can also edit files on your laptop: change or add files in the repository folder (in any text editor, or just drag in photos), then in GitHub Desktop click **Commit to main** and **Push origin**.

### Edit a project
1. Go to the `_projects` folder and click the project's file.
2. Click the pencil. The top section between the `---` lines is the project's details:
   ```
   title: "Lower Control Arm"
   section: baja          ← which group it's in
   order: 2               ← position in that group (1 = top)
   when: "2025"
   role: "Designer"
   team: "Suspension subteam"
   featured: false        ← true = shows on the home page (first 3 featured)
   summary: "One or two sentences. Shows in the list and the preview."
   image: /assets/images/projects/lower-control-arm/cover.jpg
   skills:
     - SolidWorks
     - FEA
   ```
3. Everything **below** the second `---` is the write-up. It uses Markdown:
   - `## Heading` makes a heading
   - `- item` makes a bullet point
   - `**bold**` makes **bold** text
   - `![caption](/assets/images/projects/photo.jpg)` puts a photo in the middle of the text
4. Commit.

### Add a new project
1. Open any existing project file, click the pencil, select all the text, and copy it. Then click **Cancel changes**.
2. Go into the `_projects` folder and click **Add file → Create new file**.
3. Name it with lowercase letters and hyphens, ending in `.md`, like `brake-pedal.md`. The name becomes the web address (`yourdomain.com/projects/brake-pedal/`).
4. Paste, change the details and write-up, and commit. The project shows up on the Projects page, gets its own full page, and is added to the portfolio PDF automatically.

### Add photos
1. Go to `assets/images/projects/` (or `assets/images/me/` for photos of you).
2. Click **Add file → Upload files**, drag your photos in, and commit.
3. Point to the photo from the project: `image: /assets/images/projects/your-photo.jpg`.
4. Photo tips:
   - JPG, about 1600–2000 px wide, under 1 MB each. Big phone photos make the site slow, so shrink them first (tinyjpg.com or squoosh.app work well).
   - Use file names with **no spaces**, like `lca-on-car.jpg`.
   - Names are case-sensitive: `Photo.JPG` and `photo.jpg` are different files.
5. Each project has its own photo folder, like `assets/images/projects/rear-knuckle/`. Its `cover` photo is the main one.
6. The **Photos** section at the bottom of a project page comes from the `gallery:` list in the project's details:
   ```
   gallery:
     - image: /assets/images/projects/lower-control-arm/weld-jig.jpg
       caption: "Welding the first arm"
       size: half
     - image: /assets/images/projects/lower-control-arm/on-car.jpg
       caption: "Installed on the car"
       size: full
   ```
   `size` sets the shape: `full` (a big photo across the whole width), `half` (landscape), `third` (square), or `tall` (portrait). Photos fit together in rows automatically, so mix them however you like. Clicking any photo on the site opens it full screen.
7. To put photos **in the middle of the write-up** (for example CAD → FEA → finished part), add this line where you want them (up to three side by side):
   ```
   {% include figure.html src="/assets/images/projects/rear-knuckle/cad.jpg" caption="Concept CAD" src2="/assets/images/projects/rear-knuckle/fea.jpg" caption2="FEA" src3="/assets/images/projects/rear-knuckle/final.jpg" caption3="Finished part" %}
   ```
   For one big photo, use only `src` and `caption` and add `wide=true`.
8. Once your real photos are in, you can delete the placeholder `.svg` files.

### Photos of you
The home and About pages currently use `hero.svg`, `about-1.svg`, `about-2.svg`, `about-3.svg`, and `about-4.svg`.
1. Upload your photos to `assets/images/me/`.
2. Edit `index.html` (home) and `about.html`. Find the `.svg` file names and change them to your photo names, for example `hero.svg` → `hero.jpg`.
3. While you're in those files, replace the text marked ✏️.

### Update your resume
Edit `_data/resume.yml`. Keep the spacing exactly as it is (spaces, not tabs), and wrap any line that contains a colon in "quotes". The Resume page and its PDF both update.

### Start a new co-op (or add a new group)
1. In `_data/sections.yml`, copy one of the blocks and change its `id`, `title`, `subtitle`, and `color`. Put `category: coop` so it shows under the Co-op filter.
2. Set `section:` in that co-op's project files to the new `id`.

### Edit an area's overview page
Clicking a banner under "Explore by area" on the home page opens an overview of your work there (for example `yourdomain.com/work/seaspan/`). The text, highlights, and details for each one are in the `_areas` folder, one file per area, with the same layout as a project file. Its banner photo and colour come from `_data/sections.yml`. When you start a new job, add a section in `sections.yml` and a matching file in `_areas` with the same name (e.g. `_areas/newcompany.md` with `section: newcompany`).

### Hide a project from the portfolio PDF
Add `portfolio: false` to the project's details. It stays on the website.

### Your logo
Your cursive H logo is used as the first letter of your name in the header and on the home page. It lives in `_includes/logo.html` (used on the site) and `assets/images/logo.svg` (a standalone copy you can use elsewhere). Its colour is set by `.logo-h` in `assets/css/style.css`. The little icon in the browser tab is `assets/images/favicon.svg`.

### Change colours
Open `assets/css/style.css`. The colours are at the very top (`--bg`, `--rust`, and so on), and each one has a note saying what it does. Section colours are in `_data/sections.yml`.

### Your resume PDF
The Resume page shows your resume in the site's style. Its **Download PDF** button opens a real PDF file.
1. Go to `assets/files/` and click **Add file → Upload files**.
2. Upload your resume PDF named exactly `resume.pdf`. It replaces the placeholder that's there now.
3. Commit. When you update your resume, upload the new PDF the same way, and update `_data/resume.yml` so the page matches.

### Your portfolio PDF
The **Portfolio** button at the top of every page opens `assets/files/portfolio.pdf` directly (there's no separate portfolio page). The one there now was made from the placeholder content, so remake it once your projects are real:
1. In Chrome, go to `yourdomain.com/portfolio/print/`. This is a hidden page laid out for printing, one project per page. It isn't linked anywhere on the site.
2. Click **Make PDF**. In the print window, set **Destination** to **Save as PDF**, tick **Background graphics** (under "More settings"), untick **Headers and footers**, and save.
3. Upload the file to `assets/files/` named exactly `portfolio.pdf` and commit.
4. Do this again whenever you add or change projects.

You can rename either file if you like. Just change the matching line (`resume_pdf` or `portfolio_pdf`) in `_config.yml`.

---

## If something goes wrong

| Problem | Fix |
|---|---|
| Site has no styling (plain text, no colours) | The repository must be named exactly `USERNAME.github.io`. Check under Settings → General. |
| A change isn't showing | Wait 2 minutes, then hard-refresh (Ctrl/Cmd+Shift+R). |
| Red ✗ in the **Actions** tab | The site didn't rebuild. Click the red ✗ to see the error; it usually names the file. Most often it's a formatting slip in a `.yml` file or a project's details: a missing space after `-`, a tab instead of spaces, or a colon in text without quotes. Fix it and commit again. The old version of the site stays up until then. |
| A photo doesn't appear | Check the path and spelling, including capitals and `.jpg` vs `.JPG`. |
| Domain doesn't work after a day | Re-check the Porkbun DNS records in Part 4c, and that the Custom domain in Settings → Pages is still filled in. |
| A skill shows 0 or is missing from the Toolbox | Its spelling in the project file must match `_data/skills.yml` exactly. Skills with 0 projects are hidden automatically. |
