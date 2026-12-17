# Giseli Studio Commission Website

A simple portfolio website where Giseli Studio shows their artwork and visitors can send commission requests by email.

**Who it's for:** the artist has little experience with computers. Everything the artist does day to day (adding artwork, reading requests) must work without code, files, GitHub or a terminal. Only the developer touches the code.

> Studio name "Giseli Studio" is taken from the reference screenshots. Confirm it with the artist.

## Goals

- Give the artist a professional online home for their work.
- Make it easy for people to request a commission without needing social media DMs.
- Let the artist update their gallery on their own, without touching code.
- Keep running costs close to zero.

## Objectives

| Objective | How we'll know it's done |
|---|---|
| Show the artist's work in a clean gallery | Gallery page loads every artwork from `content/gallery.json` |
| Explain prices and the commission process | About page lists prices, steps and rules |
| Receive commission requests by email | A test request from the form arrives in the artist's inbox |
| Let the artist upload photos themselves | Artist adds a new piece through the admin page with no help |
| Work well on phones | Every page is easy to read and use on a 375px wide screen, and the form can be sent from a phone |
| Credit photographers whose photos were used | Every artwork based on someone else's photo shows a "Based on a photo by" credit |
| Host the site for free | Site is live on Netlify (free plan) |
| Use a custom domain (optional) | Site loads at the artist's own domain |

## Features

- **Design**: editorial style based on the artist's reference screenshots: Fraunces serif headings, Figtree body text, warm off-white, charcoal contact section and a tan holiday banner.
- **Home**: hero, three Commission Process cards (Process, Pricing, Memorials), the request form and a holiday banner.
- **Portfolio**: "Curated Portraits" grid of artworks with title, year and optional photo credit.
- **Pricing & process**: price list, steps and memorial portraits.
- **Commission request form**: first and last name, email, pet's name, message, pet photo, who took the photo, permission checkbox. Requests are emailed to the artist through Netlify Forms, with spam protection.
- **Thank-you page** shown after a request is sent.
- **Mobile friendly** layout (see below).

## Mobile perspective

Most visitors will find the artist through social media links on their phone, so the site is designed mobile first.

**Visitors on a phone should be able to:**
- Browse the gallery in one or two columns, with images that load lazily so pages stay fast on mobile data.
- Tap a large, easy-to-hit "Request a commission" link from any page.
- Fill in the request form comfortably: full-width fields, the email keyboard for the email field, and a date picker for the deadline.
- Attach a reference image straight from their camera roll.

**The artist on a phone should be able to:**
- Get each commission request as a normal email and reply from their phone.
- Upload new artwork from their phone through the admin page (step 2).

**How we handle it:**
- `<meta name="viewport">` on every page so phones don't zoom out.
- A responsive CSS grid for the gallery, plus a small-screen layout (under 600px) with a stacked header, bigger tap targets and a full-width submit button.
- Form inputs use 16px text so iPhones don't auto-zoom when a field is tapped.

**How to test:**
- In Chrome or Safari, open developer tools and switch on the device toolbar (iPhone and Android sizes).
- Open the Live Server or `npx serve` address on your own phone while it's on the same Wi-Fi, using your computer's local IP, for example `http://192.168.1.20:3000`.
- Before launch, send a real test request from a phone.

## Photo credits

Some drawings are based on a photo taken by someone else, for example a photographer's portrait or a client's reference photo. Those pieces must credit the photographer.

**Before drawing from a photo**, the artist should make sure one of these is true:
- The client or the artist took the photo.
- The photographer gave permission (keep the email or message as proof).
- The photo's license allows it, for example Creative Commons (CC BY needs a credit; check NC and ND terms) or a free-to-use site such as Unsplash or Pexels.

**On the website**, add credit fields to that artwork in `content/gallery.json`:

```json
{
  "title": "Portrait of Sam",
  "year": "2026",
  "image": "images/gallery/sam.jpg",
  "credit": "Jane Doe",
  "creditUrl": "https://janedoe.photo",
  "creditNote": "Used with permission"
}
```

