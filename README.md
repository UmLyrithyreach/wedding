# Wedding E-Invitation

## What's in the folder

| File | What it is |
|---|---|
| `index.html` | The page structure. You rarely need to touch it |
| `style.css` | The design: colours, fonts, layout |
| `app.js` | **All the wedding details are in the `CONFIG` block at the top of this file. Edit them here.** |
| `images/` | Photos, the intro video, the painted flowers (`flowers-*.webp`), the Telegram preview picture, and your gift QR |
| `rsvp-google-script.gs` | Optional RSVP backend (Google Sheet) |

## 1. Change the details

Open `app.js` and edit the text between the quotes in `CONFIG`. The names, parents, date and place are already filled in from the printed card.
Still to add: the exact map pin, a phone number, and the bank account name and number. Empty ones stay hidden.

- **Map:** in Google Maps, find the bride's house, tap **Share**, then **Copy link**, and paste it into `mapUrl`.
  For the live map inside the page, go to **Share**, then **Embed a map**, and copy only the link inside `src="..."` into `mapEmbedUrl`.
  Put the same place in `directionsUrl` so the **Directions** button works.
  The live map only appears on the real site. The preview shows a drawn map instead.
- **Countdown:** change `countdownTo` and keep the `+07:00` at the end.

## Intro video

After guests tap **Open invitation**, `images/intro.mp4` plays for `introSeconds` (3.8 s) with the names rising in, then the invitation opens. Guests can tap to skip it. Set `introSeconds: 0` to turn the intro off.

## 2. Add the gift QR

Save the QR picture as `images/gift-qr.png`. That's all you need to do. Until the file is there, the page shows a dashed placeholder box.

## 3. Optional: add music

Put an mp3 next to `index.html` (for example `music.mp3`) and set `music: "music.mp3"`. The music starts when the guest taps **Open invitation**, and a round ♪ button lets them turn it off.

## 4. Put it online (free)

**Cloudflare Pages** (or Netlify, which works the same way):

1. Sign up at pages.cloudflare.com.
2. Go to **Workers & Pages**, then **Create**, then **Pages**, then **Upload assets**.
3. Name the project (for example `tola-rantheara`). This becomes your link: `tola-rantheara.pages.dev`.
4. Drag the whole `wedding` folder in, then click **Deploy**.
5. To change something later, edit the files and upload them again in the same project.

After it's online, open `index.html` and replace `YOUR-SITE-LINK` in the `og:image` line with your real address. Then upload again. This makes Telegram show the photo preview when you send the link.

## 5. Personal guest links

Add `?to=` and the guest's name to the end of the link:

```
https://tola-rantheara.pages.dev/?to=លោក ដារា និងគ្រួសារ
https://tola-rantheara.pages.dev/?to=Uncle Dara and Family
```

The cover then says "សូមគោរពអញ្ជើញ" with that guest's name. A link without `?to=` shows "ភ្ញៀវកិត្តិយស · Honored Guest".
Send the guest list and the links can be generated for everyone at once.

## 6. Optional: RSVP

Follow the steps at the top of `rsvp-google-script.gs`, then paste the URL into `rsvpUrl` in `app.js`.
If `rsvpUrl` is left empty, the RSVP section stays hidden.
