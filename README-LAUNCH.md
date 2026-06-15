# SYMETRIK Website Launch

Recommended host: Vercel connected to the GitHub repository.

1. Upload or push these files to the GitHub repository.
2. In Vercel, import the GitHub repository as a new project.
3. Use Framework Preset: Other.
4. Leave Build Command, Install Command, and Output Directory blank unless Vercel asks for one.
5. Add `www.symetrikcontracting.com` and `symetrikcontracting.com` under Project Settings > Domains.
6. Add only the DNS records Vercel provides in Namecheap.
7. Do not remove the Outlook email records in Namecheap.
8. Submit `https://www.symetrikcontracting.com/sitemap.xml` in Google Search Console.

The contact form uses Web3Forms and is already configured in `contact.html`.
Clean URLs are enabled through `vercel.json`, so deployed pages should show `/commercial`, `/owners-rep`, `/residential`, and `/contact` rather than `.html` URLs.
