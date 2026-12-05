# Winterrest

The player site for *The Winter We Borrowed*. It uses plain HTML, CSS, and JavaScript. The GitHub Pages publishing source is the root of `main`.

## Update premade sheets

Replace the relevant PDF in the `characters` folder and commit it to `main`. The download links use these filenames.

| Character | Filename |
| --- | --- |
| Jeremiah | `jeremiah.pdf` |
| Kai | `kai.pdf` |
| Milo | `milo.pdf` |
| Aldric | `aldric.pdf` |

Only upload material intended for public viewing. The site tells players to send custom sheets privately. To enable a private submission link, paste an existing file-request URL into `privateFileRequestUrl` in `characters.js`. The file-request provider receives the sheets.

## Preview locally

Run `python3 -m http.server 8000` from the repository root and open `http://localhost:8000`.
