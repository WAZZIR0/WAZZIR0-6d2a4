Deploying to Netlify

Quick deploy (recommended):
1. Open this URL to start a Netlify site connected to this GitHub repo:
   https://app.netlify.com/start/deploy?repository=https://github.com/WAZZIR0/WAZZIR0
2. Sign in with GitHub and authorize Netlify to access the repository if prompted.
3. When Netlify asks for branch to deploy, choose "gh-pages" (this repo's gh-pages branch contains the site root).
4. Leave the build command empty and the publish directory as ".". Click "Deploy site".

After deploy completes, Netlify will assign a free subdomain like "clever-name-123.netlify.app". In Netlify Site settings → Domain management you can:
- Rename the site subdomain (Site settings → Site information → Site name).
- Add a custom domain later and set DNS records as instructed.

One-click button (paste into repository README to show a button):

[![Deploy to Netlify](https://www.netlify.com/img/deploy/button.svg)](https://app.netlify.com/start/deploy?repository=https://github.com/WAZZIR0/WAZZIR0)

Notes:
- Netlify will auto-enable HTTPS via Let's Encrypt for the assigned subdomain.
- If you add a custom domain later, Netlify provides DNS verification and a certificate automatically.
