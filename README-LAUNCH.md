# SYMETRIK Website Launch

Recommended host: Netlify free plan.

1. Run `node scripts/build-dist.cjs` from this folder.
2. Upload the generated `dist` folder to Netlify.
3. Add `www.symetrikcontracting.com` as the primary custom domain.
4. In Namecheap DNS, point `www` to the Netlify site name with a CNAME record.
5. Point the root domain to Netlify using the DNS record Netlify provides.
6. Turn on HTTPS in Netlify after DNS propagates.
7. Submit `https://www.symetrikcontracting.com/sitemap.xml` in Google Search Console.

The contact form uses Web3Forms and is already configured in `contact.html`.
