import axios from 'axios';

// QURAN API BASE URLs
// Free API: https://alquran.cloud/api/v1/
// Future Premium APIs to integrate:
// - Quran.com API: https://quran.api-docs.io/
// - Quranicaudio.com API: https://quranicaudio.com/
// - Custom Backend API: YOUR_BACKEND_URL/quran

const BASE_URL = 'https://api.alquran.cloud/v1';

// Get all Surahs with Ayahs count
export const getAllSurahs = async () => {
  try {
    const response = await axios.get(`${BASE_URL}/surah`);
    return response.data.data;
  } catch (error) {
    console.error('Error fetching Surahs:', error.message);
    throw error;
  }
};

// Get specific Surah with English translation
export const getSurahWithTranslation = async (surahNumber) => {
  try {
    const response = await axios.get(`${BASE_URL}/surah/${surahNumber}/en.asad`);
    return response.data.data;
  } catch (error) {
    console.error(`Error fetching Surah ${surahNumber}:`, error.message);
    throw error;
  }
};

// Get specific Surah with Arabic text
export const getSurahArabic = async (surahNumber) => {
  try {
    const response = await axios.get(`${BASE_URL}/surah/${surahNumber}`);
    return response.data.data;
  } catch (error) {
    console.error(`Error fetching Arabic Surah ${surahNumber}:`, error.message);
    throw error;
  }
};

// Get audio recitation - Al-Afasy (Arabic)
export const getSurahAudio = async (surahNumber) => {
  try {
    // Using Al-Afasy recitation (Arabic)
    const response = await axios.get(`${BASE_URL}/surah/${surahNumber}/ar.alafasy`);
    return response.data.data;
  } catch (error) {
    console.error(`Error fetching audio for Surah ${surahNumber}:`, error.message);
    // TODO: Add fallback to custom backend API for more recitations
    throw error;
  }
};

// Get Ayah by number
export const getAyahByNumber = async (surahNumber, ayahNumber) => {
  try {
    const response = await axios.get(
      `${BASE_URL}/surah/${surahNumber}/${ayahNumber}`
    );
    return response.data.data;
  } catch (error) {
    console.error(
      `Error fetching Ayah ${surahNumber}:${ayahNumber}:`,
      error.message
    );
    throw error;
  }
};

// Get Juz (Part) data
export const getJuzData = async (juzNumber) => {
  try {
    const response = await axios.get(`${BASE_URL}/juz/${juzNumber}`);
    return response.data.data;
  } catch (error) {
    console.error(`Error fetching Juz ${juzNumber}:`, error.message);
    throw error;
  }
};

// Get full Quran with translation
export const getFullQuranWithTranslation = async () => {
  try {
    const response = await axios.get(`${BASE_URL}/quran/en.asad`);
    return response.data.data;
  } catch (error) {
    console.error('Error fetching full Quran:', error.message);
    throw error;
  }
};

// Search/Filter Surahs by name or number
export const searchSurahs = (surahs, searchTerm) => {
  if (!searchTerm) return surahs;

  return surahs.filter(
    (surah) =>
      surah.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      surah.number.toString().includes(searchTerm)
  );
};

// TODO: Future premium API integration
// export const getPremiumRecitations = async () => {
//   // Connect to premium API like Quranic.audio
//   const response = await axios.get('YOUR_PREMIUM_API_URL');
//   return response.data;
// };

// TODO: Future backend integration
// export const getCustomQuranData = async (endpoint) => {
//   const response = await axios.get(`YOUR_BACKEND_URL/quran/${endpoint}`);
//   return response.data;
// };
