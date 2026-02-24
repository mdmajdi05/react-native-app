import moment from 'moment-hijri';
import axios from 'axios';

// HIJRI CALENDAR SERVICE
// Using moment-hijri for local Hijri date calculations
// Future Premium APIs to integrate:
// - Aladhan API: https://aladhanapi.com/ (Hijri dates + Prayer times)
// - Custom Backend API: YOUR_BACKEND_URL/prayers

// Get current Hijri date
export const getCurrentHijriDate = () => {
  const hijriDate = moment().iHijri();
  return {
    date: hijriDate.iDate(),
    month: hijriDate.iMonth() + 1, // moment-hijri returns 0-indexed month
    year: hijriDate.iYear(),
    dayOfWeek: hijriDate.format('dddd'),
    formattedDate: hijriDate.format('D MMMM YYYY'), // e.g., "1 Muharram 1446"
    gregorianDate: moment().format('D MMMM YYYY'),
  };
};

// Get Hijri month name
export const getHijriMonthName = (monthNumber) => {
  const hijriMonths = [
    'Muharram',
    'Safar',
    "Rabi' al-awwal",
    "Rabi' al-thani",
    'Jumada al-awwal',
    'Jumada al-thani',
    'Rajab',
    'Sha\'ban',
    'Ramadan',
    'Shawwal',
    "Dhu al-Qi'dah",
    'Dhu al-Hijjah',
  ];
  return hijriMonths[monthNumber - 1];
};

// Get full Hijri calendar for a month
export const getHijriMonthCalendar = (month, year) => {
  const calendar = [];
  
  // Create moment date for the first day of the month
  let date = moment(`${year}-${month}-1`, 'iYYYY-iMM-iDD');
  
  // Get the first day of week (0 = Sunday, 6 = Saturday)
  const firstDayOfWeek = date.day();
  
  // Add empty spaces for days before the 1st
  for (let i = 0; i < firstDayOfWeek; i++) {
    calendar.push(null);
  }
  
  // Add all days of the month
  const daysInMonth = date.iDaysInMonth();
  for (let i = 1; i <= daysInMonth; i++) {
    calendar.push({
      day: i,
      date: moment(`${year}-${month}-${i}`, 'iYYYY-iMM-iDD'),
      gregorianDate: moment(`${year}-${month}-${i}`, 'iYYYY-iMM-iDD').format('D MMMM YYYY'),
    });
  }
  
  return calendar;
};

// Get tomorrow's Hijri date
export const getTomorrowHijriDate = () => {
  const hijriDate = moment().add(1, 'day').iHijri();
  return {
    date: hijriDate.iDate(),
    month: hijriDate.iMonth() + 1,
    year: hijriDate.iYear(),
    formattedDate: hijriDate.format('D MMMM YYYY'),
  };
};

// TODO: Fetch prayer times from Aladhan API
export const getPrayerTimes = async (latitude, longitude, method = 'Standard') => {
  try {
    // This requires user's location coordinates
    // Document: https://aladhanapi.com/
    const response = await axios.get(
      `https://api.alaadhan.com/v1/timings/${Math.floor(Date.now() / 1000)}`,
      {
        params: {
          method: method,
          latitude: latitude,
          longitude: longitude,
        },
      }
    );
    
    return {
      timings: response.data.data.timings,
      hijri: response.data.data.hijri,
      gregorian: response.data.data.gregorian,
    };
  } catch (error) {
    console.error('Error fetching prayer times:', error.message);
    // TODO: Add fallback to backend API
    throw error;
  }
};

// TODO: Future backend integration
// export const getIslamicEvents = async () => {
//   const response = await axios.get('YOUR_BACKEND_URL/islamic-events');
//   return response.data;
// };

// TODO: Premium API integration
// export const getPremiumHijriData = async () => {
//   // Connect to premium Hijri calendar API
//   const response = await axios.get('YOUR_PREMIUM_HIJRI_API_URL');
//   return response.data;
// };

// Determine important Islamic dates
export const getImportantIslamicDates = (hijriMonth) => {
  const importantDates = {
    1: [
      { day: 1, event: "Islamic New Year (Hijri New Year)", name: "Muharram 1" },
      { day: 9, event: "Day of Arafah", name: "Hijjah 9" },
      { day: 10, event: "Ashura (Day of Imam Hussain)", name: "Muharram 10" }
    ],
    7: [
      { day: 27, event: "Laylat al-Qadr Night", name: "Rajab 27" }
    ],
    8: [
      { day: 15, event: "Night of Shab al-Baraat", name: "Sha'ban 15" }
    ],
    9: [
      { day: 1, event: "First day of Ramadan", name: "Ramadan 1" },
      { day: 27, event: "Laylat al-Qadr Night", name: "Ramadan 27" }
    ],
    10: [
      { day: 1, event: "Eid al-Fitr", name: "Shawwal 1" }
    ],
    12: [
      { day: 8, event: "Day of Tarwiyah", name: "Dhul-Hijjah 8" },
      { day: 9, event: "Day of Arafah", name: "Dhul-Hijjah 9" },
      { day: 10, event: "Eid al-Adha", name: "Dhul-Hijjah 10" }
    ]
  };
  
  return importantDates[hijriMonth] || [];
};
