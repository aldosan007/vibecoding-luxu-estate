const fs = require('fs');
const https = require('https');

async function checkUrl(url) {
  return new Promise((resolve) => {
    const req = https.get(url, { method: 'HEAD', timeout: 3000 }, (res) => {
      resolve({ url, status: res.statusCode });
    }).on('error', (e) => {
      resolve({ url, status: 500, error: e.message });
    }).on('timeout', () => {
      req.abort();
      resolve({ url, status: 408, error: 'timeout' });
    });
  });
}

async function main() {
  const data = JSON.parse(fs.readFileSync('C:/Users/aldor/.gemini/antigravity/brain/23ea4d6d-dfb4-4a82-9464-8db88e0f749a/.system_generated/steps/57/output.txt', 'utf8'));
  
  const regex = /<untrusted-data-[^>]+>\n([\s\S]*?)\n<\/untrusted-data-/m;
  const match = data.result.match(regex);
  const properties = JSON.parse(match[1]);
  
  const uniqueUrls = new Set();
  properties.forEach(p => p.images.forEach(img => uniqueUrls.add(img)));

  const urlList = Array.from(uniqueUrls);
  const brokenUrls = [];
  
  for (let i = 0; i < urlList.length; i += 10) {
    const chunk = urlList.slice(i, i + 10);
    const results = await Promise.all(chunk.map(checkUrl));
    results.forEach(r => {
      if (r.status >= 400) brokenUrls.push(r);
    });
  }
  
  fs.writeFileSync('broken.json', JSON.stringify(brokenUrls, null, 2));
  console.log('Done, wrote to broken.json');
}

main().catch(console.error);
