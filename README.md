# Arrow Escape: Picture Puzzle

A mobile puzzle game made as a PWA (Progressive Web App): plain HTML, CSS and JavaScript, no build step, no frameworks, no internet needed once installed. It is packaged for Google Play with PWABuilder as a Trusted Web Activity (TWA): the Play Store app is a thin shell that opens your website full-screen.

**How to play:** tap an arrow to slide it out the way its head points. If another arrow is in the way it bumps, turns red and you lose one of 3 hearts. Every cleared arrow uncovers part of a scrambled jigsaw. When all arrows are gone, swap the jigsaw pieces (tap two pieces, or drag one onto another) until the picture is complete. You get 1 to 3 stars depending on hearts left.

---

## What's in the folder

```
index.html              the game page
privacy.html            privacy policy (link it in the Play Console)
manifest.webmanifest    app name, icons, colours, screenshots
sw.js                   service worker: offline support + "update available" toast
css/style.css
js/
  main.js        start-up, level flow, render loop, Android back button, updates
  levels.js      1,000,000 levels, each computed from its number (shape + difficulty + seed)
  rng.js         seeded random numbers (same seed = same board)
  generator.js   builds the always-solvable arrow board and the jigsaw
  arrows.js      step 1: arrow board drawing, sliding, bumping
  jigsaw.js      step 2: jigsaw pieces, tap/drag swapping
  art.js         the 9 illustrations, drawn in code
  audio.js       sound effects (Web Audio API) + vibration
  storage.js     saves stars + settings on the device
  ui.js          screens, level map, dialogs, toast, confetti
icons/
  icon.svg               source artwork for the icon (edit this one)
  icon-192.png, icon-512.png, maskable-512.png
screenshots/             2 store/manifest screenshots (1080×1920)
store/feature-graphic.jpg   1024×500 Google Play feature graphic
tools/
  make-icons.mjs         turns icons/icon.svg into the PNG icons
  feature-graphic.html   re-creates the feature graphic
.well-known/assetlinks.json   proves to Android that the app and the website belong together
.nojekyll                lets GitHub Pages serve the .well-known folder
```

---

## 1. Test on your phone with VS Code "Live Server"

1. In VS Code, open the **Extensions** panel (Ctrl+Shift+X), search for **Live Server** (by Ritwick Dey) and click **Install**.
2. **File → Open Folder…** and choose this project folder.
3. Right-click `index.html` in the file list → **Open with Live Server**. Your browser opens `http://127.0.0.1:5500/`. If Windows asks whether to allow access to the network, allow it on **Private networks**.
4. Find your laptop's local IP address. In VS Code open a terminal (**Terminal → New Terminal**) and run:
   - Windows: `ipconfig`. Look under your **Wi-Fi** adapter for **IPv4 Address**, e.g. `192.168.1.23`.
   - Mac: `ipconfig getifaddr en0`
5. Make sure the phone is on the **same Wi-Fi** as the laptop. In Chrome on the phone open `http://192.168.1.23:5500/` (your IP, port 5500).
6. Play. Every time you save a file, Live Server reloads the page.

**If the phone can't connect:** check that both devices are on the same network (not a "guest" network), and that the Windows firewall allowed VS Code/Node on private networks. In VS Code settings you can also turn on `liveServer.settings.useLocalIp`.

**About offline mode while testing:** the service worker (offline support, the update toast, "Install app") only runs on **HTTPS** or on **localhost**. On `http://192.168.x.x` it is switched off and you'll see a warning in the console. That's expected, and the game itself still works. You'll test offline mode properly after deploying (step 2), because the real site is HTTPS.

**If your edits don't show up on the laptop:** on `localhost` the service worker *does* run and serves cached files. In Chrome press F12 → **Application** → **Service workers** → tick **Update on reload** while you develop.

---

## 2. Deploy for free (HTTPS, at the root of a domain)

Android checks a file at **`https://YOUR-DOMAIN/.well-known/assetlinks.json`**, and it only looks at the **root** of the domain. If your game lives in a sub-folder like `https://name.github.io/arrow-escape/`, that file can't be at the root, so the Play Store app will show a **browser address bar** at the top. Use one of the two options below, which both put the game at the root.

### Option A: Netlify (drag and drop)

1. Create a free account at <https://app.netlify.com> (sign in, so the site is permanent).
2. Go to **Sites → Add new site → Deploy manually**, and drag the **whole project folder** (the one containing `index.html`) onto the page.
3. You get an address like `https://random-words-123.netlify.app`. Change it under **Site configuration → Change site name**, e.g. `arrow-escape-game.netlify.app`.
4. **To update later:** open the site in Netlify → **Deploys** → drag the folder onto the "drag and drop your site output folder here" box.

