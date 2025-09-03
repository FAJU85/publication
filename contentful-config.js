const CONTENTFUL_SPACE_ID = 'your_space_id';
const CONTENTFUL_ACCESS_TOKEN = 'your_access_token';

async function getPublicationsFromContentful() {
  const url = `https://cdn.contentful.com/spaces/${CONTENTFUL_SPACE_ID}/entries?access_token=${CONTENTFUL_ACCESS_TOKEN}&content_type=publication`;
  
  try {
    const response = await fetch(url);
    const data = await response.json();
    
    return data.items.map(item => ({
      year: new Date(item.fields.publicationDate).getFullYear(),
      title: item.fields.title,
      details: item.fields.details
    }));
  } catch (error) {
    console.error('Error fetching from Contentful:', error);
    return null;
  }
}
