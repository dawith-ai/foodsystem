const https = require('https');
const fs = require('fs');

const urls = [
  { key: 'program', path: '/Admin/Program?cd=60' },
  { key: 'productsCust', path: '/Admin/ProductsCust?cd=91' },
  { key: 'materialOrderMDS', path: '/Admin/MaterialOrderMDS?cd=212' },
  { key: 'materialOrderAuto', path: '/Admin/MaterialOrderAuto?cd=213' },
  { key: 'holidayDispatch', path: '/Admin/HolidayDispatch?cd=275' },
  { key: 'menus', path: '/Admin/Menus?cd=312' },
  { key: 'carte', path: '/Admin/Carte?cd=314' },
  { key: 'productCert', path: '/Admin/ProductCert?cd=380' },
  { key: 'printManagement', path: '/Admin/PrintManagement?cd=321' },
  { key: 'custOrderList', path: '/Admin/CustOrderList?cd=323' },
  { key: 'custStatement', path: '/Admin/CustStatement?cd=324' },
  { key: 'taxPrintHistory', path: '/Admin/TaxPrintHistory?cd=340' },
  { key: 'payment', path: '/Admin/Payment?cd=341' }
];

const fetchUrl = (urlInfo) => {
  return new Promise((resolve, reject) => {
    https.get(`https://fufoo.mfsystem.co.kr${urlInfo.path}`, { rejectUnauthorized: false }, (res) => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => resolve({ key: urlInfo.key, html: data }));
    }).on('error', err => reject(err));
  });
};

async function run() {
  const results = {};
  for (const u of urls) {
    try {
      console.log(`Fetching ${u.key}...`);
      const res = await fetchUrl(u);
      
      // Extract columns array from kendoGrid configuration
      // We'll look for: columns: [ { field: "...", title: "..." }, ... ]
      const colRegex = /columns\s*:\s*\[([\s\S]*?)\]/g;
      let match;
      let cols = [];
      while ((match = colRegex.exec(res.html)) !== null) {
        const colStr = match[1];
        // simple regex to find title: "..."
        const titleRegex = /title\s*:\s*["']([^"']+)["']/g;
        let tMatch;
        while ((tMatch = titleRegex.exec(colStr)) !== null) {
          if (tMatch[1] && !tMatch[1].includes('<')) {
            cols.push(tMatch[1]);
          }
        }
        if (cols.length > 0) break; // found the main grid
      }
      
      results[u.key] = cols;
    } catch (e) {
      console.error(e);
    }
  }
  
  fs.writeFileSync('extracted_menus.json', JSON.stringify(results, null, 2));
  console.log('Done!');
}

run();
