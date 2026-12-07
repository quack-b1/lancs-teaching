# DNS configuration

Create a DNS record for the custom domain:

- **Type:** `CNAME`
- **Name:** `lancs`
- **Target:** `quack-b1.github.io`
- **Proxy:** Off, if using Cloudflare

Then open the repository **Settings → Pages**, enter `lancs.aliabdou.de` as the custom domain, and enable HTTPS after DNS validation completes.
