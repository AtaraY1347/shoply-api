const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());

// ============================================================
//  רשימת מוצרים - 155 מוצרים אמיתיים עם מחירים קבועים
//  המחירים מבוססים על מחירי שוק ממוצעים בישראל (2024-2025)
// ============================================================
const products = [
  // ביצים ודגנים
  { id: "1",  title: "ביצים L 12 יחידות",   category: "ביצים ודגנים", quantity: "12 יח'",  prices: { shufersal: 23.90, ramiLevy: 21.50, victory: 24.90, yohananof: 25.50, carrefour: 22.90, tivTaam: 26.90 } },
  { id: "2",  title: "ביצים XL 12 יחידות",  category: "ביצים ודגנים", quantity: "12 יח'",  prices: { shufersal: 27.90, ramiLevy: 25.50, victory: 28.90, yohananof: 29.90, carrefour: 26.90, tivTaam: 30.90 } },
  { id: "3",  title: "קמח חיטה מלא",        category: "ביצים ודגנים", quantity: "1 ק\"ג",  prices: { shufersal: 8.90,  ramiLevy: 7.50,  victory: 9.50,  yohananof: 9.90,  carrefour: 8.50,  tivTaam: 10.50 } },
  { id: "4",  title: "קמח לבן",             category: "ביצים ודגנים", quantity: "1 ק\"ג",  prices: { shufersal: 6.90,  ramiLevy: 5.90,  victory: 7.50,  yohananof: 7.90,  carrefour: 6.50,  tivTaam: 8.50 } },
  { id: "5",  title: "קוואקר שיבולת שועל",  category: "ביצים ודגנים", quantity: "500 גרם", prices: { shufersal: 14.90, ramiLevy: 12.90, victory: 15.50, yohananof: 16.90, carrefour: 13.90, tivTaam: 17.90 } },
  { id: "6",  title: "קורנפלקס",            category: "ביצים ודגנים", quantity: "750 גרם", prices: { shufersal: 22.90, ramiLevy: 19.90, victory: 23.90, yohananof: 24.90, carrefour: 21.90, tivTaam: 26.90 } },
  { id: "7",  title: "גרנולה",              category: "ביצים ודגנים", quantity: "500 גרם", prices: { shufersal: 28.90, ramiLevy: 25.90, victory: 29.90, yohananof: 32.90, carrefour: 27.90, tivTaam: 34.90 } },
  { id: "8",  title: "פתיתי שוקולד",        category: "ביצים ודגנים", quantity: "375 גרם", prices: { shufersal: 18.90, ramiLevy: 16.90, victory: 19.90, yohananof: 21.90, carrefour: 17.90, tivTaam: 22.90 } },

  // פחמימות
  { id: "9",  title: "אורז בסמטי",          category: "פחמימות", quantity: "1 ק\"ג",  prices: { shufersal: 19.90, ramiLevy: 17.90, victory: 20.90, yohananof: 22.90, carrefour: 18.90, tivTaam: 23.90 } },
  { id: "10", title: "אורז לבן",            category: "פחמימות", quantity: "1 ק\"ג",  prices: { shufersal: 12.90, ramiLevy: 10.90, victory: 13.90, yohananof: 14.50, carrefour: 11.90, tivTaam: 15.50 } },
  { id: "11", title: "אורז מלא",            category: "פחמימות", quantity: "1 ק\"ג",  prices: { shufersal: 16.90, ramiLevy: 14.90, victory: 17.50, yohananof: 18.90, carrefour: 15.90, tivTaam: 19.90 } },
  { id: "12", title: "פסטה ספגטי",          category: "פחמימות", quantity: "500 גרם", prices: { shufersal: 8.90,  ramiLevy: 7.50,  victory: 9.50,  yohananof: 9.90,  carrefour: 8.50,  tivTaam: 10.90 } },
  { id: "13", title: "פסטה פנה",            category: "פחמימות", quantity: "500 גרם", prices: { shufersal: 8.90,  ramiLevy: 7.50,  victory: 9.50,  yohananof: 9.90,  carrefour: 8.50,  tivTaam: 10.90 } },
  { id: "14", title: "פסטה פוסילי",         category: "פחמימות", quantity: "500 גרם", prices: { shufersal: 8.90,  ramiLevy: 7.50,  victory: 9.50,  yohananof: 9.90,  carrefour: 8.50,  tivTaam: 10.90 } },
  { id: "15", title: "קוסקוס",              category: "פחמימות", quantity: "500 גרם", prices: { shufersal: 11.90, ramiLevy: 9.90,  victory: 12.50, yohananof: 13.90, carrefour: 10.90, tivTaam: 14.50 } },
  { id: "16", title: "בורגול",              category: "פחמימות", quantity: "500 גרם", prices: { shufersal: 9.90,  ramiLevy: 8.50,  victory: 10.50, yohananof: 11.50, carrefour: 9.50,  tivTaam: 12.50 } },
  { id: "17", title: "קינואה",              category: "פחמימות", quantity: "500 גרם", prices: { shufersal: 26.90, ramiLevy: 23.90, victory: 28.50, yohananof: 29.90, carrefour: 25.90, tivTaam: 32.90 } },
  { id: "18", title: "עדשים אדומות",        category: "פחמימות", quantity: "500 גרם", prices: { shufersal: 12.90, ramiLevy: 10.90, victory: 13.50, yohananof: 14.50, carrefour: 11.90, tivTaam: 15.90 } },
  { id: "19", title: "חומוס יבש",           category: "פחמימות", quantity: "500 גרם", prices: { shufersal: 9.90,  ramiLevy: 8.50,  victory: 10.90, yohananof: 11.50, carrefour: 9.50,  tivTaam: 12.50 } },
  { id: "20", title: "שעועית לבנה",         category: "פחמימות", quantity: "500 גרם", prices: { shufersal: 11.90, ramiLevy: 9.90,  victory: 12.50, yohananof: 13.50, carrefour: 10.90, tivTaam: 14.90 } },
  { id: "21", title: "לחם אחיד פרוס",       category: "פחמימות", quantity: "750 גרם", prices: { shufersal: 7.90,  ramiLevy: 6.90,  victory: 8.50,  yohananof: 8.90,  carrefour: 7.50,  tivTaam: 9.90 } },
  { id: "22", title: "לחם מלא פרוס",        category: "פחמימות", quantity: "750 גרם", prices: { shufersal: 9.90,  ramiLevy: 8.90,  victory: 10.50, yohananof: 10.90, carrefour: 9.50,  tivTaam: 11.90 } },
  { id: "23", title: "פיתות",               category: "פחמימות", quantity: "6 יח'",   prices: { shufersal: 6.90,  ramiLevy: 5.90,  victory: 7.50,  yohananof: 7.90,  carrefour: 6.50,  tivTaam: 8.50 } },
  { id: "24", title: "לחמניות המבורגר",     category: "פחמימות", quantity: "6 יח'",   prices: { shufersal: 12.90, ramiLevy: 10.90, victory: 13.50, yohananof: 14.50, carrefour: 11.90, tivTaam: 15.90 } },

  // ירקות
  { id: "25", title: "תפוח אדמה",   category: "ירקות", quantity: "1 ק\"ג",   prices: { shufersal: 4.90, ramiLevy: 3.90, victory: 5.50, yohananof: 5.90, carrefour: 4.50, tivTaam: 6.50 } },
  { id: "26", title: "בטטה",        category: "ירקות", quantity: "1 ק\"ג",   prices: { shufersal: 7.90, ramiLevy: 6.90, victory: 8.50, yohananof: 9.50, carrefour: 7.50, tivTaam: 10.50 } },
  { id: "27", title: "בצל לבן",     category: "ירקות", quantity: "1 ק\"ג",   prices: { shufersal: 4.50, ramiLevy: 3.90, victory: 4.90, yohananof: 5.50, carrefour: 4.20, tivTaam: 5.90 } },
  { id: "28", title: "בצל סגול",    category: "ירקות", quantity: "1 ק\"ג",   prices: { shufersal: 6.90, ramiLevy: 5.90, victory: 7.50, yohananof: 8.50, carrefour: 6.50, tivTaam: 9.50 } },
  { id: "29", title: "שום",         category: "ירקות", quantity: "100 גרם",  prices: { shufersal: 3.90, ramiLevy: 3.50, victory: 4.50, yohananof: 4.90, carrefour: 3.90, tivTaam: 5.50 } },
  { id: "30", title: "עגבנייה",     category: "ירקות", quantity: "1 ק\"ג",   prices: { shufersal: 7.90, ramiLevy: 6.50, victory: 8.50, yohananof: 8.90, carrefour: 7.50, tivTaam: 9.90 } },
  { id: "31", title: "עגבניות שרי", category: "ירקות", quantity: "500 גרם",  prices: { shufersal: 9.90, ramiLevy: 8.90, victory: 10.90, yohananof: 11.50, carrefour: 9.50, tivTaam: 12.90 } },
  { id: "32", title: "מלפפון",      category: "ירקות", quantity: "1 ק\"ג",   prices: { shufersal: 5.90, ramiLevy: 4.90, victory: 6.50, yohananof: 6.90, carrefour: 5.50, tivTaam: 7.90 } },
  { id: "33", title: "פלפל אדום",   category: "ירקות", quantity: "1 ק\"ג",   prices: { shufersal: 12.90, ramiLevy: 10.90, victory: 13.90, yohananof: 14.90, carrefour: 11.90, tivTaam: 16.90 } },
  { id: "34", title: "פלפל ירוק",   category: "ירקות", quantity: "1 ק\"ג",   prices: { shufersal: 9.90, ramiLevy: 8.50, victory: 10.90, yohananof: 11.90, carrefour: 9.50, tivTaam: 12.90 } },
  { id: "35", title: "פלפל צהוב",   category: "ירקות", quantity: "1 ק\"ג",   prices: { shufersal: 12.90, ramiLevy: 10.90, victory: 13.90, yohananof: 14.90, carrefour: 11.90, tivTaam: 16.90 } },
  { id: "36", title: "גזר",         category: "ירקות", quantity: "1 ק\"ג",   prices: { shufersal: 4.90, ramiLevy: 3.90, victory: 5.50, yohananof: 5.90, carrefour: 4.50, tivTaam: 6.50 } },
  { id: "37", title: "חסה ערבית",   category: "ירקות", quantity: "יחידה",    prices: { shufersal: 4.90, ramiLevy: 3.90, victory: 5.50, yohananof: 5.90, carrefour: 4.50, tivTaam: 6.50 } },
  { id: "38", title: "כרוב לבן",    category: "ירקות", quantity: "יחידה",    prices: { shufersal: 5.90, ramiLevy: 4.90, victory: 6.50, yohananof: 6.90, carrefour: 5.50, tivTaam: 7.90 } },
  { id: "39", title: "כרובית",      category: "ירקות", quantity: "יחידה",    prices: { shufersal: 8.90, ramiLevy: 7.50, victory: 9.50, yohananof: 10.50, carrefour: 8.50, tivTaam: 11.50 } },
  { id: "40", title: "ברוקולי",     category: "ירקות", quantity: "יחידה",    prices: { shufersal: 9.90, ramiLevy: 8.50, victory: 10.90, yohananof: 11.50, carrefour: 9.50, tivTaam: 12.90 } },
  { id: "41", title: "קישוא",       category: "ירקות", quantity: "1 ק\"ג",   prices: { shufersal: 6.90, ramiLevy: 5.90, victory: 7.50, yohananof: 7.90, carrefour: 6.50, tivTaam: 8.90 } },
  { id: "42", title: "חציל",        category: "ירקות", quantity: "1 ק\"ג",   prices: { shufersal: 7.90, ramiLevy: 6.90, victory: 8.50, yohananof: 8.90, carrefour: 7.50, tivTaam: 9.90 } },
  { id: "43", title: "פטרוזיליה",   category: "ירקות", quantity: "אגודה",    prices: { shufersal: 2.90, ramiLevy: 2.50, victory: 3.50, yohananof: 3.90, carrefour: 2.90, tivTaam: 4.50 } },
  { id: "44", title: "כוסברה",      category: "ירקות", quantity: "אגודה",    prices: { shufersal: 2.90, ramiLevy: 2.50, victory: 3.50, yohananof: 3.90, carrefour: 2.90, tivTaam: 4.50 } },
  { id: "45", title: "נענע",        category: "ירקות", quantity: "אגודה",    prices: { shufersal: 2.90, ramiLevy: 2.50, victory: 3.50, yohananof: 3.90, carrefour: 2.90, tivTaam: 4.50 } },
  { id: "46", title: "פטריות",      category: "ירקות", quantity: "250 גרם",  prices: { shufersal: 12.90, ramiLevy: 10.90, victory: 13.90, yohananof: 14.90, carrefour: 11.90, tivTaam: 15.90 } },
  { id: "47", title: "תירס קלחים",  category: "ירקות", quantity: "יחידה",    prices: { shufersal: 4.90, ramiLevy: 3.90, victory: 5.50, yohananof: 5.90, carrefour: 4.50, tivTaam: 6.50 } },

  // פירות
  { id: "48", title: "תפוח עץ אדום", category: "פירות", quantity: "1 ק\"ג",   prices: { shufersal: 9.90, ramiLevy: 8.50, victory: 10.90, yohananof: 11.50, carrefour: 9.50, tivTaam: 12.90 } },
  { id: "49", title: "תפוח עץ ירוק", category: "פירות", quantity: "1 ק\"ג",   prices: { shufersal: 10.90, ramiLevy: 9.50, victory: 11.90, yohananof: 12.50, carrefour: 10.50, tivTaam: 13.90 } },
  { id: "50", title: "בננה",         category: "פירות", quantity: "1 ק\"ג",   prices: { shufersal: 7.90, ramiLevy: 6.90, victory: 8.50, yohananof: 8.90, carrefour: 7.50, tivTaam: 9.90 } },
  { id: "51", title: "תפוז",         category: "פירות", quantity: "1 ק\"ג",   prices: { shufersal: 6.90, ramiLevy: 5.90, victory: 7.50, yohananof: 7.90, carrefour: 6.50, tivTaam: 8.90 } },
  { id: "52", title: "קלמנטינה",     category: "פירות", quantity: "1 ק\"ג",   prices: { shufersal: 8.90, ramiLevy: 7.50, victory: 9.50, yohananof: 9.90, carrefour: 8.50, tivTaam: 10.90 } },
  { id: "53", title: "לימון",        category: "פירות", quantity: "1 ק\"ג",   prices: { shufersal: 7.90, ramiLevy: 6.90, victory: 8.50, yohananof: 8.90, carrefour: 7.50, tivTaam: 9.90 } },
  { id: "54", title: "אבוקדו",       category: "פירות", quantity: "יחידה",    prices: { shufersal: 5.90, ramiLevy: 4.90, victory: 6.50, yohananof: 6.90, carrefour: 5.50, tivTaam: 7.90 } },
  { id: "55", title: "ענבים",        category: "פירות", quantity: "1 ק\"ג",   prices: { shufersal: 14.90, ramiLevy: 12.90, victory: 15.90, yohananof: 16.90, carrefour: 13.90, tivTaam: 18.90 } },
  { id: "56", title: "תות שדה",      category: "פירות", quantity: "500 גרם",  prices: { shufersal: 18.90, ramiLevy: 16.90, victory: 19.90, yohananof: 21.90, carrefour: 17.90, tivTaam: 23.90 } },
  { id: "57", title: "אבטיח",        category: "פירות", quantity: "יחידה",    prices: { shufersal: 19.90, ramiLevy: 16.90, victory: 21.90, yohananof: 22.90, carrefour: 18.90, tivTaam: 24.90 } },
  { id: "58", title: "מלון",         category: "פירות", quantity: "יחידה",    prices: { shufersal: 14.90, ramiLevy: 12.90, victory: 15.90, yohananof: 16.90, carrefour: 13.90, tivTaam: 18.90 } },
  { id: "59", title: "אננס",         category: "פירות", quantity: "יחידה",    prices: { shufersal: 16.90, ramiLevy: 14.90, victory: 17.90, yohananof: 18.90, carrefour: 15.90, tivTaam: 20.90 } },
  { id: "60", title: "אגס",          category: "פירות", quantity: "1 ק\"ג",   prices: { shufersal: 11.90, ramiLevy: 9.90, victory: 12.90, yohananof: 13.90, carrefour: 10.90, tivTaam: 14.90 } },
  { id: "61", title: "אפרסק",        category: "פירות", quantity: "1 ק\"ג",   prices: { shufersal: 12.90, ramiLevy: 10.90, victory: 13.90, yohananof: 14.90, carrefour: 11.90, tivTaam: 16.90 } },
  { id: "62", title: "נקטרינה",      category: "פירות", quantity: "1 ק\"ג",   prices: { shufersal: 12.90, ramiLevy: 10.90, victory: 13.90, yohananof: 14.90, carrefour: 11.90, tivTaam: 16.90 } },
  { id: "63", title: "קיווי",        category: "פירות", quantity: "יחידה",    prices: { shufersal: 2.90, ramiLevy: 2.50, victory: 3.50, yohananof: 3.90, carrefour: 2.90, tivTaam: 4.50 } },
  { id: "64", title: "מנגו",         category: "פירות", quantity: "יחידה",    prices: { shufersal: 9.90, ramiLevy: 8.50, victory: 10.90, yohananof: 11.50, carrefour: 9.50, tivTaam: 12.90 } },
  { id: "65", title: "אוכמניות",     category: "פירות", quantity: "125 גרם",  prices: { shufersal: 16.90, ramiLevy: 14.90, victory: 17.90, yohananof: 19.90, carrefour: 15.90, tivTaam: 21.90 } },
  { id: "66", title: "תמרים מג'הול", category: "פירות", quantity: "500 גרם",  prices: { shufersal: 32.90, ramiLevy: 28.90, victory: 34.90, yohananof: 36.90, carrefour: 30.90, tivTaam: 39.90 } },

  // בשר ודגים
  { id: "67", title: "חזה עוף טרי",   category: "בשר ודגים", quantity: "1 ק\"ג",  prices: { shufersal: 49.90, ramiLevy: 44.90, victory: 51.90, yohananof: 54.90, carrefour: 47.90, tivTaam: 58.90 } },
  { id: "68", title: "שוקיים עוף",    category: "בשר ודגים", quantity: "1 ק\"ג",  prices: { shufersal: 32.90, ramiLevy: 28.90, victory: 34.90, yohananof: 36.90, carrefour: 30.90, tivTaam: 39.90 } },
  { id: "69", title: "כנפיים עוף",    category: "בשר ודגים", quantity: "1 ק\"ג",  prices: { shufersal: 24.90, ramiLevy: 21.90, victory: 26.90, yohananof: 27.90, carrefour: 23.90, tivTaam: 29.90 } },
  { id: "70", title: "עוף שלם",       category: "בשר ודגים", quantity: "1 ק\"ג",  prices: { shufersal: 28.90, ramiLevy: 25.90, victory: 30.90, yohananof: 32.90, carrefour: 27.90, tivTaam: 35.90 } },
  { id: "71", title: "בקר טחון",      category: "בשר ודגים", quantity: "500 גרם", prices: { shufersal: 39.90, ramiLevy: 35.90, victory: 41.90, yohananof: 44.90, carrefour: 37.90, tivTaam: 47.90 } },
  { id: "72", title: "אנטריקוט בקר",  category: "בשר ודגים", quantity: "1 ק\"ג",  prices: { shufersal: 189.90, ramiLevy: 169.90, victory: 199.90, yohananof: 209.90, carrefour: 179.90, tivTaam: 219.90 } },
  { id: "73", title: "פילה בקר",      category: "בשר ודגים", quantity: "1 ק\"ג",  prices: { shufersal: 249.90, ramiLevy: 229.90, victory: 259.90, yohananof: 269.90, carrefour: 239.90, tivTaam: 279.90 } },
  { id: "74", title: "כתף כבש",       category: "בשר ודגים", quantity: "1 ק\"ג",  prices: { shufersal: 119.90, ramiLevy: 109.90, victory: 129.90, yohananof: 134.90, carrefour: 114.90, tivTaam: 139.90 } },
  { id: "75", title: "המבורגר בקר",   category: "בשר ודגים", quantity: "4 יח'",   prices: { shufersal: 39.90, ramiLevy: 35.90, victory: 42.90, yohananof: 44.90, carrefour: 37.90, tivTaam: 47.90 } },
  { id: "76", title: "נקניקיות עוף",  category: "בשר ודגים", quantity: "500 גרם", prices: { shufersal: 24.90, ramiLevy: 21.90, victory: 26.90, yohananof: 27.90, carrefour: 23.90, tivTaam: 29.90 } },
  { id: "77", title: "סלמון טרי",     category: "בשר ודגים", quantity: "1 ק\"ג",  prices: { shufersal: 119.90, ramiLevy: 109.90, victory: 124.90, yohananof: 129.90, carrefour: 114.90, tivTaam: 139.90 } },
  { id: "78", title: "סלמון מעושן",   category: "בשר ודגים", quantity: "100 גרם", prices: { shufersal: 24.90, ramiLevy: 21.90, victory: 26.90, yohananof: 27.90, carrefour: 23.90, tivTaam: 29.90 } },
  { id: "79", title: "טונה בשמן",     category: "בשר ודגים", quantity: "160 גרם", prices: { shufersal: 9.90, ramiLevy: 8.50, victory: 10.90, yohananof: 11.50, carrefour: 9.50, tivTaam: 12.90 } },
  { id: "80", title: "טונה במים",     category: "בשר ודגים", quantity: "160 גרם", prices: { shufersal: 9.90, ramiLevy: 8.50, victory: 10.90, yohananof: 11.50, carrefour: 9.50, tivTaam: 12.90 } },
  { id: "81", title: "דניס",          category: "בשר ודגים", quantity: "1 ק\"ג",  prices: { shufersal: 79.90, ramiLevy: 69.90, victory: 84.90, yohananof: 89.90, carrefour: 74.90, tivTaam: 94.90 } },
  { id: "82", title: "אמנון",         category: "בשר ודגים", quantity: "1 ק\"ג",  prices: { shufersal: 59.90, ramiLevy: 54.90, victory: 64.90, yohananof: 69.90, carrefour: 57.90, tivTaam: 74.90 } },

  // מוצרי חלב
  { id: "83",  title: "חלב 3%",                category: "מוצרי חלב", quantity: "1 ליטר",   prices: { shufersal: 6.90, ramiLevy: 5.90, victory: 7.50, yohananof: 7.90, carrefour: 6.50, tivTaam: 8.50 } },
  { id: "84",  title: "חלב 1%",                category: "מוצרי חלב", quantity: "1 ליטר",   prices: { shufersal: 6.90, ramiLevy: 5.90, victory: 7.50, yohananof: 7.90, carrefour: 6.50, tivTaam: 8.50 } },
  { id: "85",  title: "חלב סויה",              category: "מוצרי חלב", quantity: "1 ליטר",   prices: { shufersal: 14.90, ramiLevy: 12.90, victory: 15.90, yohananof: 16.90, carrefour: 13.90, tivTaam: 18.90 } },
  { id: "86",  title: "חלב שקדים",             category: "מוצרי חלב", quantity: "1 ליטר",   prices: { shufersal: 16.90, ramiLevy: 14.90, victory: 17.90, yohananof: 18.90, carrefour: 15.90, tivTaam: 20.90 } },
  { id: "87",  title: "גבינה צהובה אמנטל",     category: "מוצרי חלב", quantity: "200 גרם",  prices: { shufersal: 19.90, ramiLevy: 17.90, victory: 21.90, yohananof: 22.90, carrefour: 18.90, tivTaam: 24.90 } },
  { id: "88",  title: "גבינה צהובה גאודה",     category: "מוצרי חלב", quantity: "200 גרם",  prices: { shufersal: 18.90, ramiLevy: 16.90, victory: 19.90, yohananof: 20.90, carrefour: 17.90, tivTaam: 22.90 } },
  { id: "89",  title: "גבינה לבנה 5%",         category: "מוצרי חלב", quantity: "250 גרם",  prices: { shufersal: 7.90, ramiLevy: 6.90, victory: 8.50, yohananof: 8.90, carrefour: 7.50, tivTaam: 9.90 } },
  { id: "90",  title: "גבינה לבנה 9%",         category: "מוצרי חלב", quantity: "250 גרם",  prices: { shufersal: 8.90, ramiLevy: 7.90, victory: 9.50, yohananof: 9.90, carrefour: 8.50, tivTaam: 10.90 } },
  { id: "91",  title: "קוטג' 5%",              category: "מוצרי חלב", quantity: "250 גרם",  prices: { shufersal: 7.90, ramiLevy: 6.90, victory: 8.50, yohananof: 8.90, carrefour: 7.50, tivTaam: 9.90 } },
  { id: "92",  title: "קוטג' 9%",              category: "מוצרי חלב", quantity: "250 גרם",  prices: { shufersal: 8.90, ramiLevy: 7.90, victory: 9.50, yohananof: 9.90, carrefour: 8.50, tivTaam: 10.90 } },
  { id: "93",  title: "יוגורט טבעי",           category: "מוצרי חלב", quantity: "150 גרם",  prices: { shufersal: 4.90, ramiLevy: 3.90, victory: 5.50, yohananof: 5.90, carrefour: 4.50, tivTaam: 6.50 } },
  { id: "94",  title: "יוגורט תות",            category: "מוצרי חלב", quantity: "150 גרם",  prices: { shufersal: 4.90, ramiLevy: 3.90, victory: 5.50, yohananof: 5.90, carrefour: 4.50, tivTaam: 6.50 } },
  { id: "95",  title: "יוגורט יווני",          category: "מוצרי חלב", quantity: "200 גרם",  prices: { shufersal: 8.90, ramiLevy: 7.50, victory: 9.50, yohananof: 9.90, carrefour: 8.50, tivTaam: 10.90 } },
  { id: "96",  title: "שמנת מתוקה 38%",        category: "מוצרי חלב", quantity: "250 מ\"ל", prices: { shufersal: 11.90, ramiLevy: 10.90, victory: 12.90, yohananof: 13.50, carrefour: 11.50, tivTaam: 14.90 } },
  { id: "97",  title: "שמנת חמוצה 15%",        category: "מוצרי חלב", quantity: "200 גרם",  prices: { shufersal: 6.90, ramiLevy: 5.90, victory: 7.50, yohananof: 7.90, carrefour: 6.50, tivTaam: 8.90 } },
  { id: "98",  title: "חמאה",                  category: "מוצרי חלב", quantity: "200 גרם",  prices: { shufersal: 12.90, ramiLevy: 10.90, victory: 13.90, yohananof: 14.50, carrefour: 11.90, tivTaam: 15.90 } },
  { id: "99",  title: "מרגרינה",               category: "מוצרי חלב", quantity: "200 גרם",  prices: { shufersal: 7.90, ramiLevy: 6.90, victory: 8.50, yohananof: 8.90, carrefour: 7.50, tivTaam: 9.90 } },
  { id: "100", title: "גבינת פטה",             category: "מוצרי חלב", quantity: "200 גרם",  prices: { shufersal: 14.90, ramiLevy: 12.90, victory: 15.90, yohananof: 16.90, carrefour: 13.90, tivTaam: 18.90 } },
  { id: "101", title: "גבינת מוצרלה",          category: "מוצרי חלב", quantity: "200 גרם",  prices: { shufersal: 13.90, ramiLevy: 11.90, victory: 14.90, yohananof: 15.90, carrefour: 12.90, tivTaam: 17.90 } },
  { id: "102", title: "גבינת בולגרית",         category: "מוצרי חלב", quantity: "200 גרם",  prices: { shufersal: 12.90, ramiLevy: 10.90, victory: 13.90, yohananof: 14.90, carrefour: 11.90, tivTaam: 16.90 } },

  // שתייה
  { id: "103", title: "מים מינרלים",      category: "שתייה", quantity: "1.5 ליטר",   prices: { shufersal: 4.90, ramiLevy: 3.90, victory: 5.50, yohananof: 5.90, carrefour: 4.50, tivTaam: 6.50 } },
  { id: "104", title: "מים מינרלים מארז", category: "שתייה", quantity: "6x1.5 ליטר", prices: { shufersal: 19.90, ramiLevy: 16.90, victory: 21.90, yohananof: 22.90, carrefour: 18.90, tivTaam: 24.90 } },
  { id: "105", title: "קוקה קולה",        category: "שתייה", quantity: "1.5 ליטר",   prices: { shufersal: 9.90, ramiLevy: 8.50, victory: 10.90, yohananof: 11.50, carrefour: 9.50, tivTaam: 12.90 } },
  { id: "106", title: "קוקה קולה זירו",   category: "שתייה", quantity: "1.5 ליטר",   prices: { shufersal: 9.90, ramiLevy: 8.50, victory: 10.90, yohananof: 11.50, carrefour: 9.50, tivTaam: 12.90 } },
  { id: "107", title: "ספרייט",           category: "שתייה", quantity: "1.5 ליטר",   prices: { shufersal: 8.90, ramiLevy: 7.50, victory: 9.90, yohananof: 10.50, carrefour: 8.50, tivTaam: 11.90 } },
  { id: "108", title: "פאנטה",            category: "שתייה", quantity: "1.5 ליטר",   prices: { shufersal: 8.90, ramiLevy: 7.50, victory: 9.90, yohananof: 10.50, carrefour: 8.50, tivTaam: 11.90 } },
  { id: "109", title: "מיץ תפוזים טבעי",  category: "שתייה", quantity: "1 ליטר",     prices: { shufersal: 14.90, ramiLevy: 12.90, victory: 15.90, yohananof: 16.90, carrefour: 13.90, tivTaam: 18.90 } },
  { id: "110", title: "מיץ תפוחים",       category: "שתייה", quantity: "1 ליטר",     prices: { shufersal: 11.90, ramiLevy: 9.90, victory: 12.90, yohananof: 13.90, carrefour: 10.90, tivTaam: 14.90 } },
  { id: "111", title: "מיץ ענבים",        category: "שתייה", quantity: "1 ליטר",     prices: { shufersal: 12.90, ramiLevy: 10.90, victory: 13.90, yohananof: 14.90, carrefour: 11.90, tivTaam: 15.90 } },
  { id: "112", title: "תה ירוק",          category: "שתייה", quantity: "25 שקיות",   prices: { shufersal: 14.90, ramiLevy: 12.90, victory: 15.90, yohananof: 16.90, carrefour: 13.90, tivTaam: 18.90 } },
  { id: "113", title: "תה שחור",          category: "שתייה", quantity: "25 שקיות",   prices: { shufersal: 11.90, ramiLevy: 9.90, victory: 12.90, yohananof: 13.90, carrefour: 10.90, tivTaam: 14.90 } },
  { id: "114", title: "קפה נמס עלית",     category: "שתייה", quantity: "200 גרם",    prices: { shufersal: 32.90, ramiLevy: 28.90, victory: 34.90, yohananof: 36.90, carrefour: 30.90, tivTaam: 39.90 } },
  { id: "115", title: "קפה טורקי",        category: "שתייה", quantity: "200 גרם",    prices: { shufersal: 18.90, ramiLevy: 16.90, victory: 19.90, yohananof: 21.90, carrefour: 17.90, tivTaam: 23.90 } },
  { id: "116", title: "בירה גולדסטאר",    category: "שתייה", quantity: "500 מ\"ל",   prices: { shufersal: 8.90, ramiLevy: 7.90, victory: 9.50, yohananof: 9.90, carrefour: 8.50, tivTaam: 10.90 } },
  { id: "117", title: "בירה היינקן",      category: "שתייה", quantity: "500 מ\"ל",   prices: { shufersal: 11.90, ramiLevy: 9.90, victory: 12.90, yohananof: 13.90, carrefour: 10.90, tivTaam: 14.90 } },
  { id: "118", title: "יין אדום",         category: "שתייה", quantity: "750 מ\"ל",   prices: { shufersal: 39.90, ramiLevy: 34.90, victory: 42.90, yohananof: 44.90, carrefour: 37.90, tivTaam: 49.90 } },
  { id: "119", title: "יין לבן",          category: "שתייה", quantity: "750 מ\"ל",   prices: { shufersal: 39.90, ramiLevy: 34.90, victory: 42.90, yohananof: 44.90, carrefour: 37.90, tivTaam: 49.90 } },

  // מוצרי ניקיון
  { id: "120", title: "נייר טואלט",        category: "מוצרי ניקיון", quantity: "32 גלילים", prices: { shufersal: 49.90, ramiLevy: 44.90, victory: 52.90, yohananof: 54.90, carrefour: 47.90, tivTaam: 59.90 } },
  { id: "121", title: "מגבונים לחים",      category: "מוצרי ניקיון", quantity: "80 יח'",   prices: { shufersal: 14.90, ramiLevy: 12.90, victory: 15.90, yohananof: 16.90, carrefour: 13.90, tivTaam: 18.90 } },
  { id: "122", title: "נייר מטבח",         category: "מוצרי ניקיון", quantity: "4 גלילים", prices: { shufersal: 19.90, ramiLevy: 16.90, victory: 21.90, yohananof: 22.90, carrefour: 18.90, tivTaam: 24.90 } },
  { id: "123", title: "שמפו לשיער",        category: "מוצרי ניקיון", quantity: "700 מ\"ל", prices: { shufersal: 24.90, ramiLevy: 21.90, victory: 26.90, yohananof: 27.90, carrefour: 23.90, tivTaam: 29.90 } },
  { id: "124", title: "מרכך לשיער",        category: "מוצרי ניקיון", quantity: "700 מ\"ל", prices: { shufersal: 24.90, ramiLevy: 21.90, victory: 26.90, yohananof: 27.90, carrefour: 23.90, tivTaam: 29.90 } },
  { id: "125", title: "סבון נוזלי",        category: "מוצרי ניקיון", quantity: "500 מ\"ל", prices: { shufersal: 14.90, ramiLevy: 12.90, victory: 15.90, yohananof: 16.90, carrefour: 13.90, tivTaam: 18.90 } },
  { id: "126", title: "סבון כלים",         category: "מוצרי ניקיון", quantity: "750 מ\"ל", prices: { shufersal: 16.90, ramiLevy: 14.90, victory: 17.90, yohananof: 18.90, carrefour: 15.90, tivTaam: 20.90 } },
  { id: "127", title: "אבקת כביסה",        category: "מוצרי ניקיון", quantity: "3 ק\"ג",   prices: { shufersal: 49.90, ramiLevy: 44.90, victory: 52.90, yohananof: 54.90, carrefour: 47.90, tivTaam: 59.90 } },
  { id: "128", title: "מרכך כביסה",        category: "מוצרי ניקיון", quantity: "1 ליטר",   prices: { shufersal: 22.90, ramiLevy: 19.90, victory: 24.90, yohananof: 25.90, carrefour: 21.90, tivTaam: 27.90 } },
  { id: "129", title: "אקונומיקה",         category: "מוצרי ניקיון", quantity: "2 ליטר",   prices: { shufersal: 14.90, ramiLevy: 12.90, victory: 15.90, yohananof: 16.90, carrefour: 13.90, tivTaam: 18.90 } },
  { id: "130", title: "מטהר אסלות",        category: "מוצרי ניקיון", quantity: "750 מ\"ל", prices: { shufersal: 16.90, ramiLevy: 14.90, victory: 17.90, yohananof: 18.90, carrefour: 15.90, tivTaam: 20.90 } },
  { id: "131", title: "ספריי ניקוי כללי",  category: "מוצרי ניקיון", quantity: "750 מ\"ל", prices: { shufersal: 18.90, ramiLevy: 16.90, victory: 19.90, yohananof: 21.90, carrefour: 17.90, tivTaam: 23.90 } },
  { id: "132", title: "שקיות אשפה",        category: "מוצרי ניקיון", quantity: "30 יח'",   prices: { shufersal: 19.90, ramiLevy: 16.90, victory: 21.90, yohananof: 22.90, carrefour: 18.90, tivTaam: 24.90 } },
  { id: "133", title: "משחת שיניים",       category: "מוצרי ניקיון", quantity: "100 מ\"ל", prices: { shufersal: 14.90, ramiLevy: 12.90, victory: 15.90, yohananof: 16.90, carrefour: 13.90, tivTaam: 18.90 } },
  { id: "134", title: "מברשת שיניים",      category: "מוצרי ניקיון", quantity: "יחידה",    prices: { shufersal: 9.90, ramiLevy: 8.50, victory: 10.90, yohananof: 11.50, carrefour: 9.50, tivTaam: 12.90 } },
  { id: "135", title: "דאודורנט",          category: "מוצרי ניקיון", quantity: "150 מ\"ל", prices: { shufersal: 19.90, ramiLevy: 16.90, victory: 21.90, yohananof: 22.90, carrefour: 18.90, tivTaam: 24.90 } },

  // חטיפים ומתוקים
  { id: "136", title: "במבה",            category: "חטיפים ומתוקים", quantity: "80 גרם",  prices: { shufersal: 4.90, ramiLevy: 3.90, victory: 5.50, yohananof: 5.90, carrefour: 4.50, tivTaam: 6.50 } },
  { id: "137", title: "ביסלי גריל",      category: "חטיפים ומתוקים", quantity: "70 גרם",  prices: { shufersal: 4.90, ramiLevy: 3.90, victory: 5.50, yohananof: 5.90, carrefour: 4.50, tivTaam: 6.50 } },
  { id: "138", title: "ביסלי בצל",       category: "חטיפים ומתוקים", quantity: "70 גרם",  prices: { shufersal: 4.90, ramiLevy: 3.90, victory: 5.50, yohananof: 5.90, carrefour: 4.50, tivTaam: 6.50 } },
  { id: "139", title: "ביסלי פיצה",      category: "חטיפים ומתוקים", quantity: "70 גרם",  prices: { shufersal: 4.90, ramiLevy: 3.90, victory: 5.50, yohananof: 5.90, carrefour: 4.50, tivTaam: 6.50 } },
  { id: "140", title: "צ'יפס תפוצ'יפס",  category: "חטיפים ומתוקים", quantity: "85 גרם",  prices: { shufersal: 7.90, ramiLevy: 6.90, victory: 8.50, yohananof: 8.90, carrefour: 7.50, tivTaam: 9.90 } },
  { id: "141", title: "דוריטוס",         category: "חטיפים ומתוקים", quantity: "90 גרם",  prices: { shufersal: 8.90, ramiLevy: 7.50, victory: 9.50, yohananof: 9.90, carrefour: 8.50, tivTaam: 10.90 } },
  { id: "142", title: "צ'יטוס",          category: "חטיפים ומתוקים", quantity: "85 גרם",  prices: { shufersal: 7.90, ramiLevy: 6.90, victory: 8.50, yohananof: 8.90, carrefour: 7.50, tivTaam: 9.90 } },
  { id: "143", title: "שוקולד חלב פרה",  category: "חטיפים ומתוקים", quantity: "100 גרם", prices: { shufersal: 9.90, ramiLevy: 8.50, victory: 10.90, yohananof: 11.50, carrefour: 9.50, tivTaam: 12.90 } },
  { id: "144", title: "שוקולד מריר",     category: "חטיפים ומתוקים", quantity: "100 גרם", prices: { shufersal: 11.90, ramiLevy: 9.90, victory: 12.90, yohananof: 13.90, carrefour: 10.90, tivTaam: 14.90 } },
  { id: "145", title: "שוקולד למבורנה",  category: "חטיפים ומתוקים", quantity: "100 גרם", prices: { shufersal: 12.90, ramiLevy: 10.90, victory: 13.90, yohananof: 14.90, carrefour: 11.90, tivTaam: 15.90 } },
  { id: "146", title: "קליק",            category: "חטיפים ומתוקים", quantity: "33 גרם",  prices: { shufersal: 4.90, ramiLevy: 3.90, victory: 5.50, yohananof: 5.90, carrefour: 4.50, tivTaam: 6.50 } },
  { id: "147", title: "פסק זמן",         category: "חטיפים ומתוקים", quantity: "45 גרם",  prices: { shufersal: 5.90, ramiLevy: 4.90, victory: 6.50, yohananof: 6.90, carrefour: 5.50, tivTaam: 7.50 } },
  { id: "148", title: "מקופלת",          category: "חטיפים ומתוקים", quantity: "45 גרם",  prices: { shufersal: 5.90, ramiLevy: 4.90, victory: 6.50, yohananof: 6.90, carrefour: 5.50, tivTaam: 7.50 } },
  { id: "149", title: "עוגיות אוראו",    category: "חטיפים ומתוקים", quantity: "176 גרם", prices: { shufersal: 14.90, ramiLevy: 12.90, victory: 15.90, yohananof: 16.90, carrefour: 13.90, tivTaam: 18.90 } },
  { id: "150", title: "עוגיות פתי בר",   category: "חטיפים ומתוקים", quantity: "200 גרם", prices: { shufersal: 8.90, ramiLevy: 7.50, victory: 9.50, yohananof: 9.90, carrefour: 8.50, tivTaam: 10.90 } },
  { id: "151", title: "ופלים",           category: "חטיפים ומתוקים", quantity: "200 גרם", prices: { shufersal: 11.90, ramiLevy: 9.90, victory: 12.90, yohananof: 13.90, carrefour: 10.90, tivTaam: 14.90 } },
  { id: "152", title: "מסטיק",           category: "חטיפים ומתוקים", quantity: "10 יח'",  prices: { shufersal: 4.90, ramiLevy: 3.90, victory: 5.50, yohananof: 5.90, carrefour: 4.50, tivTaam: 6.50 } },
  { id: "153", title: "סוכריות גומי",    category: "חטיפים ומתוקים", quantity: "100 גרם", prices: { shufersal: 7.90, ramiLevy: 6.90, victory: 8.50, yohananof: 8.90, carrefour: 7.50, tivTaam: 9.90 } },
  { id: "154", title: "גלידה וניל",      category: "חטיפים ומתוקים", quantity: "1 ליטר",  prices: { shufersal: 19.90, ramiLevy: 16.90, victory: 21.90, yohananof: 22.90, carrefour: 18.90, tivTaam: 24.90 } },
  { id: "155", title: "גלידה שוקולד",    category: "חטיפים ומתוקים", quantity: "1 ליטר",  prices: { shufersal: 19.90, ramiLevy: 16.90, victory: 21.90, yohananof: 22.90, carrefour: 18.90, tivTaam: 24.90 } }
];

