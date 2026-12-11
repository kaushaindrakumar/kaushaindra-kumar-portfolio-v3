# Public release

## Destination

- GitHub repository: `kaushaindrakumar/kaushaindra-kumar-portfolio-v3`
- Vercel: a personal Hobby project for this static portfolio
- Preferred production domain: `kaushaindra-kumar.vercel.app`
- Build: `npm ci` followed by `npm run build`
- Publish directory: `out`

## Release sequence

1. Publish only confirmed academic entries. Keep the resume offline pending corrected links. Keep the Data Science and Machine Learning credential hidden until its verification link works and the issuer is confirmed.
2. With publication approval, create the public GitHub repository at the destination above and push the local `main` branch. Use the checked-in project configuration to publish the static Next.js export through Vercel's Other preset.
3. Confirm the assigned production hostname in Vercel. Set `NEXT_PUBLIC_SITE_URL` in the Production environment to that exact HTTPS origin, then run a production build and deploy. The domain is shared by the canonical URLs, sitemap, Open Graph URLs and social image URLs. Leave the contact endpoint unset unless the owner has configured and tested it.
4. On the public origin, verify the homepage and recruiter page at desktop and mobile widths, open all four case studies, and check NexusQueue source, release and CI links. Verify the resume route returns 404 while the asset is offline. Ask the chatbot about NexusQueue and academic credentials. Verify canonical URLs, Open Graph metadata, `sitemap.xml`, `robots.txt` and the custom 404.

The DataScout.AI case study is descriptive. Deployment and source control use only the repository named above.
