#!/usr/bin/env bash
# ============================================================================
#  Memasang portal klien ke dalam laman Next.js sedia ada.
#
#  Jalankan dari folder projek anda selepas menghantar semua fail
#  'portal--*' ke direktori yang sama.
#
#  CloudPanel:  cd ~/htdocs/newbiz.my && bash pasang-portal.sh
# ============================================================================
set -e

if [ ! -f package.json ]; then
  echo "BERHENTI: package.json tiada. Jalankan ini dari folder projek."; exit 1
fi

if [ ! -f .env.local ]; then
  echo "BERHENTI: .env.local tiada. Portal perlukan kunci Supabase."; exit 1
fi

if ! grep -q "NEXT_PUBLIC_SUPABASE_URL" .env.local; then
  echo "BERHENTI: NEXT_PUBLIC_SUPABASE_URL tiada dalam .env.local"; exit 1
fi

for f in portal--page.js portal--Gerbang.jsx portal--Portal.jsx \
         portal--Login.jsx portal--styles.js portal--api.js portal--supabase.js; do
  [ -f "$f" ] || { echo "BERHENTI: $f tiada. Hantar kesemua 7 fail dahulu."; exit 1; }
done

mkdir -p app/portal
mv -f portal--page.js      app/portal/page.js
mv -f portal--Gerbang.jsx  app/portal/Gerbang.jsx
mv -f portal--Portal.jsx   app/portal/Portal.jsx
mv -f portal--Login.jsx    app/portal/Login.jsx
mv -f portal--styles.js    app/portal/styles.js
mv -f portal--api.js       app/portal/api.js
mv -f portal--supabase.js  app/portal/supabase.js

echo "Fail disusun. Membina..."
npm run build

echo "Memulakan semula..."
pm2 restart newbiz || PORT=3003 pm2 start npm --name newbiz -- start
pm2 save

echo
echo "Siap. Buka https://newbiz.my/portal"
echo
echo "JANGAN LUPA commit ke GitHub supaya ia tidak hilang lagi:"
echo "  git add . && git commit -m 'Portal klien' && git push"
