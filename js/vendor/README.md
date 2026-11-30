# js/vendor — third-party scripts, self-hosted

Byte-for-byte copies of the builds from the npm tarballs below. Serving them
same-origin removes a third-party script origin (supply-chain and availability
risk), lets every page run `script-src 'self'`, and makes the test suite hermetic.

| File | Package | License |
|---|---|---|
| `pdf-lib-1.17.1.min.js` | `pdf-lib@1.17.1` → `dist/pdf-lib.min.js` | MIT (`LICENSE-pdf-lib.txt`) |
| `jszip-3.10.1.min.js` | `jszip@3.10.1` → `dist/jszip.min.js` | MIT or GPLv3, used under MIT (`LICENSE-jszip.txt`) |

`tools/check-data.mjs` pins the SHA-384 of each file, so an accidental edit
fails CI. To upgrade: `npm pack <pkg>@<version>`, copy the same path out of
the tarball, rename with the new version, update the consuming HTML page and
the hashes in `tools/check-data.mjs`.
