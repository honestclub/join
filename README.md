# join
Landing page for Honest Club

## Media slots

The homepage has slots for photos and an intro video that stay on their
fallbacks until the files exist. Drop a file at the path below and push.
No code changes needed.

### Photos of Andrew

Each slot is an `<img data-photo="…" data-photo-alt="…">` in `index.html`.
The landscape image shows until the `data-photo` file is on the server,
then `site.js` swaps the real photo in along with its `data-photo-alt` text.
Once a photo is live, update its `data-photo-alt` in `index.html` so it
describes what is actually in the shot.

| Where | File |
| --- | --- |
| Who I coach: Product designers | `images/web/andrew/who-designers.webp` |
| Who I coach: Creatives | `images/web/andrew/who-creatives.webp` |
| Who I coach: People in tech | `images/web/andrew/who-tech.webp` |
| Values: Honesty | `images/web/andrew/value-honesty.webp` |
| Values: Listening | `images/web/andrew/value-listening.webp` |
| Values: Inner work | `images/web/andrew/value-inner-work.webp` |
| Values: Champion | `images/web/andrew/value-champion.webp` |

Card photos crop to 4:3 (export at 800×600). Values photos crop to 3:2
(export at 1104×736). WebP, under about 150 KB each.

### Intro video (30 to 60 seconds)

The slot under the hero CTA is hidden until `media/andrew-intro.mp4` exists.
Add all three files together:

- `media/andrew-intro.mp4`: H.264 MP4, 16:9, ideally under 15 MB
- `media/andrew-intro-poster.webp`: the still shown before play, 1280×720
- `media/andrew-intro.en.vtt`: English captions (WebVTT)

It never autoplays.

## Instagram ad landing page

`/start/` (https://honestclub.co/start/) is the page the Instagram ads link
to. It is `noindex` and left out of `sitemap.xml` on purpose. The main
button goes to the cal.com discovery call, carrying any `utm_*` / `fbclid`
tags from the ad link (or `utm_source=instagram` if the ad has none), plus
`utm_content` naming which button was tapped. The "Stay in touch" email
form is Kit form `10191454`; its stock styles live in `start/kit-form.css`.

## Homepage chat

The pop up on the homepage slides in at the "My people" cards and hides at
the closing "Come say hey" card. It is scripted, not AI.

- The questions and answer buttons are in `index.html` (`data-chat-pop`).
- The reply to each answer is in the `REPLIES` list at the top of `chat.js`.
- Tapping "Pick a time with me" opens the cal.com discovery call with the
  visitor's answer filled in as the booking note. Nothing is stored before that.
- Tapping the X on the first message hides it for good in that browser
  (`honest-club-chat-hidden` in local storage). Clear that to see it again.
