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
  art.js         picture registry + rendering (50 pictures, all drawn in code)
  art-kit.js     shared drawing helpers, scene frames, cartoon faces
  art-animals.js / art-things.js / art-people.js / art-scenes.js   the pictures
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

## 2. Publish the game at https://deepthi0809.github.io/

The game is published for free with **GitHub Pages**, at the address **https://deepthi0809.github.io/**.

**Why the repository must be renamed:** Android checks one file, **`https://deepthi0809.github.io/.well-known/assetlinks.json`**, to confirm that the Play Store app and the website belong together. It only ever looks at the **root** of the domain. A repository called `arrow-puzzle` is published in a sub-folder (`https://deepthi0809.github.io/arrow-puzzle/`), where Android never looks, and the Play app then shows a **browser address bar** at the top. A repository named exactly **`deepthi0809.github.io`** is published at the root instead.

### One-time setup (in your web browser)

1. Open **https://github.com/deepthi0809/arrow-puzzle** and sign in.
2. Click **Settings** (the gear tab at the top of the repository).
3. In **General**, find **Repository name**, change `arrow-puzzle` to **`deepthi0809.github.io`** (exactly, all lower case) and click **Rename**.
   - The repository must be **Public** (free accounts can only publish public repositories). To check: **Settings → General**, scroll to the bottom ("Danger Zone"), where it says "This repository is currently public".
4. In the left menu click **Pages**. Under **Build and deployment** choose:
   - **Source:** *Deploy from a branch*
   - **Branch:** **main**, folder **/ (root)** → **Save**
5. Wait 1 to 2 minutes, then refresh the Pages settings page. It shows *"Your site is live at https://deepthi0809.github.io/"*. You can follow progress in the repository's **Actions** tab ("pages build and deployment").

### Tell VS Code about the new name

GitHub forwards the old address for a while, but update it so pushes always work. In VS Code open a terminal (**Terminal → New Terminal**) and run:

```
git remote set-url origin https://github.com/deepthi0809/deepthi0809.github.io.git
git remote -v
```

Both lines printed by the second command should now end in `deepthi0809.github.io.git`.

### Check that it worked

Open these addresses in a browser (a private/incognito window avoids old cached pages):

| Address | What you should see |
|---|---|
| https://deepthi0809.github.io/ | the game's level map |
| https://deepthi0809.github.io/.well-known/assetlinks.json | a few lines of JSON text (with placeholders until step 4). **Not** a "404 / There isn't a GitHub Pages site here" page |
| https://deepthi0809.github.io/privacy.html | the privacy policy |

If the assetlinks address gives a 404 while the game loads: check the file `.nojekyll` is still in the repository (it lets GitHub Pages publish folders whose names start with a dot), then wait a minute and try again.

### Publishing changes later

In VS Code: **Source Control** panel (Ctrl+Shift+G) → type a message → **Commit** → **Sync Changes**. GitHub Pages republishes automatically within a minute or two.

### Check the published game on your phone

- Open https://deepthi0809.github.io/ in **Chrome on your Android phone** and play a level.
- Close the tab, turn on **airplane mode**, and open the address again: the game should still load. That's offline mode working.
- Chrome's **⋮** menu should offer **Add to Home screen / Install app**.

*(Alternative host: Netlify also serves sites at the root of their own domain. If you ever move, the same rules apply: the game and `/.well-known/assetlinks.json` must be at the root.)*

---

## 3. Package the Android app with PWABuilder

1. Go to <https://www.pwabuilder.com>, paste **https://deepthi0809.github.io/** and click **Start**. Fix anything it marks red (nothing should be red).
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

