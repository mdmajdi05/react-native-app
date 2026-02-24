// HADITH API SERVICE
// Currently using local JSON data
// Future API integrations planned:
// - Sunnah.com API: https://sunnah.com/api/
// - Custom Backend API: YOUR_BACKEND_URL/hadith
// - Islamic Database API: https://api.islamicdata.com/

import hadithData from '../data/hadith.json';

// TODO: Replace with API call when backend is ready
export const getHadithCategories = async () => {
  try {
    // Currently returning local data
    // Future: Replace with API call
    // const response = await axios.get('YOUR_BACKEND_URL/hadith/categories');
    // return response.data;
    
    return hadithData.categories;
  } catch (error) {
    console.error('Error fetching Hadith categories:', error.message);
    throw error;
  }
};

// Get hadith by category
export const getHadithByCategory = async (categoryId) => {
  try {
    // Currently returning local data
    // Future API integration:
    // const response = await axios.get(`YOUR_BACKEND_URL/hadith/category/${categoryId}`);
    
    const category = hadithData.categories.find(cat => cat.id === categoryId);
    return category ? category.hadithList : [];
  } catch (error) {
    console.error(`Error fetching Hadith for category ${categoryId}:`, error.message);
    throw error;
  }
};

// Search hadith by text or narrator
export const searchHadith = (searchTerm) => {
  try {
    // Future: Replace with backend search
    // const response = await axios.get(`YOUR_BACKEND_URL/hadith/search?q=${searchTerm}`);
    
    if (!searchTerm) return [];
    
    const results = [];
    hadithData.categories.forEach(category => {
      const filtered = category.hadithList.filter(hadith =>
        hadith.text.toLowerCase().includes(searchTerm.toLowerCase()) ||
        hadith.narrator.toLowerCase().includes(searchTerm.toLowerCase())
      );
      results.push(...filtered);
    });
    
    return results;
  } catch (error) {
    console.error('Error searching hadith:', error.message);
    throw error;
  }
};

// Get random hadith
export const getRandomHadith = () => {
  try {
    const categories = hadithData.categories;
    const randomCategory = categories[Math.floor(Math.random() * categories.length)];
    const hadithList = randomCategory.hadithList;
    const randomHadith = hadithList[Math.floor(Math.random() * hadithList.length)];
    
    return {
      ...randomHadith,
      category: randomCategory.name
    };
  } catch (error) {
    console.error('Error getting random hadith:', error.message);
    throw error;
  }
};

// TODO: Premium Hadith API integration
// export const getPremiumHadith = async () => {
//   const response = await axios.get('YOUR_PREMIUM_HADITH_API_URL');
//   return response.data;
// };

// TODO: Backend API integration
// Add filter by grade (Sahih, Hasan, Weak)
// export const getHadithByGrade = async (grade) => {
//   const response = await axios.get(`YOUR_BACKEND_URL/hadith/grade/${grade}`);
//   return response.data;
// };

// TODO: Add authentication for bookmarking hadith
// export const bookmarkHadith = async (hadithId, userId) => {
//   const response = await axios.post('YOUR_BACKEND_URL/hadith/bookmark', {
//     hadithId,
//     userId
//   });
//   return response.data;
// };
