const PMC_API_KEY = 'YOUR_PMC_API_KEY'; // Get from https://www.ncbi.nlm.nih.gov/account/settings/

async function fetchPublications() {
  try {
    // First try LitSense API
    const litsenseUrl = 'https://www.ncbi.nlm.nih.gov/research/litsense-api/api/author/?query=40789442 Alfadda Assim A';
    const litsenseResponse = await fetch(litsenseUrl);
    const litsenseData = await litsenseResponse.json();

    // Then fetch RSS feed for most recent publications
    const rssUrl = 'https://pubmed.ncbi.nlm.nih.gov/rss/search/1TUbR4JfRTvVr--yLc3e-fLaaje88-62ncSHto0_6DuWDDdkGJ/?limit=20&utm_campaign=pubmed-2&fc=20250903061203';
    const rssResponse = await fetch(rssUrl);
    const rssText = await rssResponse.text();
    const parser = new DOMParser();
    const rssDoc = parser.parseFromString(rssText, 'text/xml');
    
    // Combine and format publications
    const publications = [];
    
    // Parse RSS items
    const items = rssDoc.querySelectorAll('item');
    items.forEach(item => {
      const title = item.querySelector('title')?.textContent;
      const pubDate = new Date(item.querySelector('pubDate')?.textContent);
      const description = item.querySelector('description')?.textContent;
      
      publications.push({
        year: pubDate.getFullYear(),
        title: title,
        details: description
      });
    });

    // Add LitSense data
    if (litsenseData.publications) {
      litsenseData.publications.forEach(pub => {
        if (!publications.some(p => p.title === pub.title)) {
          publications.push({
            year: new Date(pub.date).getFullYear(),
            title: pub.title,
            details: `${pub.authors.join(', ')}. ${pub.journal}. ${pub.date}`
          });
        }
      });
    }

    // Sort by year descending
    return publications.sort((a, b) => b.year - a.year);

  } catch (error) {
    console.error('Error fetching publications:', error);
    return null;
  }
}
