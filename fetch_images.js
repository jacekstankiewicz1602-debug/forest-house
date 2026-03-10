const https = require('https');

function fetchImages(query) {
  return new Promise((resolve, reject) => {
    https.get(`https://unsplash.com/s/photos/${query}`, (res) => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => {
        const regex = /images\.unsplash\.com\/photo-([a-zA-Z0-9\-]+)\?[\w=&]+/g;
        const matches = [...data.matchAll(regex)];
        const ids = [...new Set(matches.map(m => `photo-${m[1]}`))];
        resolve(ids.slice(0, 10));
      });
    }).on('error', reject);
  });
}

async function main() {
  const cabins = await fetchImages('luxury-forest-cabin');
  const forests = await fetchImages('deep-dark-forest');
  const interiors = await fetchImages('luxury-cabin-interior');
  console.log("Cabins:", cabins);
  console.log("Forests:", forests);
  console.log("Interiors:", interiors);
}

main();
