# More Theater Apps

A small launcher for opening streaming services and other websites from a theater-mode browser, including the browser in Tesla vehicles.

**Website:** [moretheaterapps.com](https://moretheaterapps.com)

## How it works

Choose a service logo, then select **Go to site** on the YouTube redirect page. You can also use the URL form to open a custom address. Availability depends on the browser, the service and your subscription. The launcher uses YouTube’s redirect behavior, which may change independently of this project.

## Run locally

You need Python 3. No third-party Python packages or PHP installation are required.

```sh
git clone https://github.com/BjornB2/moretheaterapps.com.git
cd moretheaterapps.com
python3 scripts/build.py
python3 -m http.server 8000 --directory _site
```

Open [localhost:8000](http://localhost:8000). Rebuild after changing source files.

## Project structure

| Path | Purpose |
| --- | --- |
| `public_html/index.php` | Main launcher template |
| `public_html/url.php` | Custom URL form and browser-side redirect |
| `public_html/donate.php` | Donation page |
| `public_html/includes/` | Shared page sections and service links |
| `public_html/images/` | Service logos and other images |
| `public_html/assets/` | Shared styles, viewport-based grid and URL form behavior |
| `public_html/404.html` | Missing-page fallback and legacy URL redirects |
| `scripts/build.py` | Static HTML build using Python’s standard library |
| `.github/workflows/pages.yml` | Build and deployment to GitHub Pages |
| `logo template pixelmator/` | Original image template |

The `.php` files are source templates. The build expands their shared includes into `index.html`, `url.html` and `donate.html`, copies images and creates `_site/`. Only this generated directory is deployed. GitHub Pages does not execute PHP.

To add or edit a service, update the appropriate file in `public_html/includes/` and place its image in `public_html/images/`.

## Layout and interaction

The launcher fits its tiles into the actual browser viewport, reserving space
for the header and footer. It picks the number of columns that gives the largest
usable logo area and recalculates when the available space changes. No model or
screen-resolution detection is used. Service names are accessible labels, not
visible captions. The custom URL form lives on a separate page.

Tiles give immediate press feedback without delaying navigation. Reduced-motion
preferences disable the scaling animation. Inline SVG frames crop excess canvas
space without changing the source logo files, and center the visible marks.
Separate size profiles balance square icons and wide wordmarks. Existing
black-backed logos blend into their tiles with CSS `mix-blend-mode: screen`.
Transparent PNGs or SVGs are preferable for new logos. Preserve the mark's
proportions and update its frame when replacing a file with different dimensions.

Official logo download sources, retained assets and destination check results
are recorded in [the service audit](docs/service-checks.json). These HTTP checks
do not establish playback compatibility in the Tesla browser.

The URL form accepts addresses with or without `https://`, trims surrounding
whitespace and only opens HTTP/HTTPS destinations through YouTube.

## Deployment and custom domain

Pushes to `main` build and deploy the site with GitHub Actions. The workflow can also be started manually. In repository **Settings → Pages**, select **GitHub Actions** as the source and set `moretheaterapps.com` as the custom domain.

Configure the web records at your DNS provider:

| Type | Name | Value |
| --- | --- | --- |
| A | `@` | `185.199.108.153` |
| A | `@` | `185.199.109.153` |
| A | `@` | `185.199.110.153` |
| A | `@` | `185.199.111.153` |
| CNAME | `www` | `bjornb2.github.io` |

Replace conflicting web-hosting records for these names, including old IPv6 records. Preserve mail and unrelated DNS records. Configure the domain in GitHub **before** switching DNS. Once the certificate is ready, enable **Enforce HTTPS**.

See [GitHub’s custom domain documentation](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site) for current DNS values and optional IPv6 records.

After switching DNS, check the launcher, custom URL form, donation page and images before cancelling the previous hosting. The custom `404.html` forwards old `index.php`, `url.php` and `donate.php` addresses to their HTML equivalents, preserving query parameters and fragments. These redirects require JavaScript and initially return HTTP 404. Python’s local server does not automatically use this fallback.

## Analytics

The site loads Umami from `https://umami.bjrno.com/script.js`. Its website ID is configured in `public_html/includes/head.php` and `public_html/donate.php`. Remove those script tags if you deploy a copy with your own analytics setup.

## Contributing

Issues and pull requests are welcome. Keep changes focused, run `python3 scripts/build.py` and check the affected pages locally. Do not edit `_site/` directly; it is generated and ignored by Git.

## License and credits

Created by Björn Heirman. The original source code is available under the [MIT License](LICENSE).

Third-party logos, brand names and other third-party assets remain the property of their respective owners and are excluded from the MIT license grant. This project is independent and is not affiliated with Tesla, YouTube or the listed services.
