import fs from 'fs';
import https from 'https';

async function scrape() {
  console.log("Fetching https://tamaam.pk/...");
  const html = await new Promise((resolve, reject) => {
    https.get('https://tamaam.pk/', (res) => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => resolve(data));
    }).on('error', reject);
  });

  const products = [];
  
  // Split by type-product
  const blocks = html.split('type-product');
  
  // Skip the first block as it's before any product
  for (let i = 1; i < blocks.length; i++) {
    const block = blocks[i];
    
    // Extract Image
    const imgMatch = block.match(/<img[^>]+src="([^">]+)"/i);
    let image = '';
    if (imgMatch) {
      image = imgMatch[1];
      const lazyMatch = block.match(/data-lazy-src="([^">]+)"/i) || block.match(/data-src="([^">]+)"/i);
      if (lazyMatch) image = lazyMatch[1];
    }
    
    // Extract Title
    const titleMatch = block.match(/<h2[^>]*>([^<]+)<\/h2>/i) || block.match(/class="[^"]*title[^"]*"[^>]*>([^<]+)<\//i);
    let title = titleMatch ? titleMatch[1].trim() : '';
    
    // Decode html entities in title (e.g. &#038; -> &)
    title = title.replace(/&#038;/g, '&')
                 .replace(/&#8217;/g, "'")
                 .replace(/&#8220;/g, '"')
                 .replace(/&#8221;/g, '"');
    
    // Extract Price
    const priceMatches = [...block.matchAll(/<bdi>.*?([\d,]+)<\/bdi>/gi)];
    const priceStr = priceMatches.length > 0 ? priceMatches[priceMatches.length - 1][1] : '0';
    const price = parseInt(priceStr.replace(/,/g, ''), 10);
    
    // Categorize
    let category = "Best Seller";
    const lowerTitle = title.toLowerCase();
    if (lowerTitle.includes("psychology") || lowerTitle.includes("dopamine") || lowerTitle.includes("mind") || lowerTitle.includes("nice guy") || lowerTitle.includes("superior man")) {
      category = "Psychology";
    } else if (lowerTitle.includes("investing") || lowerTitle.includes("rich dad") || lowerTitle.includes("win") || lowerTitle.includes("executive") || lowerTitle.includes("habits") || lowerTitle.includes("zero to one")) {
      category = "Business & Wealth";
    } else if (lowerTitle.includes("fantasy") || lowerTitle.includes("garth nix") || lowerTitle.includes("potter")) {
      category = "Fantasy";
    } else if (lowerTitle.includes("islamic") || lowerTitle.includes("healing") || lowerTitle.includes("spiritual") || lowerTitle.includes("faith")) {
      category = "Islamic";
    } else if (lowerTitle.includes("meaning") || lowerTitle.includes("philosophy") || lowerTitle.includes("animal farm") || lowerTitle.includes("criminology")) {
      category = "Philosophy & Society";
    } else if (lowerTitle.includes("alchemist") || lowerTitle.includes("secret") || lowerTitle.includes("fiction") || lowerTitle.includes("ends with us")) {
      category = "Fiction";
    } else if (lowerTitle.includes("deal") || lowerTitle.includes("set") || lowerTitle.includes("collection")) {
      category = "Book Deals";
    }

    if (title && image && price) {
      products.push({ id: i, title, category, price, image });
    }
  }

  // Deduplicate by title
  const uniqueProducts = [];
  const seen = new Set();
  for (const p of products) {
    if (!seen.has(p.title)) {
      seen.add(p.title);
      uniqueProducts.push(p);
    }
  }

  fs.writeFileSync('src/data.json', JSON.stringify(uniqueProducts, null, 2));
  console.log(`Scraped ${uniqueProducts.length} unique products with real images!`);
}

scrape().catch(console.error);

