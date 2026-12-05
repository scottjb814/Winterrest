# Winterrest

The player site for *The Winter We Borrowed*. It uses plain HTML, CSS, and JavaScript. The GitHub Pages publishing source is the root of `main`.

## Add premade sheets

Upload the finished PDFs to the `characters` folder and commit them to `main`. Use these names so the download buttons appear automatically.

| Character | Filename |
| --- | --- |
| Jeremiah Applegate | `jeremiah.pdf` |
| Kai Yamanaka | `kai.pdf` |
| Milo | `milo.pdf` |
| Aldric | `aldric.pdf` |

Only upload material intended for public viewing. The site tells players to send custom sheets privately. To enable a private submission link, paste an existing file-request URL into `privateFileRequestUrl` in `characters.js`. The file-request provider receives the sheets.

## Preview locally

Run `python3 -m http.server 8000` from the repository root and open `http://localhost:8000`.
