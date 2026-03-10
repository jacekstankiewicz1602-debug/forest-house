const https = require('https');

function fetchImages(query) {
  return new Promise((resolve, reject) => {
    https.get(`https://unsplash.com/napi/search/photos?query=${encodeURIComponent(query)}&per_page=15`, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7)'
      }
    }, (res) => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => {
        try {
          const json = JSON.parse(data);
          if (json && json.results) {
            const urls = json.results.map(r => r.urls.raw.split('?')[0] + '?q=80&w=2000&auto=format');
            resolve(urls.slice(0, 10));
          } else {
            resolve([]);
          }
        } catch(e) { resolve([]); }
      });
    }).on('error', reject);
  });
}

async function main() {
  const cabins = await fetchImages('luxury modern forest cabin exterior architecture');
  const forests = await fetchImages('deep dark pine forest mist sunlight');
  const interiors = await fetchImages('luxury modern cabin bedroom interior window forest view');
  
  console.log("=== CABINS ===");
  console.log(cabins.join('\n'));
  console.log("=== FORESTS ===");
  console.log(forests.join('\n'));
  console.log("=== INTERIORS ===");
  console.log(interiors.join('\n'));
}

main();
