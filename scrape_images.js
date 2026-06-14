const fs = require('fs');

async function scrape() {
  const res = await fetch('https://tamaam.pk/');
  const html = await res.text();
  
  // Extract images
  const regex = /<img[^>]+src="([^">]+)"/g;
  let match;
  const urls = new Set();
  while ((match = regex.exec(html)) !== null) {
    if (match[1].startsWith('http')) {
      urls.add(match[1]);
    }
  }
  
  console.log("Images found:");
  urls.forEach(u => console.log(u));
}

scrape();
