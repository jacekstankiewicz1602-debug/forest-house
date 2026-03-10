const https = require('https');

function fetchImages(query) {
  return new Promise((resolve, reject) => {
    https.get(`https://unsplash.com/napi/search/photos?query=${encodeURIComponent(query)}&per_page=10`, {
      headers: { 'User-Agent': 'Mozilla/5.0' }
    }, (res) => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => {
        try {
          const json = JSON.parse(data);
          const urls = json.results.map(r => r.urls.raw.split('?')[0] + '?q=80&w=2800&auto=format');
          resolve(urls);
        } catch(e) { resolve([]); }
      });
    }).on('error', reject);
  });
}

async function main() {
  const images = await fetchImages('forest cabin exterior wide shot architecture house');
  console.log(images.join('\n'));
}

main();
