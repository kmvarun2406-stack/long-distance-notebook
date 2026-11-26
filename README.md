# Long-distance notebook

A private chat for two people who can't be together, hidden inside an ordinary
study planner. Anyone who picks up your phone sees a timetable, homework and
attendance. Only the two of you know how to open the notebook behind it.

Made by someone in a long-distance relationship, for anyone else in one.

## What it does

- **Looks like a study planner.** Timetable, deadlines, attendance, focus timer.
  It all works, so it holds up if someone looks closely.
- **A hidden notebook for two.** Notes, pictures, reactions, replies and
  stickers. By default notes vanish a few minutes after they are read.
- **Us.** A question of the day, games (Two truths, Tic-tac-toe, Know me), card
  decks (Truth or Dare, Never have I ever, Deep talk, This or that) and your
  important dates with a countdown.
- **Made to feel like yours.** 20 colour themes plus your own, fonts, note styles and
  animated 3D backgrounds, including your own word, a photo, and a constellation
  that grows with every note of the day. All of it is set per phone.

## How private is it

- Everything is **encrypted on the phone** before it is sent (AES-GCM, with a key
  made from your passphrase by PBKDF2). The database only ever holds scrambled
  text. Without the passphrase nobody can read it, including whoever runs the
  database.
- There are **no accounts**: no email, no phone number, no sign-in.
- Your own photo, word and settings stay **on your phone**, encrypted with the
  notebook's key.
- The page ships with strict security headers (`site/_headers`) and database
  rules (`firestore.rules`) that only accept the exact shapes the app writes.

It can't protect you from someone who knows your passphrase, or from someone
watching your screen while it's open. Choose a passphrase nobody could guess,
and share it in person.

## Opening the notebook

1. **Hold the clock** for about a second. The search box becomes private.
2. Type your passphrase and press Enter. The first time, this creates the
   notebook. It needs at least 6 characters with a capital, a small letter, a
   number and a symbol.
3. Your partner does the same with the same passphrase, on their phone.

**Three quick taps on the clock** instead open a plain version of the chat,
without Us, nudges or the more personal stickers.

### Make the way in your own (recommended)

This code is public, so anyone can read that "hold the clock" opens it. Change
it for your copy: in `site/index.html`, find

```js
const SECRET_SPOT = "clock", SECRET_SPOT_NAME = "the clock";
```

and use the id of another element on the planner, for example
`"datum", "the date"` for the date line under the clock. Then run
`node make-headers.js` again (see below).

### "Her", "him" or "them"

Us and the games call the other person "them". Each phone can change this under
**Chat look, What to call them**: her, him, them, or a name.

## Set up your own copy

You need a free [Firebase](https://firebase.google.com) project, a free
[Netlify](https://www.netlify.com) account, and [Node.js](https://nodejs.org)
to run one small script. It takes about 15 minutes.

1. **Create the database.** In the Firebase console, create a project, then
   *Build, Firestore Database, Create database* (production mode, any region).
2. **Add a web app.** *Project settings, General, Your apps*, add a web app and
   copy its `firebaseConfig`.
3. **Paste the config.** In `site/index.html`, find `const firebaseConfig` and
   replace the `YOUR_...` placeholders with your values. These values are not
   secret: the rules below are what protect the database.
4. **Publish the rules.** In *Firestore Database, Rules*, replace everything with
   the contents of `firestore.rules` and click *Publish*.
5. **Rebuild the security headers.** Run:

   ```sh
   node make-headers.js
   ```

   Do this after **every** change to `site/index.html`. The headers pin the
   page's script by its fingerprint, so a stale `site/_headers` makes the site
   load blank.
6. **Put it online.** Open [app.netlify.com/drop](https://app.netlify.com/drop)
   and drag the `site` folder onto it. Use the link it gives you on both phones.
   On iPhone you can add it to the Home Screen from the Share menu.

Optional: in Firestore, turn on a TTL policy for the field `expireAt`. An
abandoned, never-used notebook then cleans itself up.

## Files

| File | What it is |
| --- | --- |
| `site/index.html` | The whole app: planner, notebook, Us and the 3D backgrounds, in one file with no dependencies to install |
| `site/_headers` | Security headers for Netlify, made by `make-headers.js` |
| `make-headers.js` | Rebuilds `site/_headers`; run it after every edit |
| `firestore.rules` | Database rules; paste them into Firebase |

## Licence

MIT. Use it, change it, share it. See `LICENSE`.