// מיפוי שמות חנויות לעברית
const STORE_NAMES = {
  shufersal: "שופרסל",
  ramiLevy: "רמי לוי",
  victory: "ויקטורי",
  yohananof: "יוחננוף",
  carrefour: "קרפור",
  tivTaam: "טיב טעם"
};

// המרת מוצר לפורמט שמתאים לאפליקציה
function toApiFormat(product) {
  return {
    id: product.id,
    title: product.title,
    description: "",
    category: product.category,
    imageRes: 0,
    videoUrl: "",
    quantity: product.quantity,
    isChecked: false,
    addedBy: "api",
    timestamp: Date.now(),
    isSelected: false,
    isPurchased: false,
    storePrices: Object.entries(product.prices).map(([key, price]) => ({
      storeName: STORE_NAMES[key],
      price: price
    }))
  };
}

// ============================================================
//  Endpoints
// ============================================================

// דף הבית - מציג מידע על ה-API
app.get("/", (req, res) => {
  res.json({
    name: "Shoply API",
    version: "1.0.0",
    totalProducts: products.length,
    endpoints: [
      "GET /products",
      "GET /products?category=<קטגוריה>",
      "GET /products?search=<חיפוש>",
      "GET /products/:id",
      "GET /categories"
    ]
  });
});