### Option B: GitHub Pages with a `<username>.github.io` repository

1. Create a free account at <https://github.com>.
2. In VS Code open the **Source Control** panel (Ctrl+Shift+G) → **Initialize Repository**. Type a message such as `first version` and click **Commit** (choose **Yes** to stage all files).
3. Click **Publish Branch**, sign in to GitHub when asked, choose **public**, and name the repository exactly **`<your-username>.github.io`** (for example `sunnydev.github.io`).
4. On github.com open that repository → **Settings → Pages** → *Build and deployment*: **Deploy from a branch**, branch **main**, folder **/ (root)** → **Save**.
5. After a minute the game is live at `https://<your-username>.github.io/`.
6. **To update later:** commit in VS Code, then click **Sync Changes**.

The `.nojekyll` file is what makes GitHub Pages serve the `.well-known` folder. Don't delete it.

### Check the deployed site on your phone

- Open the address in Chrome on the phone and play a level.
- Turn on **airplane mode**, close the tab, open the address again: the game should still load. That's offline mode working.
- Chrome's menu should offer **Add to Home screen / Install app**.

---

## 3. Package the Android app with PWABuilder

1. Go to <https://www.pwabuilder.com>, paste your site address and click **Start**. Fix anything it marks red (nothing should be red).
2. Click **Package for stores** → **Android** → **Generate Package**. Check these options:
   - **Package ID:** e.g. `com.yourname.arrowescape`. **This can never be changed** once the app is on Play.
   - **App name / Short name:** `Arrow Escape: Picture Puzzle` / `Arrow Escape`
   - **Version code:** `1` (each new upload needs a higher number) · **Version name:** `1.0.0`
   - **Signing key:** **Create new**, and fill in your name/organisation.
3. Click **Download**. The zip contains:
   - `*.aab`: the file you upload to Google Play
   - `*.apk`: for installing directly on your own phone to test
   - `signing.keystore` and `signing-key-info.txt`: **your signing key and its passwords**
   - `assetlinks.json`: needed in step 4

**Keep the key safe.** Copy `signing.keystore` and `signing-key-info.txt` to at least two safe places, such as a password manager and a USB stick or private cloud folder. Every future update of the app must be signed with this same key. **Never** put them in the website folder or on GitHub (the included `.gitignore` blocks the usual file names).

---

## 4. Connect the app to your website (assetlinks.json)

Without this step the Play app shows a browser address bar.

1. Open the `assetlinks.json` from the PWABuilder zip. It contains your `package_name` and a `sha256_cert_fingerprints` value, which looks like `AB:CD:12:...` (32 pairs).
2. Open `.well-known/assetlinks.json` in this project and replace the placeholder text with those values.
3. **After your first upload to Google Play (step 5)**, Google re-signs the app with its own key ("Play App Signing"). In the Play Console open **Test and release → Setup → App signing** (sometimes shown as **App integrity**), copy the **SHA-256 certificate fingerprint** of the **App signing key**, and add it as a **second** fingerprint. The finished file looks like this:

   ```json
   [
     {
       "relation": ["delegate_permission/common.handle_all_urls"],
       "target": {
         "namespace": "android_app",
         "package_name": "com.yourname.arrowescape",
         "sha256_cert_fingerprints": [
           "AA:BB:...fingerprint from PWABuilder...",
           "CC:DD:...App signing key fingerprint from Play Console..."
         ]
       }
     }
   ]
   ```

4. Redeploy the site (step 2).
5. Check it: open `https://YOUR-DOMAIN/.well-known/assetlinks.json` in a browser. You should see your JSON, not a "404" page. Optionally confirm with Google's checker: <https://developers.google.com/digital-asset-links/tools/generator>.

If the Play-installed app still shows an address bar: re-check the package name and both fingerprints, then clear the app's data (or uninstall and reinstall it).

---

## 5. Publish on Google Play

1. Create a developer account at <https://play.google.com/console> (one-time US$25 fee + identity verification).
2. **Create app** → name `Arrow Escape: Picture Puzzle`, language, **Game**, **Free** → accept the declarations.
3. Work through the **Dashboard → "Set up your app"** list:
   - **Privacy policy:** `https://YOUR-DOMAIN/privacy.html`
   - **App access:** all functionality available without special access
   - **Ads:** No ads
   - **Content rating:** fill in the questionnaire (a puzzle game with no violence, chat or purchases normally gets the lowest rating)
   - **Target audience:** pick the age groups honestly. If you include children under 13, Google's Families policy applies (this game has no ads, accounts or data collection, which helps).
   - **Data safety:** answer **No**: the app does **not collect or share** any user data. Progress stays on the device.
   - **Government apps / Financial features / Health / News:** No
