import https from 'https';

https.get('https://tamaam.pk/', (res) => {
  let data = '';
  res.on('data', chunk => data += chunk);
  res.on('end', () => {
    // Let's print headings
    const headings = data.match(/<h[1-6][^>]*>([\s\S]*?)<\/h[1-6]>/gi) || [];
    console.log("=== HEADINGS ===");
    headings.forEach(h => {
      // Clean tags inside heading
      const text = h.replace(/<[^>]+>/g, '').trim();
      if (text) console.log(text);
    });

    console.log("\n=== SECTION CLASS NAMES OR IDS ===");
    const sections = data.match(/<section[^>]*>/gi) || [];
    sections.forEach(s => console.log(s));
    
    // Check main navigation links too
    console.log("\n=== NAVIGATION LINKS ===");
    const links = data.match(/<a[^>]+href="([^"]+)"[^>]*>([\s\S]*?)<\/a>/gi) || [];
    const uniqueLinks = new Set();
    links.forEach(l => {
      const href = l.match(/href="([^"]+)"/i);
      const text = l.replace(/<[^>]+>/g, '').trim();
      if (href && text) {
        uniqueLinks.add(`${text} -> ${href[1]}`);
      }
    });
    Array.from(uniqueLinks).slice(0, 30).forEach(x => console.log(x));
  });
}).on('error', console.error);
