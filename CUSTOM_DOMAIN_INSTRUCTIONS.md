Custom domain setup for Wildlife site

1) Replace the contents of the CNAME file with your domain (e.g. example.com or www.example.com) and commit.

2) DNS records:
  - For an apex domain (example.com) add these A records:
      185.199.108.153
      185.199.109.153
      185.199.110.153
      185.199.111.153
  - For a subdomain (www.example.com) add a single CNAME record:
      Name: www
      Type: CNAME
      Value: WAZZIR0.github.io

3) After DNS changes, go to repository Settings → Pages and confirm the custom domain and enable HTTPS (GitHub will request a certificate automatically).

Notes:
- DNS propagation may take up to 48 hours, typically a few minutes to hours.
- If using a registrar or provider that requires an ALIAS/ANAME for the apex, consult their docs and point to WAZZIR0.github.io or to the A records above.
- When ready, provide the exact domain and I can update the CNAME and add HTTPS verification steps.
