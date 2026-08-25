#!/usr/bin/env bash
# Pembetulan: WASAP.pakej ialah fungsi, dan fungsi tidak boleh dihantar
# dari Server Component ke Client Component dalam Next.js.
# Jalankan dari /var/www/newbiz selepas menghantar tiga fail betulan ke sini.
set -e
mv -f data--kandungan.js      data/kandungan.js
mv -f data--en.js             data/en.js
mv -f components--Seksyen.jsx components/Seksyen.jsx
echo "Fail digantikan. Membina..."
npm run build && pm2 restart newbiz
echo "Siap. Semak https://newbiz.my dan https://newbiz.my/en"