1. PWABuilder's zip contains an `assetlinks.json` with your `package_name` and a `sha256_cert_fingerprints` value, which looks like `AB:CD:12:...` (32 pairs).
2. Let the helper script copy them into `.well-known/assetlinks.json`. It checks the format for you. In the VS Code terminal, from the project folder:

   ```
   py python/tools/set_assetlinks.py --zip "C:\Users\YOU\Downloads\THE-PWABUILDER-FILE.zip"
   ```

   (Tip: type the start of the command, then drag the zip file from File Explorer into the terminal to paste its path.) If you run it with no options (`py python/tools/set_assetlinks.py`), it asks you to paste the package ID and fingerprint instead.

   You can also edit `.well-known/assetlinks.json` by hand: replace the two `REPLACE_WITH_...` placeholders.
3. **After your first upload to Google Play (step 5)**, Google re-signs the app with its own key ("Play App Signing"). In the Play Console open **Test and release → Setup → App signing** (sometimes shown as **App integrity**), copy the **SHA-256 certificate fingerprint** of the **App signing key**, and add it as a **second** fingerprint:

   ```
   py python/tools/set_assetlinks.py --add-fingerprint PASTE:THE:PLAY:CONSOLE:FINGERPRINT
   ```

   The finished file looks like this:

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

4. Publish the site again (Commit + Sync Changes, see step 2).
5. Check it: open `https://deepthi0809.github.io/.well-known/assetlinks.json` in a browser. You should see your JSON, not a "404" page. Optionally confirm with Google's checker: <https://developers.google.com/digital-asset-links/tools/generator>.

If the Play-installed app still shows an address bar: re-check the package name and both fingerprints, then clear the app's data (or uninstall and reinstall it).

---

## 5. Publish on Google Play

1. Create a developer account at <https://play.google.com/console> (one-time US$25 fee + identity verification).
2. **Create app** → name `Arrow Escape: Picture Puzzle`, language, **Game**, **Free** → accept the declarations.
3. Work through the **Dashboard → "Set up your app"** list:
   - **Privacy policy:** `https://deepthi0809.github.io/privacy.html`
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
3. Publish: in VS Code **Commit** and **Sync Changes** (see step 2).
4. Players see **"Update available, tap to refresh"** the next time they open the game.

You only need a **new .aab** (made in PWABuilder with the **same signing key**, a **higher version code**, and the **same package ID**) if you change the app's **name, icon, colours, package settings** or anything else in the Android wrapper.

---

## Notes for developers

- **Levels:** there are 1,000,000, and none are stored: `getLevel(id)` in `js/levels.js` computes a level's shape, difficulty and seed from its number. Levels 1–30 use hand-picked seeds (Easy, Medium, Hard). From level 31 every block of 10 mixes the difficulties. The map shows them in chapters of 50.
- **Pictures:** `PICTURES` in `js/levels.js` lists all 50. Each chapter of 50 levels shows every picture exactly once: chapter 1 in the listed order, later chapters in a shuffled order (never starting with the picture the previous chapter ended on). From chapter 2 on, each picture also gets a "look": a new background, possibly mirrored, and for pictures marked `tint: true` a colour shift. To add a picture, draw it in one of the `js/art-*.js` files, add it to that file's list, add its id to `PICTURES`, add any new file to `ASSETS` in `sw.js`, and check the silhouette is solid enough for arrows.
- **Never change these formulas, seeds or the `PICTURES` list (order included) after the production release**, or players' boards change.
- **Boards are always solvable:** an arrow is only placed if its exit ray is clear of every arrow placed before it, so removing them in reverse order always works. Leftover cells are absorbed by growing arrows backwards from the tail, which never changes an exit ray, and only into cells not on the exit ray of a later arrow.
- **Progress** is stored in `localStorage` under the key `arrow-escape:v1`, with one character per level for stars ('0' to '3'), so even a million levels fit in about 1 MB.
- **Performance:** the board is one `<canvas>` sized with `devicePixelRatio` (capped at 3). Drawing only happens while something moves, resting arrows are batched by colour, and jigsaw pieces are pre-rendered bitmaps.
- To add a file to the app, also add it to the `ASSETS` list in `sw.js`, or it won't be available offline.
