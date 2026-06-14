const fs = require('fs');

async function scrape() {
  const res = await fetch('https://tamaam.pk/');
  const html = await res.text();
  
  const regex = /<img[^>]+src="([^">]+)"/g;
  let match;
  while ((match = regex.exec(html)) !== null) {
    if (match[1].toLowerCase().includes('logo') || match[1].toLowerCase().includes('tamaam')) {
      console.log(match[1]);
    }
  }
}

scrape();