4. **Store listing** (Grow users → Store presence → Main store listing):
   - **App icon** 512×512 PNG: `icons/icon-512.png`
   - **Feature graphic** 1024×500: `store/feature-graphic.jpg`
   - **Phone screenshots** (at least 2): `screenshots/screen-1.png`, `screenshots/screen-2.png`, or your own (see "Screenshots" below)
   - **Short description** (max 80 characters), for example: *Slide the arrows out, uncover the picture, then fix the jigsaw!*
   - **Full description** (max 4000 characters): describe the two steps, 1,000,000 levels in chapters of 50, the 3 difficulties, offline play, no ads and no data collection.
   - Category: **Puzzle**. Contact email: required.
5. **Closed testing:** **Test and release → Testing → Closed testing** → **Create track** (or use the default one).
   - **Testers:** create an email list with **at least 12 Gmail addresses** (friends and family with Android phones) → Save.
   - **Create release** → upload the **.aab** → Next → Save → **Start rollout**.
   - Copy the **opt-in link** from the Testers tab and send it to your testers. Each one must open it, tap **Become a tester**, then install the app from Google Play.
   - At least 12 testers must **stay opted in for 14 days in a row**. Ask them to open the game now and then.
6. After the 14 days, go to **Dashboard → Apply for production**, answer the questions about your test, and wait for Google's review (often a few days).
7. Once approved: **Production → Create new release** → upload the .aab (or promote the tested release) → **Start rollout**.

### Screenshots (how to capture your own)

The manifest lists two screenshots of exactly **1080×1920** pixels. Google Play also rejects phone screenshots longer than 2:1, and most modern phones take 20:9 screenshots that would need cropping. The easiest way to get the exact size:

1. Open your site (or Live Server) in **Chrome on your computer** and press **F12**.
2. Click the **phone/tablet icon** (Toggle device toolbar, Ctrl+Shift+M).
3. At the top choose **Dimensions: Responsive**, type **360 × 640**, and set **DPR** to **3** (if you don't see DPR, use the **⋮** menu there → *Add device pixel ratio*).
4. Get the game to the moment you want, then use the **⋮** menu in that toolbar → **Capture screenshot**. You get a 1080×1920 PNG.
5. Save it as `screenshots/screen-1.png` / `screen-2.png` (same names, so the manifest stays correct).

To redraw the feature graphic: run Live Server, open `http://127.0.0.1:5500/tools/feature-graphic.html` and click the download button.

To change the icon: edit `icons/icon.svg` (keep the artwork inside the middle 80% so Android's round/squircle mask doesn't cut it), then in the VS Code terminal run `node tools/make-icons.mjs`. This needs [Node.js](https://nodejs.org) and Chrome or Edge installed. Alternatively open the SVG in any editor (Inkscape, Figma, an online SVG-to-PNG converter) and export 192×192 and 512×512 PNGs with the file names above.

---

## 6. Shipping an update

The Play app simply loads your website, so **most updates don't need a new upload to Google Play**:

1. Make your changes and test them (step 1).
2. Open `sw.js` and raise the version, e.g. `const VERSION = 'v2';` → `const VERSION = 'v3';`. This tells phones there's something new. (You can also change `APP_VERSION` in `js/main.js`, which is the number shown in Settings.)
3. Redeploy (Netlify: drag the folder onto Deploys; GitHub: Commit + Sync Changes).
4. Players see **"Update available, tap to refresh"** the next time they open the game.

You only need a **new .aab** (made in PWABuilder with the **same signing key**, a **higher version code**, and the **same package ID**) if you change the app's **name, icon, colours, package settings** or anything else in the Android wrapper.

---

## Notes for developers

- **Levels:** there are 1,000,000, and none are stored: `getLevel(id)` in `js/levels.js` computes a level's shape, difficulty and seed from its number. Levels 1–30 use hand-picked seeds (Easy, Medium, Hard). From level 31 every block of 10 mixes the difficulties. The map shows them in chapters of 50. **Never change these formulas or seeds after release**, or players' boards change.
- **Boards are always solvable:** an arrow is only placed if its exit ray is clear of every arrow placed before it, so removing them in reverse order always works. Leftover cells are absorbed by growing arrows backwards from the tail, which never changes an exit ray, and only into cells not on the exit ray of a later arrow.
- **Progress** is stored in `localStorage` under the key `arrow-escape:v1`, with one character per level for stars ('0' to '3'), so even a million levels fit in about 1 MB.
- **Performance:** the board is one `<canvas>` sized with `devicePixelRatio` (capped at 3). Drawing only happens while something moves, resting arrows are batched by colour, and jigsaw pieces are pre-rendered bitmaps.
- To add a file to the app, also add it to the `ASSETS` list in `sw.js`, or it won't be available offline.
