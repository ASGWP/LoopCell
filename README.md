# LoopCell

Second-life battery modules with real-time BMS telemetry for light EV fleets.
Static website (HTML, CSS, JS) built for the Nile University / Wadhwani Foundation Venture Viability Analysis.

## Files

- `index.html`: the whole site
- `styles.css`: styling
- `script.js`: menu, revenue chart, simulated live dashboard, contact form

## Before publishing: things to edit

1. `script.js`: set `CONTACT_EMAIL` to your real email.
2. `index.html`: replace `[CFO name]` in the Team section (your deck lists Yousef Ehab twice).
3. Optional: swap the initials avatars for real photos.

## Host on GitHub Pages

1. Create a new public repository on github.com (for example `loopcell`).
2. Upload `index.html`, `styles.css`, `script.js` and `README.md` to the root of the repo
   (use **Add file > Upload files**, then **Commit changes**).
3. Go to **Settings > Pages**.
4. Under **Build and deployment**, set **Source** to **Deploy from a branch**,
   choose branch **main** and folder **/ (root)**, then **Save**.
5. Wait 1-2 minutes. Your site will be live at `https://YOUR-USERNAME.github.io/loopcell/`.

### Or with the command line

```bash
git init
git add .
git commit -m "LoopCell website"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/loopcell.git
git push -u origin main
```

Then enable Pages as in step 3-5 above.
