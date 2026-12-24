# On my way to you ♡

A small, responsive countdown postcard. Plain HTML, CSS, and JavaScript; no build step or API keys.

The countdown shows **total hours**, minutes, and seconds until Friday, January 22, 2027 at 6:30 PM Pacific (January 23 at 02:30 UTC).

- Friday, January 22: fly Wilmington → Charlotte (AA 6095) from 12:05 PM to about 1:20 PM Eastern.
- Friday, January 22: fly Charlotte → San Francisco (AA 3287) from about 2:00 PM Eastern to 4:56 PM Pacific.
- Friday, January 22: reunion at 6:30 PM Pacific, after landing.

The Charlotte layover times are estimates; replace them with the exact times from the booking when known.

The smiley rides a plane along each illustrated route in proportion to elapsed flight time. These are scheduled positions, not GPS tracking. City markers use approximate geographic coordinates.

Use the buttons at the bottom to preview stops or either flight's midpoint. Choose **Live** to return to the current time. Preview resets on refresh. The countdown stops at zero at the reunion.

Click the middle of the map to fold away the middle states; click the accordion to unfold. Click the bag or smiley to bounce it. Keyboard controls and reduced-motion preferences are supported.

## Run locally

```sh
python3 -m http.server 8000
```

Open http://localhost:8000. Run schedule checks with `node --test trip.test.cjs`.

## GitHub Pages

Upload these files to a GitHub repository. In **Settings → Pages**, select **Deploy from a branch**, select your branch and **/ (root)**, then save. All asset paths are relative so project Pages URLs work. No build configuration is needed.

## Personalize

- Edit schedule timestamps in `trip.js`; explicit timezone offsets prevent visitor timezone differences. Update the visible dates in `index.html` too.
- Edit map labels, captions, and the inline SVG illustration in `index.html`.
- Colors and responsive styles live in `style.css`.

The plastic bag illustration is an original SVG. State geometry is derived from [PublicaMundi's US states GeoJSON](https://github.com/PublicaMundi/MappingAPI/blob/master/data/geojson/us-states.json). Google Fonts supplies DM Sans and Playfair Display; system fonts are used if unavailable. The supplied meme inspired the design; its image is not embedded.
