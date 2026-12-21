VYRO BRAND ASSETS

Files:
- public/vyro-logo.png : full logo for your website header
- public/favicon.png   : square icon for browser tabs and Google search results

INSTALL:
1. In your GitHub repository, open the public folder.
   If there is no public folder, create one.
2. Upload both image files into public/.
3. In the root index.html, inside <head>, add:

<link rel="icon" type="image/png" href="/favicon.png" />
<link rel="apple-touch-icon" href="/favicon.png" />

4. Commit the changes and wait for Cloudflare to deploy.

WEBSITE HEADER:
The logo image is now available at /vyro-logo.png.
Your existing website header must be updated to display it, for example:

<img src="/vyro-logo.png" alt="VYRO" />

Adding image files alone cannot automatically change an existing React/Vite header.
The header component needs that one-line image change in its existing code.

GOOGLE:
Google may take time to refresh its favicon after crawling the site. A square
favicon is recommended, but Google decides whether and when to show it.
