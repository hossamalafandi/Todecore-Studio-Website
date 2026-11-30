# TODECORE — Asset checklist

## Media strategy

The site does **not** host or bundle photography. All images are referenced from the
studio's existing Imgur account, and the Experience walkthrough opens from Google Drive.
`src/data/media.ts` is the single source of truth.

The remote image elements use `referrerPolicy="no-referrer"` because Imgur returns 403
for requests carrying a localhost referrer. Keep this if you change hosting.

## Current remote assets

| Site use | Hosted URL | Source / credit |
|---|---|---|
| Hero slide 1, project Marine | `https://i.imgur.com/5Nd26EJ.jpeg` | Marine Research Center — academic project, Al-Wataniya Private University |
| Hero slide 2, studio detail | `https://i.imgur.com/4TmXfzM.jpeg`, `https://i.imgur.com/jHF9GCZ.jpeg` | Al-Rashed — Riyadh, 2024; collaboration with DAK |
| Hero slide 3, Experience poster | `https://i.imgur.com/c4oItQ5.jpg`, `https://i.imgur.com/6Du1ZL1.jpg` | AB Residence — Hama, 2026; independent interior commission |
| Project 01 | `https://i.imgur.com/Sl4bfoI.jpeg` | Al-Rashed — Riyadh, 2024 |
| Project 02 | `https://i.imgur.com/0rvjoub.jpeg` | Marine Research Center — Latakia, 2024 |
| Project 03 | `https://i.imgur.com/HMfS7mA.jpg` | AB Residence — Hama, 2026 |
| Capabilities / architecture | `https://i.imgur.com/Lw0l4UR.jpeg` | Al-Rashed — Riyadh |
| Capabilities / interiors | `https://i.imgur.com/2tTqhfy.jpg` | AB Residence — Hama |
| Approach scene | `https://i.imgur.com/u1XPsAL.jpeg` | Al-Rashed — Riyadh |
| Contact scene | `https://i.imgur.com/qI1GMsI.jpeg` | Al-Rashed — Riyadh |
| Experience walkthrough | `https://drive.google.com/file/d/1_m-2_Xuu1UrUN4DAnKOVl0pYQTAwpUfZ/view` | TODECORE Experience, Unreal Engine, 2025 |

The Al-Rashed references are renders from the portfolio archive. The construction photos
were not used because they contain visible Arabic timestamp watermarks.

## Needed from the studio before launch

1. **Real contact details.** The site uses `hello@todecore.com` as a placeholder. Supply
   the real studio email, phone/WhatsApp, social links, and preferred contact hours.
2. **Confirm the domain.** `todecore.com` is used in the canonical URL, Open Graph URL,
   JSON-LD and sitemap. Replace it with the production domain.
3. **Vimeo / final Experience video.** The Drive walkthrough currently works as a link.
   Supply a Vimeo/YouTube embed URL if you want the video embedded inline, and a poster
   frame if you want a true app still.
4. **Publicly hostable technical drawings.** The Marine Research Center presentation board
   and the Experience app stills are on Google Sites and cannot be hotlinked. Upload the
   approved versions to Imgur/Drive if they should appear.
5. **Final project credits.** Confirm the public wording for the DAK collaboration, the
   AB client confidentiality, and the Al-Wataniya Private University credit.
6. **Built-work photography.** Current images are renders. Completed-project photography
   would strengthen the built-work claim.
7. **Studio facts only if verifiable.** Founding year, team size, languages, awards,
   publications, and client list. These are intentionally absent.
8. **Logo.** The current mark is typographic with a small "core" square. Supply an SVG
   wordmark/monogram if one exists.
9. **Legal.** Privacy policy, cookie/analytics position, and terms if a form or analytics
   is added.
10. **Project detail depth.** Case-study pages exist at `/work/<slug>` using the current
    project descriptions and archive imagery. Supply additional approved texts, drawing
    lists and image sets to deepen them.

## Replacing media

1. Upload the approved image to Imgur (or another host).
2. Use the direct image URL and add an entry in `src/data/media.ts` with the true pixel
   dimensions and alt text.
3. Reference the entry in `src/data/site.ts` or the relevant component.
4. Check the image crop at desktop and mobile; the image frames use `object-fit: cover`.
5. Run `npm run build` and verify no 403s in the browser console.