The gallery then shows "Based on a photo by Jane Doe (Used with permission)" under the piece, with a link to the photographer. `creditUrl` and `creditNote` are optional; artworks without `credit` show no credit line.

**In the request form**, clients say who took their reference photo and tick a box confirming they took it or have permission. Both answers arrive in the artist's email with the request.

## Tech stack

- Plain HTML, CSS and a little JavaScript: no framework, no build step.
- **Hosting:** Netlify (free plan).
- **Form emails:** Netlify Forms.
- **Photo uploads:** [Pages CMS](https://pagescms.org). The artist is invited by email and edits through a simple web page, with no GitHub account needed. Photo credit appears there as plain "Photographer" and "Link" boxes, so the artist never edits `gallery.json` by hand.

## Project structure

```
artist-site/
├── index.html            Home: hero, commission process, request form, holiday banner
├── portfolio.html        Portfolio gallery
├── about.html            Pricing, process and memorials
├── how-it-works.html     Process steps, photo tips, good vs not so good example photos
├── request.html          Redirects to the form on the home page
├── thanks.html           Shown after the form is sent
├── images/hero.jpg       Home hero image (add it; a placeholder shows until then)
├── images/card-*.jpg     Images for the three process cards
├── css/style.css         All styles
├── js/gallery.js         Loads the gallery from JSON
├── js/site-text.js       Fills page text and home pictures from content/site.json
├── js/send-confirm.js    Pop-up shown before the request form is sent (off while its text is empty)
├── content/site.json     All page text and home pictures (edited in Pages CMS > Site text)
├── .pages.yml            Pages CMS setup: Gallery and Site text sections
├── content/gallery.json  List of artworks (title, year, image)
├── images/gallery/       Uploaded artwork images
└── images/site/          Home page pictures uploaded in Pages CMS
```

## Getting started

Requirements: [VS Code](https://code.visualstudio.com/) and, optionally, [Node.js](https://nodejs.org/).

1. Open the project:
   ```
   open -a "Visual Studio Code" ~/programming/artist-site
   ```
2. Preview it, either way:
   - VS Code **Live Server** extension: right-click `index.html` > **Open with Live Server**, or
   - Terminal: `npx serve .` then open the address it prints.

Opening the HTML file by double-clicking it will not load the gallery, because browsers block reading the JSON file that way.

## Editing text by hand (developer)

Page text lives in `content/site.json`. Each element in the HTML has a `data-text` key (for example `data-text="home.heroTitle"`) and keeps the same text as a fallback. When you change wording, update both, or just the JSON.

## Adding artwork by hand (developer)

1. Put the image in `images/gallery/`, for example `images/gallery/dragon.jpg`.
2. Add an entry to `content/gallery.json`:
   ```json
   { "title": "Dragon", "year": "2026", "image": "images/gallery/dragon.jpg" }
   ```

## Deployment

1. Push the project to GitHub.
2. In Netlify, choose **Add new site > Import from Git** and pick the repo. No build command is needed; the publish directory is the project root.
3. In **Site settings > Forms > Form notifications**, add an email notification to the artist's address.
4. Optional: under **Domain management**, add the custom domain and follow the DNS steps.

## Roadmap

- [x] Step 1: Starter site (gallery, about, request form)
- [x] Step 2: Admin page so the artist can upload photos (Pages CMS, `.pages.yml`; artist invited by email)
- [ ] Step 3: Real content: artist name, bio, prices, artwork
- [ ] Test every page and the form on a real phone
- [ ] Step 4: Deploy to Netlify, set up form emails, connect domain, write the artist's how-to guide (short, with screenshots, phone and computer)

## Contact

- Developer: Igor
- Artist: Giseli Studio, [email or social link]

## License

All artwork © Giseli Studio. All rights reserved. Artwork may not be reused without permission.

Reference photos belong to their photographers, who are credited next to each piece that is based on their work.