// כל המוצרים - עם סינון וחיפוש
app.get("/products", (req, res) => {
  let result = products.map(toApiFormat);

  // סינון לפי קטגוריה
  if (req.query.category) {
    result = result.filter(p => p.category === req.query.category);
  }

  // חיפוש לפי שם
  if (req.query.search) {
    const search = req.query.search.toLowerCase();
    result = result.filter(p => p.title.toLowerCase().includes(search));
  }

  res.json(result);
});

// מוצר לפי id
app.get("/products/:id", (req, res) => {
  const product = products.find(p => p.id === req.params.id);
  if (!product) {
    return res.status(404).json({ error: "מוצר לא נמצא" });
  }
  res.json(toApiFormat(product));
});

// רשימת קטגוריות
app.get("/categories", (req, res) => {
  const categories = [...new Set(products.map(p => p.category))];
  res.json(categories);
});

// ============================================================
//  הפעלת השרת
// ============================================================
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`✓ Shoply API running on port ${PORT}`);
  console.log(`✓ Total products: ${products.length}`);
});























/*const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());

// קטגוריות אמיתיות יותר לסופר
const categories = [
  "ביצים ודגנים",
  "פחמימות",
  "ירקות",
  "פירות",
  "בשר ודגים",
  "מוצרי חלב",
  "שתייה",
  "מוצרי ניקיון",
  "חטיפים ומתוקים"
];

// מוצרים אמיתיים לסופר
const productsList = [
  { name: "ביצים L 12 יחידות", category: "ביצים ודגנים" },
  { name: "חיטה מלאה 1 ק״ג", category: "ביצים ודגנים" },
  { name: "אורז בסמטי 1 ק״ג", category: "פחמימות" },
  { name: "פסטה ספגטי", category: "פחמימות" },
  { name: "תפוח אדמה", category: "ירקות" },
  { name: "בצל לבן", category: "ירקות" },
  { name: "עגבנייה", category: "ירקות" },
  { name: "מלפפון", category: "ירקות" },
  { name: "תפוח עץ", category: "פירות" },
  { name: "בננה", category: "פירות" },
  { name: "חזה עוף", category: "בשר ודגים" },
  { name: "בקר טחון", category: "בשר ודגים" },
  { name: "חלב 3%", category: "מוצרי חלב" },
  { name: "גבינה צהובה", category: "מוצרי חלב" },
  { name: "יוגורט טבעי", category: "מוצרי חלב" },
  { name: "מים מינרלים", category: "שתייה" },
  { name: "קולה", category: "שתייה" },
  { name: "מיץ תפוזים", category: "שתייה" },
  { name: "נייר טואלט", category: "מוצרי ניקיון" },
  { name: "שמפו", category: "מוצרי ניקיון" },
  { name: "סבון כלים", category: "מוצרי ניקיון" },
  { name: "במבה", category: "חטיפים ומתוקים" },
  { name: "שוקולד חלב", category: "חטיפים ומתוקים" },
  { name: "ביסלי גריל", category: "חטיפים ומתוקים" }
];

// פונקציית מחיר
function price(min, max) {
  return +(Math.random() * (max - min) + min).toFixed(2);
}

// יצירת מוצרים (כפילות חכמה כדי להגיע ל-500)
function generateProducts() {
  const arr = [];

  for (let i = 0; i < 500; i++) {
    const base = productsList[i % productsList.length]; // חזרה על מוצרים

    arr.push({
      id: i + 1,
      name: base.name,
      category: base.category,
      prices: {
        shufersal: price(5, 30),
        rami_levy: price(4, 28),
        victory: price(5, 32),
        yohananof: price(6, 35),
        carrefour: price(5, 33),
        tiv_taam: price(6, 36)
      }
    });
  }

  return arr;
}

const products = generateProducts();

// API
app.get("/products", (req, res) => {
  res.json(products);
});

// שרת
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log("API running on port", PORT);
}); */