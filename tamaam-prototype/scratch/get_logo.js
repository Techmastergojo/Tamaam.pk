import https from 'https';

https.get('https://tamaam.pk/', (res) => {
  let data = '';
  res.on('data', chunk => data += chunk);
  res.on('end', () => {
    const imgTags = data.match(/<img[^>]+>/gi) || [];
    console.log("All images:");
    imgTags.slice(0, 30).forEach(img => {
      const src = img.match(/src="([^"]+)"/i);
      if (src) console.log(src[1]);
    });
    
    // Also look for SVGs
    const svgTags = data.match(/<svg[^>]*>([\s\S]*?)<\/svg>/gi) || [];
    console.log("Found SVGs count:", svgTags.length);
  });
}).on('error', console.error);
