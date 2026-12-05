ADVENTUREAWAITS WEBSITE
=======================
0559780907 / 0534825693 | adventureawaits2006@gmail.com

HOW IT WORKS
  The public pages load items from /api/products (Vercel Function + Vercel Blob storage).
  admin.html is password protected. When the admin saves, the change is published
  automatically (live within a few seconds). No files to download or upload.

FILES
  index.html, shop.html, about.html, contact.html, 404.html   public pages
  admin.html            admin page (password login)
  css/style.css, js/*.js
  api/products.js       PUBLIC: returns the saved items
  api/admin.js          PRIVATE: login check, save items, upload photos
  package.json          installs @vercel/blob
  data/products.js      sample items, used only until the admin saves for the first time
  robots.txt, sitemap.xml

ONE-TIME VERCEL SETUP
  1. Upload ALL files (including the api folder and package.json) to GitHub.
  2. Vercel -> your project -> Storage -> Create Database -> Blob. Choose PUBLIC
     access, connect it to the project (adds BLOB_READ_WRITE_TOKEN automatically).
  3. Vercel -> Settings -> Environment Variables -> add
        ADMIN_PASSWORD = (a long password only the admin knows)
     for Production (and Preview if you use it).
  4. Redeploy (Deployments -> ... -> Redeploy), or push any small change to GitHub.
  5. Open https://YOUR-SITE/admin.html, log in, add items.

NOTES
  - Changing ADMIN_PASSWORD needs a redeploy to take effect.
  - Deleting an item does not delete its photo file from Blob storage (harmless).
  - Offline / double-clicking index.html shows the sample items from data/products.js.
