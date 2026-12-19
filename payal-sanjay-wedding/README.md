# Payal & Sanjay — Wedding Invitation Website

A responsive React + Vite digital wedding invitation with an envelope-opening intro, couple photo, event schedule, countdown, map links, WhatsApp RSVP, and optional background music.

## Requirements
- Node.js 20.19+ or 22.12+ (recommended)
- A computer with internet access for installing packages
- A free Vercel account for hosting

## 1. Run locally
1. Install Node.js from https://nodejs.org/
2. Extract this project ZIP.
3. Open the `payal-sanjay-wedding` folder in VS Code.
4. Open VS Code Terminal (Terminal → New Terminal).
5. Run:

   ```bash
   npm install
   npm run dev
   ```

6. Open the local address shown in the terminal, usually `http://localhost:5173`.

To test the production build:

```bash
npm run build
npm run preview
```

## 2. Add background music
A music player is included, but no copyrighted or unlicensed music file is bundled.

1. Choose an instrumental track you own or are licensed to use.
2. Rename the file exactly to `wedding-instrumental.mp3`.
3. Put it in `public/music/`.
4. Restart the dev server if it was running.

Browsers generally block autoplay. Guests must tap **Play music**. This is expected browser behaviour.

## 3. RSVP behaviour
The RSVP form opens WhatsApp with a pre-filled response addressed to Praful Kumar (`6376289909`). It does not store responses in a website database. The guest taps Send in WhatsApp.

To change the WhatsApp recipient, edit this line in `src/App.jsx`:

```js
const phone = RSVP_NUMBERS[2].phone;
```

For a proper central RSVP database or admin dashboard, connect Firebase or Supabase later.

## 4. Deploy to Vercel (free tier)
1. Create a GitHub account at https://github.com/ if you do not already have one.
2. Create a new repository, for example `payal-sanjay-wedding`.
3. Upload the contents of this project folder to the repository (not the ZIP file itself).
4. Create/sign in to Vercel at https://vercel.com/ using GitHub.
5. Choose **Add New → Project** and import your repository.
6. Vercel should detect Vite automatically:
   - Framework preset: Vite
   - Build command: `npm run build`
   - Output directory: `dist`
7. Click **Deploy**.
8. Vercel will provide a public `*.vercel.app` URL. Share that link through WhatsApp.
9. Whenever you push changes to the connected GitHub repository, Vercel automatically redeploys.

You do not need to keep your computer switched on after deployment.

## 5. Update details
- Main content, family names, dates, phone numbers and event details: `src/App.jsx`
- Colours, layout and typography: `src/styles.css`
- Couple and invitation images: `public/images/`
- Music file: `public/music/wedding-instrumental.mp3`

## Important details currently represented
- Haldi: Tuesday, 20 April 2027, 6:00 PM onwards.
- Golden Glow Night (Mehendi & Sangeet): Wednesday, 21 April 2027, 8:00 PM onwards, followed by dinner.
- Jaimala: Thursday, 22 April 2027, 9:30 PM.
- Phere: 1:00 AM, shown as early Friday, 23 April 2027 because it is after midnight.
- RSVP: WhatsApp to Praful Kumar at 6376289909.
- Locations are linked to Google Maps searches using the supplied venue descriptions. Verify the exact map pin before sharing widely.

## Before sharing publicly
- Verify spelling of all names and family titles.
- Confirm both venue map pins.
- Add a licensed MP3 file if you want music.
- Test the page on an Android phone and iPhone.
- Test every phone link and RSVP WhatsApp flow.
- Note that the contact numbers are displayed publicly on the invitation.
