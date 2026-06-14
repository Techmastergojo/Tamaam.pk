import http from 'http';
import https from 'https';
import fs from 'fs';
import path from 'path';

function download(url, dest) {
  return new Promise((resolve, reject) => {
    const file = fs.createWriteStream(dest);
    https.get(url, (response) => {
      response.pipe(file);
      file.on('finish', () => {
        file.close();
        console.log(`Downloaded ${url} to ${dest}`);
        resolve();
      });
    }).on('error', (err) => {
      fs.unlink(dest, () => {});
      reject(err);
    });
  });
}

async function run() {
  await download('https://tamaam.pk/wp-content/uploads/2025/09/Untitled-2-150x50.png', 'public/site_logo_1.png');
  await download('https://tamaam.pk/wp-content/uploads/2026/05/Untitled-1-1-1.webp', 'public/site_logo_2.webp');
}

run().catch(console.error);
