#!/usr/bin/env bash
# Letakkan semua fail ke lokasi sebenar. Jalankan dari /var/www/newbiz
# selepas menghantar semua fail 'app--*', 'components--*' dan 'data--*' ke sini.
set -e
mkdir -p app/en/privacy app/en/terms app/privasi app/terma components data

mv -f data--kandungan.js            data/kandungan.js
mv -f data--en.js                   data/en.js
mv -f components--Nav.jsx           components/Nav.jsx
mv -f components--Kaki.jsx          components/Kaki.jsx
mv -f components--Seksyen.jsx       components/Seksyen.jsx
mv -f app--page.js                  app/page.js
mv -f app--sitemap.js               app/sitemap.js
mv -f app--globals.css              app/globals.css
mv -f app--privasi--page.js         app/privasi/page.js
mv -f app--terma--page.js           app/terma/page.js
mv -f app--en--page.js              app/en/page.js
mv -f app--en--privacy--page.js     app/en/privacy/page.js
mv -f app--en--terms--page.js       app/en/terms/page.js

echo "Fail disusun. Membina..."
npm run build && pm2 restart newbiz
echo "Siap. Semak https://newbiz.my dan https://newbiz.my/en"
