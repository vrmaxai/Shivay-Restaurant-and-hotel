import { NextResponse } from 'next/server';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';
export const maxDuration = 30;

/* =====================================================================
   SETTINGS (Cost Optimized, Fast & Hard-Locked Model)
   Permanent Length Rule: 3 to 6 Lines Maximum (Strictly 20 to 50 Words)
   ===================================================================== */
const MODEL = 'gemini-3.5-flash-lite'; // Hard-locked: sabse fast aur sasta model
const MAX_ROUNDS = 2;                   // 1 single call; fail hone par sirf 1 retry round
const CALL_TIMEOUT_MS = 12000;          // 12 second timeout
const MAX_OUTPUT_TOKENS = 280;          // 20 to 50 words (3 to 6 lines) ke liye fast token cap
const HISTORY_SIZE = 120;               // Server memory: pichhle 120 reviews track honge
const RECENT_WINDOW = 25;               // Lagatar 25 reviews me pattern repeat nahi hoga

/* =====================================================================
   BUSINESS PACK  (Client: SHIVAY RESTAURANT — 100% Pure Vegetarian)
   Verified Address: Chhatikara, Radhakund Road, Ral (Mathura / Vrindavan, UP)
   Verified Phone: +91 85348 73003 | Category: 100% Pure Vegetarian Family Restaurant
   100% Verified Complete Menu Coverage (All Menu Pages + Cold Coffee Special):
   1. Special & Delux Thali:
      - Special Thali (Shahi Paneer, Mix Veg, Dal Makhani, Jeera Rice, Papad,
        Raita, Salad, 2 Butter Roti, 1 Butter Naan)
      - Delux Thali (Dal Tadka, Matar Paneer, Plain Rice, Boondi Raita,
        3 Butter Roti, Salad, Papad)
   2. Paneer Dishes (Main Course):
      - Shahi Paneer, Kadai Paneer (Special), Matar Paneer, Paneer Butter Masala,
        Paneer Tikka Masala, Paneer Bhurji, Palak Paneer, Paneer Makhani,
        Paneer Lababdar (Special), Paneer Chhole, Paneer Handi, Tawa Paneer (Special),
        Paneer Do Pyaza, Khoya Paneer, Paneer Kali Mirch, Paneer Mushroom
   3. Dal & Veg Sabji (Main Course):
      - Dal Fry, Dal Tadka, Special Dal Tadka, Urd Chana Dal, Dal Makhani
      - Jeera Aloo, Hing Jeera Aloo, Dum Aloo, Hyderabadi Dum Aloo, Kashmiri Dum Aloo,
        Aloo Gobhi, Gobhi Masala, Shahi Gobhi, Chana Masala, Mix Vegetable, Sev Bhaji,
        Dahi Fry, Sev Tamatar, Palak Corn, Methi Matar Malai, Kaju Curry, Malai Kofta,
        Matar Mushroom, Mushroom Masala, Veg Kolhapuri (Spicy), Veg Jaipuri (Sweet)
   4. Soya Chaap (Tandoori & Gravy):
      - Tawa Chaap, Tandoori Chaap, Tandoori Amritsari Chaap, Tandoori Achari Chaap,
        Tandoori Podina Chaap, Tandoori Malai Chaap, Tandoori Afghani Chaap,
        Tandoori Keema Chaap, Chaap Masala, Kadai Chaap, Chaap Lababdar
   5. Paneer & Mushroom Tikka (Tandoori Snacks / Tandoori Zaika):
      - Paneer Tikka, Paneer Lemon Tikka, Paneer Amritsari Tikka, Paneer Achari Tikka,
        Paneer Podina Tikka, Paneer Malai Tikka, Hariyali Tikka, Mushroom Tikka
   6. Veg Biryani & Pulao (Rice & Pulav):
      - Veg Biryani (Special), Dum Biryani, Hyderabadi Biryani (Pure Veg),
        Plain Rice, Jeera Rice, Masala Rice, Paneer Pulao, Matar Pulao,
        Veg Pulao, Singapuri Rice
   7. Chinese & Noodles:
      - Chilli Paneer, Chilli Chaap, Chilli Mushroom, Veg Manchurian (Dry/Gravy),
        Gobhi Manchurian, Paneer Manchurian, Chilli Chana, Crispy Corn,
        Chilli Potato, Honey Chilli Potato, Veg Chowmein, Paneer Chowmein,
        Singapuri Chowmein, Hakka Noodles, Veg Fried Rice
   8. Pasta & Sandwiches (Conti):
      - White Sauce Pasta, Red Sauce Pasta, Pink Sauce Pasta
      - Veg Sandwich, Cheese Grilled Sandwich, Bombay Cheese Grilled Sandwich,
        Paneer Sandwich
   9. Paratha Breakfast:
      - Aloo Paratha, Paneer Paratha, Aloo Pyaj Paratha, Gobhi Paratha,
        Mix Paratha, Mooli Paratha (served with Dahi & Pickle)
   10. Pakoda, Maggi & Fries (Quick Snacks):
       - Plain Maggi, Maggi Masala, Peri Peri French Fries, Paneer Pakoda,
         Aloo Chaat, Mix Pakoda, Pyaj Pakoda
   11. Roti, Naan & Raita:
       - Tandoori Roti, Tandoori Butter Roti, Tawa Roti, Tawa Butter Roti,
         Missi Roti, Onion Missi, Plain Naan, Butter Naan, Stuffed Naan,
         Paneer Naan, Lachcha Paratha, Butter Toast
       - Green Salad, Onion Salad, Mirch Fry, Plain Dahi, Podina/Aloo/Boondi/Mix/
         Pineapple Raita, Roasted/Fry/Masala Papad
   12. Cold Coffee (Signature Poster Special):
       - Rich Chocolate Flavour, Fresh & Creamy, Chilled & Refreshing Cold Coffee
   13. Kulhad Tea & Lassi:
       - Kulhad Tea, Masala Tea, Tea, Black Tea, Hot Coffee, Hot Milk,
         Sweet Lassi, Salt Lassi, Plain Chhach, Masala Chhach
   14. Fresh Pure Veg Food:
       - 100% Pure Vegetarian kitchen, freshly cooked to order (15 min fresh prep)
   ===================================================================== */
const OWNER_NAME = process.env.OWNER_NAME || 'Shivay Restaurant team';
const SHOP_WORD = '100% pure vegetarian family restaurant';
const PRODUCT_WORD = 'Special or Delux Thali, Paneer dishes, Dal Makhani, Soya Chaap, Paneer Tikka, Veg Biryani, Chinese noodles, Pasta, Sandwiches, Paratha breakfast, Pakoda/Maggi, Cold Coffee or Kulhad Tea';

// Menu Category groups (MODEL_SERIES)
const MODEL_SERIES = [
  { n: 'thali|special thali|delux thali',                                       w: 10, variants: [['Special Thali', 5], ['Delux Thali', 5]] },
  { n: 'paneer|shahi paneer|kadai paneer|lababdar|butter masala|handi',         w: 10, variants: [['Kadai Paneer & Shahi Paneer', 5], ['Paneer Lababdar & Paneer Butter Masala', 5]] },
  { n: 'dal makhani|dal tadka|kaju curry|malai kofta|sev bhaji|dum aloo',       w: 9,  variants: [['Dal Makhani & Special Dal Tadka', 5], ['Kaju Curry & Malai Kofta', 4]] },
  { n: 'chaap|malai chaap|afghani chaap|tawa chaap|paneer tikka|mushroom tikka',w: 9,  variants: [['Tandoori Malai & Afghani Chaap', 5], ['Paneer Malai Tikka & Mushroom Tikka', 4]] },
  { n: 'biryani|pulao|chilli paneer|manchurian|hakka noodles|chowmein',         w: 9,  variants: [['Veg Dum & Hyderabadi Biryani', 5], ['Chilli Paneer, Honey Chilli Potato & Hakka Noodles', 4]] },
  { n: 'pasta|sandwich|paratha|maggi|pakoda|fries|cold coffee|kulhad tea|lassi',w: 9,  variants: [['Creamy Chocolate Cold Coffee & Kulhad Tea', 5], ['Aloo/Paneer Paratha & Peri Peri Fries', 4], ['White/Pink Sauce Pasta & Bombay Cheese Sandwich', 4]] },
];

// Dedicated Local SEO Keywords covering Chhatikara, Radhakund Road, Ral, Mathura & Vrindavan
const SEO_KEYWORDS = [
  'best pure veg restaurant on Radhakund Road Chhatikara',
  'Shivay Restaurant Chhatikara Radhakund Road',
  'pure vegetarian family restaurant in Ral Chhatikara',
  'best Special Thali and Paneer dishes on Radhakund Road',
  'best Soya Chaap and Paneer Tikka in Chhatikara',
  'fresh Paratha breakfast on Radhakund Road Chhatikara',
  'best Cold Coffee and Kulhad Tea on Radhakund Road',
  'pure veg Chinese and Hakka Noodles in Chhatikara',
  'best Veg Biryani and Pulao near Chhatikara Ral',
  'family dining restaurant near Chhatikara Vrindavan',
  'pure veg Pasta and Grilled Sandwich on Radhakund Road',
  'Dal Makhani and Butter Naan in Chhatikara Ral',
  'best vegetarian restaurant on Mathura Radhakund Road',
  'freshly cooked pure veg food in Chhatikara',
  'top pure veg restaurant near Radhakund Road Ral',
];

const KEYWORD_PLACEMENTS = [
  'in the first half of the review (never as the very first words)',
  'somewhere naturally in the middle of the review',
  'near the end of the review',
  'wherever it blends most naturally into a sentence',
];

// Topics: id, prompt text, aur check regex — 100% Pure Veg Menu
const TOPICS = {
  location: {
    id: 'location',
    text: 'the convenient Radhakund Road location in Chhatikara, Ral — an easy, clean pure-veg family dining stop near Vrindavan / Mathura',
    must: /chhatikara|radhakund|ral|vrindavan|mathura|road|location|restaurant|stop/i,
  },
  thali: {
    id: 'thali',
    text: 'filling Special Thali and Delux Thali: complete pure-veg meal with Shahi/Matar Paneer, Dal Makhani or Dal Tadka, Mix Veg, Rice, Raita, Papad, Salad and hot Butter Roti/Naan',
    must: /thali|special thali|delux thali|butter roti|butter naan|raita|papad/i,
  },
  paneer_dishes: {
    id: 'paneer_dishes',
    text: 'rich Paneer main course dishes: Shahi Paneer, Kadai Paneer, Paneer Butter Masala, Paneer Lababdar, Tawa Paneer, Paneer Handi, Paneer Tikka Masala, Palak Paneer and Khoya Paneer',
    must: /paneer|shahi paneer|kadai paneer|lababdar|butter masala|tawa paneer|paneer handi|palak paneer/i,
  },
  dal_veg_sabji: {
    id: 'dal_veg_sabji',
    text: 'homestyle Dal and Veg Sabji: Dal Makhani, Special Dal Tadka, Dal Fry, Kaju Curry, Malai Kofta, Methi Matar Malai, Sev Tamatar, Sev Bhaji, Dum Aloo, Palak Corn and Veg Kolhapuri',
    must: /dal makhani|dal tadka|dal fry|kaju curry|malai kofta|methi matar|sev tamatar|sev bhaji|dum aloo|veg kolhapuri|sabji|dal/i,
  },
  soya_chaap: {
    id: 'soya_chaap',
    text: 'smoky Soya Chaap varieties: Tandoori Malai Chaap, Afghani Chaap, Amritsari Chaap, Achari Chaap, Podina Chaap, Tawa Chaap, Tandoori Keema Chaap and Kadai/Lababdar Chaap',
    must: /chaap|malai chaap|afghani chaap|tawa chaap|tandoori chaap|achari chaap|keema chaap|kadai chaap/i,
  },
  tandoori_tikka: {
    id: 'tandoori_tikka',
    text: 'smoky Tandoori Paneer and Mushroom Tikka: Paneer Malai Tikka, Achari/Lemon/Amritsari/Podina/Hariyali Paneer Tikka and Mushroom Tikka',
    must: /paneer tikka|mushroom tikka|malai tikka|achari tikka|hariyali tikka|lemon tikka|tandoori/i,
  },
  biryani_pulao: {
    id: 'biryani_pulao',
    text: 'aromatic pure-veg Biryani and Pulao: Special Veg Biryani, Dum Biryani, Hyderabadi Veg Biryani, Paneer Pulao, Matar Pulao, Jeera Rice and Singapuri Rice',
    must: /biryani|dum biryani|hyderabadi biryani|pulao|pulav|jeera rice|singapuri rice/i,
  },
  chinese_noodles: {
    id: 'chinese_noodles',
    text: 'crispy veg Chinese and noodles: Chilli Paneer, Chilli Chaap, Chilli Mushroom, Veg/Paneer Manchurian, Crispy Corn, Honey Chilli Potato, Hakka Noodles, Veg/Paneer/Singapuri Chowmein and Veg Fried Rice',
    must: /chilli paneer|chilli chaap|manchurian|crispy corn|honey chilli|chilli potato|chowmein|chowmin|hakka noodles|noodles|fried rice|chinese/i,
  },
  pasta_sandwiches: {
    id: 'pasta_sandwiches',
    text: 'creamy Pasta and Grilled Sandwiches: White Sauce, Red Sauce & Pink Sauce Pasta alongside Bombay Cheese Grilled Sandwich, Cheese Grilled Sandwich and Paneer Sandwich',
    must: /pasta|white sauce|red sauce|pink sauce|sandwich|bombay cheese|grilled sandwich/i,
  },
  paratha_breakfast: {
    id: 'paratha_breakfast',
    text: 'fresh morning Paratha breakfast: Aloo Paratha, Paneer Paratha, Aloo Pyaj, Gobhi, Mix and Mooli Paratha served hot with fresh dahi and pickle',
    must: /paratha|aloo paratha|paneer paratha|gobhi paratha|mix paratha|mooli paratha|breakfast|dahi|pickle/i,
  },
  snacks_maggi_pakoda: {
    id: 'snacks_maggi_pakoda',
    text: 'tasty quick snacks: crispy Paneer Pakoda, Mix & Pyaj Pakoda, Aloo Chaat, Peri Peri French Fries and hot Masala Maggi',
    must: /pakoda|paneer pakoda|pyaj pakoda|mix pakoda|aloo chaat|maggi|fries|peri peri/i,
  },
  roti_naan_raita: {
    id: 'roti_naan_raita',
    text: 'hot fresh breads and sides: Tandoori Butter Roti, Tawa Roti, Missi Roti, Butter/Stuffed/Paneer Naan, Lachcha Paratha, Boondi/Pineapple/Podina Raita and Masala Papad',
    must: /roti|naan|butter naan|paneer naan|missi roti|lachcha paratha|raita|papad|salad/i,
  },
  cold_coffee: {
    id: 'cold_coffee',
    text: 'signature Cold Coffee: rich chocolate flavour, fresh creamy texture and chilled refreshing taste',
    must: /cold coffee|coffee|chocolate|creamy|chilled|refreshing/i,
  },
  kulhad_tea_lassi: {
    id: 'kulhad_tea_lassi',
    text: 'refreshing Kulhad Tea, Masala Tea, Hot Coffee, Sweet/Salt Lassi and Masala Chhach',
    must: /kulhad|tea|chai|masala tea|hot coffee|lassi|chhach/i,
  },
  fresh_pure_veg: {
    id: 'fresh_pure_veg',
    text: '100% pure vegetarian fresh cooking: food is prepared fresh after ordering with clean taste, good hygiene and polite family service',
    must: /pure veg|pure vegetarian|veg|fresh|freshly|clean|hygien|family|service|staff/i,
  },
};

// 15 Simple, Clean Menu-Based Chips (100% matched to Shivay Restaurant Menu)
const CHIPS = {
  'All': {
    id: 'chip_all',
    text: 'overall 100% pure vegetarian food, fresh cooking and family dining experience at Shivay Restaurant on Radhakund Road, Chhatikara',
    must: /veg|vegetarian|thali|paneer|dal|chaap|tikka|biryani|chinese|noodles|pasta|sandwich|paratha|pakoda|maggi|cold coffee|tea|lassi|chhatikara|radhakund|fresh/i,
  },
  'Special & Delux Thali': {
    id: 'chip_thali',
    text: 'filling Special Thali and Delux Thali with paneer, dal, mix veg, rice, raita, papad, salad and hot butter roti/naan',
    must: /thali|special thali|delux thali/i,
    forbid: /pasta|sandwich|noodles|chowmein|chowmin|cold coffee|maggi|pakoda/i,
    strictRule: 'Focus strictly on Special Thali and Delux Thali. Do NOT mention pasta, sandwiches, noodles, cold coffee, maggi, or pakoda.',
    personas: [
      'a family traveller on Radhakund Road Chhatikara who ordered Special Thali and Delux Thali and loved how complete and fresh every item tasted',
    ],
    buyerLines: ['You ordered Special Thali and Delux Thali here.'],
    openers: ['start with ordering the Special Thali or Delux Thali at Shivay Restaurant on Radhakund Road'],
    middleFlows: ['highlight how fresh and filling the thali was with Shahi/Matar Paneer, Dal Makhani or Dal Tadka, Jeera Rice, Raita and hot Butter Roti/Naan'],
    seoKeywords: ['best Special Thali and Paneer dishes on Radhakund Road', 'Shivay Restaurant Chhatikara Radhakund Road', 'best pure veg restaurant on Radhakund Road Chhatikara'],
  },
  'Paneer Dishes': {
    id: 'chip_paneer',
    text: 'rich pure-veg Paneer main course dishes like Shahi Paneer, Kadai Paneer, Paneer Butter Masala, Paneer Lababdar, Tawa Paneer and Paneer Handi',
    must: /paneer|shahi paneer|kadai paneer|lababdar|butter masala|tawa paneer|paneer handi|palak paneer/i,
    forbid: /pasta|sandwich|noodles|chowmein|chowmin|cold coffee|maggi|pakoda|biryani/i,
    strictRule: 'Focus strictly on Paneer Main Course dishes (Shahi Paneer, Kadai Paneer, Paneer Butter Masala, Paneer Lababdar, Tawa Paneer, Paneer Handi, Palak Paneer, Paneer Bhurji). Do NOT mention pasta, sandwiches, noodles, cold coffee, maggi, pakoda, or biryani.',
    personas: [
      'a family diner in Chhatikara who ordered Kadai Paneer, Paneer Lababdar and Paneer Butter Masala with Butter Naan and loved the soft paneer and rich gravy',
    ],
    buyerLines: ['You ordered Kadai Paneer, Shahi Paneer and Paneer Lababdar here.'],
    openers: ['start with ordering Kadai Paneer, Shahi Paneer or Paneer Lababdar at Shivay Restaurant'],
    middleFlows: ['highlight the soft fresh paneer and rich spiced gravy in Kadai Paneer, Paneer Butter Masala and Tawa Paneer'],
    seoKeywords: ['best Special Thali and Paneer dishes on Radhakund Road', 'Shivay Restaurant Chhatikara Radhakund Road', 'pure vegetarian family restaurant in Ral Chhatikara'],
  },
  'Dal & Veg Sabji': {
    id: 'chip_dal_veg',
    text: 'homestyle Dal Makhani, Special Dal Tadka, Kaju Curry, Malai Kofta, Methi Matar Malai, Sev Tamatar, Sev Bhaji, Dum Aloo and Veg Kolhapuri',
    must: /dal makhani|dal tadka|dal fry|kaju curry|malai kofta|methi matar|sev tamatar|sev bhaji|dum aloo|veg kolhapuri|dal|sabji/i,
    forbid: /pasta|sandwich|noodles|chowmein|chowmin|cold coffee|maggi|pakoda|biryani/i,
    strictRule: 'Focus strictly on Dal and Veg Sabji (Dal Makhani, Special Dal Tadka, Kaju Curry, Malai Kofta, Methi Matar Malai, Sev Tamatar, Sev Bhaji, Dum Aloo, Veg Kolhapuri). Do NOT mention pasta, sandwiches, noodles, cold coffee, maggi, pakoda, or biryani.',
    personas: [
      'a family diner on Radhakund Road who loved the creamy Dal Makhani, Special Dal Tadka, Kaju Curry and Malai Kofta',
    ],
    buyerLines: ['You ordered Dal Makhani, Special Dal Tadka and Malai Kofta / Kaju Curry here.'],
    openers: ['start with ordering Dal Makhani, Dal Tadka or veg sabji at Shivay Restaurant Chhatikara'],
    middleFlows: ['mention the rich homestyle taste of Dal Makhani, Special Dal Tadka, Sev Bhaji and Malai Kofta served hot'],
    seoKeywords: ['Dal Makhani and Butter Naan in Chhatikara Ral', 'Shivay Restaurant Chhatikara Radhakund Road', 'best pure veg restaurant on Radhakund Road Chhatikara'],
  },
  'Soya Chaap': {
    id: 'chip_chaap',
    text: 'smoky Tawa Chaap, Tandoori Malai Chaap, Afghani Chaap, Amritsari Chaap, Achari Chaap, Podina Chaap, Keema Chaap and Kadai/Lababdar Chaap',
    must: /chaap|malai chaap|afghani chaap|tawa chaap|tandoori chaap|achari chaap|keema chaap|kadai chaap/i,
    forbid: /pasta|sandwich|noodles|cold coffee|maggi|pakoda|biryani|paratha/i,
    strictRule: 'Focus strictly on Soya Chaap dishes (Tawa Chaap, Tandoori Malai/Afghani/Amritsari/Achari/Podina/Keema Chaap, Kadai/Lababdar Chaap). Do NOT mention pasta, sandwiches, noodles, cold coffee, maggi, pakoda, biryani, or parathas.',
    personas: [
      'a chaap lover in Chhatikara who ordered Tandoori Malai Chaap, Afghani Chaap and Tawa Chaap and loved the smoky juicy taste',
    ],
    buyerLines: ['You ordered Tandoori Malai Chaap, Afghani Chaap and Tawa Chaap here.'],
    openers: ['start with ordering Tandoori Malai Chaap or Afghani Chaap at Shivay Restaurant'],
    middleFlows: ['highlight the smoky tandoor flavour, soft texture and rich masala on Malai, Afghani and Tawa Chaap'],
    seoKeywords: ['best Soya Chaap and Paneer Tikka in Chhatikara', 'Shivay Restaurant Chhatikara Radhakund Road'],
  },
  'Paneer & Mushroom Tikka': {
    id: 'chip_tikka',
    text: 'smoky Paneer Tikka (Malai, Achari, Lemon, Amritsari, Podina, Hariyali) and Mushroom Tikka',
    must: /paneer tikka|mushroom tikka|malai tikka|achari tikka|hariyali tikka|lemon tikka|tikka/i,
    forbid: /pasta|sandwich|noodles|cold coffee|maggi|pakoda|biryani|paratha/i,
    strictRule: 'Focus strictly on Paneer Tikka varieties and Mushroom Tikka. Do NOT mention pasta, sandwiches, noodles, cold coffee, maggi, pakoda, biryani, or parathas.',
    personas: [
      'a starter lover on Radhakund Road who enjoyed smoky Paneer Malai Tikka, Achari Paneer Tikka and Mushroom Tikka right off the tandoor',
    ],
    buyerLines: ['You ordered Paneer Malai Tikka, Achari Tikka and Mushroom Tikka here.'],
    openers: ['start with ordering Paneer Tikka or Mushroom Tikka at Shivay Restaurant Chhatikara'],
    middleFlows: ['highlight the soft charred paneer, smoky marination and fresh chutney with Paneer Tikka and Mushroom Tikka'],
    seoKeywords: ['best Soya Chaap and Paneer Tikka in Chhatikara', 'Shivay Restaurant Chhatikara Radhakund Road'],
  },
  'Veg Biryani & Pulao': {
    id: 'chip_biryani',
    text: 'fragrant pure-veg Special Veg Biryani, Dum Biryani, Hyderabadi Biryani, Paneer Pulao, Matar Pulao and Jeera Rice',
    must: /biryani|dum biryani|hyderabadi biryani|pulao|pulav|jeera rice|singapuri rice/i,
    forbid: /pasta|sandwich|noodles|cold coffee|maggi|pakoda|paratha/i,
    strictRule: 'Focus strictly on Veg Biryani (Special, Dum, Hyderabadi) and Pulao/Rice dishes. Do NOT mention pasta, sandwiches, noodles, cold coffee, maggi, pakoda, or parathas.',
    personas: [
      'a pure-veg biryani lover on Radhakund Road who ordered Dum Biryani, Hyderabadi Veg Biryani and Paneer Pulao here',
    ],
    buyerLines: ['You ordered Special Veg Biryani / Dum Biryani and Paneer Pulao here.'],
    openers: ['start with ordering Veg Dum Biryani or Hyderabadi Veg Biryani at Shivay Restaurant'],
    middleFlows: ['mention the fragrant basmati rice, balanced spices and fresh veggies in their Veg Biryani and Pulao'],
    seoKeywords: ['best Veg Biryani and Pulao near Chhatikara Ral', 'Shivay Restaurant Chhatikara Radhakund Road'],
  },
  'Chinese & Noodles': {
    id: 'chip_chinese',
    text: 'crispy Chilli Paneer, Chilli Chaap, Veg/Paneer Manchurian, Crispy Corn, Honey Chilli Potato, Hakka Noodles, Veg/Paneer Chowmein and Veg Fried Rice',
    must: /chilli paneer|chilli chaap|manchurian|crispy corn|honey chilli|chilli potato|chowmein|chowmin|hakka noodles|noodles|fried rice|chinese/i,
    forbid: /thali|paratha|biryani|pasta|sandwich|cold coffee|pakoda/i,
    strictRule: 'Focus strictly on pure-veg Chinese dishes and Noodles (Chilli Paneer, Chilli Chaap, Manchurian, Crispy Corn, Honey Chilli Potato, Hakka Noodles, Chowmein, Veg Fried Rice). Do NOT mention thali, parathas, biryani, pasta, sandwiches, cold coffee, or pakoda.',
    personas: [
      'a group of friends in Chhatikara sharing Chilli Paneer, Honey Chilli Potato, Veg Manchurian and Hakka Noodles',
    ],
    buyerLines: ['You ordered Chilli Paneer, Honey Chilli Potato, Veg Manchurian and Hakka Noodles here.'],
    openers: ['start with ordering Chilli Paneer, Honey Chilli Potato or Hakka Noodles at Shivay Restaurant'],
    middleFlows: ['highlight the crunchy Honey Chilli Potato / Crispy Corn and smoky wok-tossed Hakka Noodles and Veg Manchurian'],
    seoKeywords: ['pure veg Chinese and Hakka Noodles in Chhatikara', 'Shivay Restaurant Chhatikara Radhakund Road'],
  },
  'Pasta & Sandwiches': {
    id: 'chip_conti',
    text: 'creamy White, Red & Pink Sauce Pasta and crispy Bombay Cheese Grilled Sandwich, Cheese Grilled Sandwich & Paneer Sandwich',
    must: /pasta|white sauce|red sauce|pink sauce|sandwich|bombay cheese|grilled sandwich/i,
    forbid: /thali|paratha|biryani|dal makhani|chaap|pakoda/i,
    strictRule: 'Focus strictly on Pasta (White/Red/Pink Sauce) and Sandwiches (Veg, Cheese Grilled, Bombay Cheese Grilled, Paneer Sandwich). Do NOT mention thali, parathas, biryani, dal makhani, chaap, or pakoda.',
    personas: [
      'a young diner on Radhakund Road who loved the creamy White/Pink Sauce Pasta and crisp Bombay Cheese Grilled Sandwich',
    ],
    buyerLines: ['You ordered White Sauce / Pink Sauce Pasta and Bombay Cheese Grilled Sandwich here.'],
    openers: ['start with ordering White/Pink Sauce Pasta or Grilled Sandwich at Shivay Restaurant'],
    middleFlows: ['mention the rich creamy pasta sauce and golden crisp cheese-loaded Bombay Grilled Sandwich'],
    seoKeywords: ['pure veg Pasta and Grilled Sandwich on Radhakund Road', 'Shivay Restaurant Chhatikara Radhakund Road'],
  },
  'Paratha Breakfast': {
    id: 'chip_breakfast',
    text: 'hot morning Aloo, Paneer, Aloo Pyaj, Gobhi, Mix and Mooli Parathas served with fresh dahi and pickle',
    must: /paratha|aloo paratha|paneer paratha|gobhi paratha|mix paratha|mooli paratha|breakfast|dahi|pickle/i,
    forbid: /pasta|noodles|chowmein|biryani|manchurian|chaap/i,
    strictRule: 'Focus strictly on Breakfast Parathas (Aloo, Paneer, Aloo Pyaj, Gobhi, Mix, Mooli Paratha with Dahi & Pickle). Do NOT mention pasta, noodles, biryani, manchurian, or chaap.',
    personas: [
      'a morning traveller on Radhakund Road Chhatikara who stopped for hot Aloo Paratha and Paneer Paratha with dahi and pickle',
    ],
    buyerLines: ['You had hot Aloo Paratha and Paneer Paratha with dahi and pickle for breakfast here.'],
    openers: ['start with stopping for hot Aloo and Paneer Paratha breakfast at Shivay Restaurant'],
    middleFlows: ['highlight the generous stuffing, crisp golden paratha and fresh dahi-pickle served hot'],
    seoKeywords: ['fresh Paratha breakfast on Radhakund Road Chhatikara', 'Shivay Restaurant Chhatikara Radhakund Road'],
  },
  'Pakoda, Maggi & Fries': {
    id: 'chip_snacks',
    text: 'crispy Paneer Pakoda, Mix & Pyaj Pakoda, Aloo Chaat, Peri Peri French Fries and hot Masala Maggi',
    must: /pakoda|paneer pakoda|pyaj pakoda|mix pakoda|aloo chaat|maggi|fries|peri peri/i,
    forbid: /thali|biryani|pasta|dal makhani|chaap/i,
    strictRule: 'Focus strictly on Quick Snacks (Paneer/Mix/Pyaj Pakoda, Aloo Chaat, Peri Peri French Fries, Masala/Plain Maggi). Do NOT mention thali, biryani, pasta, dal makhani, or chaap.',
    personas: [
      'an evening snacker on Radhakund Road enjoying hot Paneer Pakoda, Masala Maggi and Peri Peri French Fries with family',
    ],
    buyerLines: ['You ordered Paneer Pakoda, Peri Peri French Fries and Masala Maggi here.'],
    openers: ['start with grabbing hot Paneer Pakoda, Masala Maggi or Peri Peri Fries at Shivay Restaurant'],
    middleFlows: ['mention the crunchy freshly fried pakodas, spicy Peri Peri Fries and comforting hot Maggi'],
    seoKeywords: ['Shivay Restaurant Chhatikara Radhakund Road', 'freshly cooked pure veg food in Chhatikara'],
  },
  'Roti, Naan & Raita': {
    id: 'chip_breads_raita',
    text: 'hot Tandoori/Tawa Butter Roti, Missi Roti, Butter/Stuffed/Paneer Naan, Lachcha Paratha, Boondi/Pineapple/Podina Raita and Masala Papad',
    must: /roti|naan|butter naan|paneer naan|missi roti|lachcha paratha|raita|papad/i,
    forbid: /pasta|sandwich|noodles|cold coffee|maggi/i,
    strictRule: 'Focus strictly on Fresh Breads (Tandoori/Tawa Roti, Missi Roti, Butter/Stuffed/Paneer Naan, Lachcha Paratha) and Raita/Papad/Salads. Do NOT mention pasta, sandwiches, noodles, cold coffee, or maggi.',
    personas: [
      'a diner at Shivay Restaurant who loved how soft and hot the Butter Naan, Paneer Naan, Missi Roti and Boondi/Pineapple Raita arrived',
    ],
    buyerLines: ['You ordered Butter Naan, Paneer Naan, Lachcha Paratha and Boondi/Pineapple Raita here.'],
    openers: ['start with how hot and fresh the Butter Naan, Missi Roti and Raita tasted at Shivay Restaurant'],
    middleFlows: ['highlight the soft crisp tandoori breads and refreshing Boondi or Pineapple Raita served alongside'],
    seoKeywords: ['Dal Makhani and Butter Naan in Chhatikara Ral', 'Shivay Restaurant Chhatikara Radhakund Road'],
  },
  'Cold Coffee': {
    id: 'chip_cold_coffee',
    text: 'signature Cold Coffee with rich chocolate flavour, fresh creamy blend and chilled refreshing taste',
    must: /cold coffee|coffee|chocolate|creamy|chilled|refreshing/i,
    forbid: /thali|biryani|dal makhani|chaap|paratha|pakoda/i,
    strictRule: 'Focus strictly on their signature Cold Coffee (rich chocolate flavour, fresh & creamy, chilled & refreshing). Do NOT mention thali, biryani, dal makhani, chaap, parathas, or pakoda.',
    personas: [
      'a coffee lover stopping on Radhakund Road Chhatikara who tried Shivay Restaurant’s rich chocolate-drizzled creamy Cold Coffee and loved how chilled and refreshing it was',
    ],
    buyerLines: ['You tried their signature rich chocolate creamy Cold Coffee here.'],
    openers: ['start with trying the chilled creamy Cold Coffee at Shivay Restaurant on Radhakund Road'],
    middleFlows: ['highlight the rich chocolate swirl, thick creamy froth and refreshing chilled taste'],
    seoKeywords: ['best Cold Coffee and Kulhad Tea on Radhakund Road', 'Shivay Restaurant Chhatikara Radhakund Road'],
  },
  'Kulhad Tea & Lassi': {
    id: 'chip_tea_lassi',
    text: 'aromatic Kulhad Tea, Masala Tea, Hot Coffee, Sweet/Salt Lassi and Masala Chhach',
    must: /kulhad|tea|chai|masala tea|hot coffee|lassi|chhach/i,
    forbid: /thali|biryani|dal makhani|chaap|pasta|noodles/i,
    strictRule: 'Focus strictly on Kulhad Tea, Masala Tea, Hot Coffee, Sweet/Salt Lassi and Masala Chhach. Do NOT mention thali, biryani, dal makhani, chaap, pasta, or noodles.',
    personas: [
      'a traveller on Radhakund Road Chhatikara who stopped for hot Kulhad Tea, Masala Tea and thick Sweet Lassi / Masala Chhach',
    ],
    buyerLines: ['You stopped for hot Kulhad Tea and refreshing Sweet Lassi / Masala Chhach here.'],
    openers: ['start with stopping for hot Kulhad Tea or Sweet Lassi at Shivay Restaurant Chhatikara'],
    middleFlows: ['highlight the earthy aroma of Kulhad Masala Tea and thick, refreshing Lassi or Masala Chhach'],
    seoKeywords: ['best Cold Coffee and Kulhad Tea on Radhakund Road', 'Shivay Restaurant Chhatikara Radhakund Road'],
  },
  'Fresh Pure Veg Food': {
    id: 'chip_fresh_veg',
    text: '100% pure vegetarian kitchen preparing fresh hot food to order with clean hygiene and warm service',
    must: /pure veg|pure vegetarian|veg|fresh|freshly|clean|hygien|family|service/i,
  },
};

const ALL_TOPICS = [
  'location', 'thali', 'paneer_dishes', 'dal_veg_sabji', 'soya_chaap',
  'tandoori_tikka', 'biryani_pulao', 'chinese_noodles', 'pasta_sandwiches',
  'paratha_breakfast', 'snacks_maggi_pakoda', 'roti_naan_raita',
  'cold_coffee', 'kulhad_tea_lassi', 'fresh_pure_veg',
];

const SUPPORTING_TOPICS = ['location', 'fresh_pure_veg'];

const PERSONAS = [
  { id: 'radhakund_family', cls: 'upper', text: 'a family visiting Vrindavan / Radhakund Road Chhatikara who stopped at Shivay Restaurant for 100% pure vegetarian food, warm and satisfied tone' },
  { id: 'chhatikara_local', cls: 'mass', text: 'a local resident from Chhatikara / Ral Mathura, speaks plain and natural, short sentences, a little loose grammar is fine' },
  { id: 'friends_snacks', cls: 'middle', text: 'friends hanging out over Cold Coffee, Soya Chaap, Chilli Paneer, Hakka Noodles and Grilled Sandwiches, lively and genuine tone' },
  { id: 'breakfast_traveller', cls: 'middle', text: 'a morning traveller stopping on Radhakund Road for hot Aloo/Paneer Parathas and Kulhad Tea, refreshed and appreciative tone' },
  { id: 'blunt', cls: 'mass', text: 'a straightforward no-nonsense diner, few words, says only what tasted fresh and pure veg' },
];

const WRITING_STYLES = [
  'neat spelling and proper grammar',
  'casual WhatsApp-style typing, relaxed',
  'all small letters, casual typing, no capital letters',
  'simple and direct everyday typing',
];

const HINGLISH_LEVELS = [
  'mostly Hindi words, only a few English words like pure veg, Special Thali, Kadai Paneer, Dal Makhani, Soya Chaap, Cold Coffee, Kulhad Tea, Paratha, Chhatikara',
  'half Hindi, half English words',
  'Hindi grammar but many common English words mixed in',
];

const OPENERS = [
  'start with what you ordered (Special Thali, Kadai Paneer, Dal Makhani, Malai Chaap, Paneer Tikka, Veg Biryani, Hakka Noodles, Aloo Paratha or Cold Coffee)',
  'start with stopping at Shivay Restaurant on Radhakund Road in Chhatikara, Ral',
  'start with how fresh and hot the 100% pure vegetarian food tasted',
  'start in the middle of a thought, casually',
  'start with your plain verdict in your own words',
];

const MIDDLE_FLOWS = [
  'highlight the rich taste of pure-veg Special/Delux Thali, Kadai Paneer, Paneer Lababdar and Dal Makhani with hot Butter Naan',
  'mention the smoky Tandoori Malai/Afghani Chaap, Paneer Tikka, fragrant Veg Dum Biryani or crispy Chilli Paneer and Hakka Noodles',
  'describe the creamy chocolate Cold Coffee, aromatic Kulhad Tea, thick Lassi or hot morning Aloo/Paneer Parathas',
  'talk about the clean 100% pure veg kitchen that cooks every dish fresh after ordering on Radhakund Road',
];

const ENDINGS = [
  'end with a small heartfelt thanks to the Shivay Restaurant team',
  'end by recommending Shivay Restaurant to pure-veg lovers on Radhakund Road Chhatikara',
  'end by saying you will definitely stop here again on your next trip',
  'just stop naturally after your last point, no wrap-up line',
];

const BUYER_LINES = [
  'You ordered Special Thali, Kadai Paneer and Butter Naan here.',
  'You tried Tandoori Malai Chaap, Paneer Tikka and creamy Cold Coffee.',
  'You had hot Aloo Paratha, Paneer Paratha and Kulhad Tea for breakfast.',
  'You shared Chilli Paneer, Hakka Noodles and Bombay Cheese Grilled Sandwich.',
];

// Compact 20-50 word tone samples matching the permanent 3-to-6 line rule
const EXAMPLES = {
  ENGLISH: [
    'Stopped at Shivay Restaurant on Radhakund Road Chhatikara for Special Thali and Butter Naan, freshly cooked pure-veg taste and very clean.',
    'Loved the creamy chocolate Cold Coffee, Tandoori Malai Chaap and Paneer Tikka at Shivay Restaurant in Chhatikara Ral, everything came out hot and flavourful with polite service.',
    'Visited Shivay Restaurant on Radhakund Road in Ral, Chhatikara with family for dinner. Our Kadai Paneer, Dal Makhani, Veg Dum Biryani and Butter Naan were cooked fresh to order, super tasty and completely pure vegetarian.',
  ],
  HINGLISH: [
    'radhakund road chhatikara par Shivay Restaurant ki Special Thali aur Dal Makhani ekdum taza aur tasty mili.',
    'chhatikara ral me Shivay Restaurant par creamy Cold Coffee, Malai Chaap aur Chilli Paneer try kiya tha, 100% pure veg khana bilkul fresh aur garam mila.',
    'vrindavan jate waqt Radhakund Road par Shivay Restaurant ruke the family ke saath. Aloo Paratha, Paneer Paratha aur Kulhad Tea ka swad bahut badhiya laga, safai achhi hai aur khana order ke baad fresh banta hai.',
  ],
};

/* =====================================================================
   ENGINE  (Permanent 3–6 Line / 20–50 Word Rotation + Strict Alignment)
   ===================================================================== */
const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
const chance = (p) => Math.random() < p;
const shuffle = (arr) => [...arr].sort(() => Math.random() - 0.5);
const countWords = (t) => t.trim().split(/\s+/).filter(Boolean).length;

function pickWeighted(items) {
  const total = items.reduce((s, i) => s + i.w, 0);
  let r = Math.random() * total;
  for (const i of items) {
    if ((r -= i.w) <= 0) return i;
  }
  return items[0];
}

function pickModel(recentModels) {
  const flat = [];
  for (const sr of MODEL_SERIES) {
    const total = sr.variants.reduce((a, v) => a + v[1], 0);
    for (const [name, vw] of sr.variants) {
      if (recentModels.includes(name)) continue;
      flat.push({ name, series: sr.n, w: sr.w * (vw / total) });
    }
  }
  return pickWeighted(flat.length ? flat : [{ name: MODEL_SERIES[0].variants[0][0], series: MODEL_SERIES[0].n, w: 1 }]);
}

/* ---- Permanent Concise Length System (3 to 6 Lines · Strictly 20 to 50 Words) ---- */
const LENGTHS = [
  {
    w: 26,
    lines: 3,
    bucket: 'compact',
    min: 20,
    max: 27,
    rule: 'STRICTLY THREE crisp lines (2 natural sentences, 20 to 27 words total). Keep it concise and punchy.',
  },
  {
    w: 30,
    lines: 4,
    bucket: 'balanced',
    min: 28,
    max: 35,
    rule: 'FOUR neat lines (2 to 3 sentences, 28 to 35 words total). Balanced, natural and specific.',
  },
  {
    w: 26,
    lines: 5,
    bucket: 'balanced',
    min: 36,
    max: 43,
    rule: 'FIVE natural lines (3 sentences, 36 to 43 words total). Share concrete dish details concisely.',
  },
  {
    w: 18,
    lines: 6,
    bucket: 'detailed',
    min: 44,
    max: 50,
    rule: 'SIX crisp lines (3 to 4 sentences, 44 to 50 words total — NEVER exceed 50 words).',
  },
];

const SERVER_LENGTHS = [];

function chooseLength(recent, minLines = 3) {
  const history = recent.length ? recent : SERVER_LENGTHS;
  const lastEntries = history.filter((r) => r && r.lines).slice(-3);
  const lastLines = lastEntries.map((r) => r.lines);
  const lastBucket = lastEntries.length
    ? lastEntries[lastEntries.length - 1].bucket ||
      (lastEntries[lastEntries.length - 1].lines <= 3
        ? 'compact'
        : lastEntries[lastEntries.length - 1].lines <= 5
          ? 'balanced'
          : 'detailed')
    : null;

  let pool = LENGTHS.filter((x) => x.lines >= minLines);

  if (lastBucket) {
    const diffBucket = pool.filter((x) => x.bucket !== lastBucket);
    if (diffBucket.length) pool = diffBucket;
  }

  const freshLines = pool.filter((x) => !lastLines.includes(x.lines));
  if (freshLines.length) pool = freshLines;

  return pickWeighted(pool);
}

function choosePersona(recent) {
  const lastVoices = recent.map((r) => r.voice).filter(Boolean).slice(-12);
  const lastClass = recent.map((r) => r.cls).filter(Boolean).slice(-2);

  let pool = PERSONAS.filter((v) => !lastVoices.includes(v.id));
  if (lastClass.length === 2 && lastClass[0] === lastClass[1]) {
    const diffClass = pool.filter((v) => v.cls !== lastClass[1]);
    if (diffClass.length) pool = diffClass;
  }
  return pick(pool.length ? pool : PERSONAS);
}

function chooseTopic(recent) {
  const last = recent.map((r) => r.topic).filter(Boolean).slice(-12);
  const pool = ALL_TOPICS.filter((t) => !last.includes(t));
  return TOPICS[pick(pool.length ? pool : ALL_TOPICS)];
}

// Single-keyword selection only
function chosenChips(body) {
  const labels = Array.isArray(body.selectedChips) ? body.selectedChips : [];
  const valid = labels.filter((l) => typeof l === 'string' && CHIPS[l]).slice(0, 1);
  return valid.map((l) => ({ label: l, ...CHIPS[l] }));
}

function chooseFrom(list, key, recent, n = 8) {
  const last = recent.map((r) => r[key]).filter((v) => v !== undefined && v !== null).slice(-n);
  const pool = list.filter((x) => !last.includes(x));
  return pick(pool.length ? pool : list);
}

const SERVER_KWS = [];

function chooseKeyword(recent, allowedList = SEO_KEYWORDS) {
  let used = recent.map((r) => r.seo).filter(Boolean).slice(-15);
  if (!used.length) used = SERVER_KWS.slice(-15);
  const pool = allowedList.filter((k) => !used.includes(k));
  return pick(pool.length ? pool : allowedList);
}

const BANNED_OPENINGS = [
  'Great', 'Best', 'Amazing', 'Excellent', 'Highly recommend', 'Bhai', 'Superb', 'Awesome', 'The staff here',
  'Outstanding', 'Fantastic', 'Wonderful', 'Perfect', 'Must visit', 'Trust me',
];

const AI_PHRASES = /seamless|hassle[- ]free|top[- ]notch|look no further|go-to|game[- ]changer|one[- ]stop|unparalleled|exceptional|impeccable|commendable|must[- ]visit|highly recommended|hands down|truly|delighted|kudos|—|–/i;

const DANGLING = new Set([
  'to', 'aur', 'ki', 'ke', 'ka', 'se', 'me', 'mein', 'par', 'pe', 'ko', 'toh',
  'and', 'but', 'the', 'a', 'an', 'of', 'in', 'on', 'for', 'with', 'at', 'that',
  'so', 'if', 'or', 'because', 'jo', 'jab', 'agar', 'lekin', 'ya', 'jaise', 'kyunki',
]);

const HINDI_WORDS = new Set([
  'hai', 'hain', 'nahi', 'nahin', 'bahut', 'bohot', 'bhot', 'mera', 'meri', 'mere', 'mujhe', 'hume',
  'aur', 'ki', 'ke', 'ka', 'ko', 'se', 'par', 'pe', 'tha', 'thi', 'kiya', 'mila', 'mil', 'gaya', 'gayi',
  'liya', 'wala', 'wale', 'jo', 'kaafi', 'accha', 'acha', 'achha', 'sach', 'yahan', 'yaha', 'kar', 'karke', 'raha',
  'rahe', 'rahi', 'laga', 'lagi', 'bilkul', 'ekdum', 'sab', 'kuch', 'koi', 'phir', 'fir', 'bhi', 'toh', 'lekin',
  'isliye', 'abhi', 'dekh', 'dekha', 'diya', 'dikhaya', 'samjhaya', 'sahi', 'khana', 'swad', 'taza', 'aap', 'aapne',
  'paise', 'kam', 'jyada', 'zyada', 'badhiya', 'mast', 'yaar', 'mein', 'yeh', 'ye', 'woh', 'wo', 'ne', 'hu', 'hun', 'tak', 'wahan', 'sabse',
]);

const KW_STOP_WORDS = new Set([
  'shivay', 'restaurant', 'chhatikara', 'radhakund', 'road', 'ral', 'mathura', 'vrindavan',
  'pure', 'veg', 'vegetarian', 'best', 'near', 'in', 'and', 'for',
]);

/* ------------------ Memory & 120-Review Anti-Repetition ------------------ */
const HISTORY = [];
const HITS = new Map();

const openingOf = (text) => text.toLowerCase().replace(/[^a-z0-9\s]/g, '').split(/\s+/).filter(Boolean).slice(0, 3).join(' ');
const wordSet = (t) =>
  new Set(
    t
      .toLowerCase()
      .replace(/[^a-z0-9\s]/g, ' ')
      .split(/\s+/)
      .filter((w) => w.length > 2 && !KW_STOP_WORDS.has(w))
  );

function tooSimilar(text, recentOpenings) {
  const open = openingOf(text);
  if (recentOpenings.includes(open)) return true;
  const ws = wordSet(text);
  for (const h of HISTORY) {
    if (h.open === open) return true;
    if (ws.size < 7 || h.ws.size < 7) continue;
    let inter = 0;
    for (const w of ws) if (h.ws.has(w)) inter++;
    const union = ws.size + h.ws.size - inter || 1;
    if (inter / union > 0.36) return true;
  }
  return false;
}

function remember(text) {
  HISTORY.push({ open: openingOf(text), ws: wordSet(text) });
  while (HISTORY.length > HISTORY_SIZE) HISTORY.shift();
}

function rateLimited(request) {
  const ip = (request.headers.get('x-forwarded-for') || 'unknown').split(',')[0].trim();
  const now = Date.now();
  const arr = (HITS.get(ip) || []).filter((t) => now - t < 5 * 60 * 1000);
  arr.push(now);
  HITS.set(ip, arr);
  if (HITS.size > 2000) {
    for (const [k, v] of HITS) if (!v.some((t) => now - t < 5 * 60 * 1000)) HITS.delete(k);
  }
  return arr.length > 35;
}

/* ------------------ Auto-Repair & Cleaning Pipeline ------------------ */
function scrubRobotic(text) {
  const startedUpper = /^[A-Z]/.test(text);
  let t = text
    .replace(/\s*[—–]\s*/g, ', ')
    .replace(/\btruly\s+/gi, '')
    .replace(/\bseamless(ly)?\b/gi, (m, ly) => (ly ? 'smoothly' : 'smooth'))
    .replace(/\bhassle[- ]free\b/gi, 'easy')
    .replace(/\btop[- ]notch\b/gi, 'very good')
    .replace(/\bexceptional(ly)?\b/gi, (m, ly) => (ly ? 'very' : 'very good'))
    .replace(/\bimpeccabl(e|y)\b/gi, (m, e) => (e === 'y' ? 'very well' : 'very good'))
    .replace(/\bcommendable\b/gi, 'good')
    .replace(/\bunparalleled\b/gi, 'very good')
    .replace(/\bgo-to\b/gi, 'favourite')
    .replace(/\bgame[- ]changer\b/gi, 'big plus')
    .replace(/\bone[- ]stop\b/gi, 'complete')
    .replace(/\bmust[- ]visit\b/gi, 'worth visiting')
    .replace(/\bhighly recommended\b/gi, 'recommended')
    .replace(/\bhands down,?\s*/gi, '')
    .replace(/\bdelighted\b/gi, 'happy')
    .replace(/\bkudos( to)?\b/gi, (m, to) => (to ? 'thanks to' : 'thanks'));
  t = t.replace(/\s{2,}/g, ' ').replace(/\s+([.,])/g, '$1').trim();
  if (startedUpper && /^[a-z]/.test(t)) t = t[0].toUpperCase() + t.slice(1);
  return t;
}

function cleanReview(text, useFullStop) {
  let t = text
    .replace(/[*#]/g, '')
    .replace(/^["'`\s]+|["'`\s]+$/g, '')
    .replace(/\s*\n+\s*/g, ' ')
    .replace(/[—–]/g, ', ');

  if (useFullStop) {
    t = t
      .replace(/!+/g, '.')
      .replace(/\.{2,}|…/g, '.')
      .replace(/\s+([.,])/g, '$1')
      .replace(/\.(?=[A-Za-z])/g, '. ')
      .replace(/\.\s*\./g, '.')
      .replace(/,\s*\./g, '.');
  } else {
    t = t
      .replace(/!+/g, ',')
      .replace(/\.{2,}|…/g, ' ')
      .replace(/\.\s+/g, ', ')
      .replace(/\.+$/g, '');
  }

  return t
    .replace(/,\s*,/g, ',')
    .replace(/\s{2,}/g, ' ')
    .trim();
}

function fixCutOff(text) {
  let parts = text.trim().replace(/[,\-\s]+$/g, '').split(/\s+/);
  while (parts.length > 5) {
    const last = parts[parts.length - 1].toLowerCase().replace(/[^a-z]/g, '');
    if (!DANGLING.has(last)) break;
    parts.pop();
    parts = parts.join(' ').replace(/[,\-\s]+$/g, '').split(/\s+/);
  }
  return parts.join(' ');
}

function trimToLimit(text, maxWords, stillOk) {
  const m = text.match(/^([\s\S]*?)([\s\uFE0F\u200D\p{Extended_Pictographic}]*)$/u);
  const core = m ? m[1].trim() : text;
  const tail = m ? m[2].trim() : '';
  const sentences = core.split(/(?<=[.,])\s+/).filter(Boolean);

  while (countWords(sentences.join(' ')) > maxWords && sentences.length > 2) {
    let removed = false;
    for (let i = sentences.length - 1; i >= 1; i--) {
      const test = sentences.filter((_, j) => j !== i).join(' ');
      if (!stillOk(test)) continue;
      sentences.splice(i, 1);
      removed = true;
      break;
    }
    if (!removed) break;
  }
  const out = sentences.join(' ');
  return tail ? `${out} ${tail}` : out;
}

function finalizeReview(text, useFullStop) {
  const m = text.match(/^([\s\S]*?)([\s\p{Extended_Pictographic}\uFE0F\u200D]*)$/u);
  let core = (m ? m[1] : text).replace(/[,;:\-\s]+$/g, '').trim();
  const tail = (m ? m[2] : '').replace(/\s+/g, '');

  if (useFullStop) {
    if (!/\.$/.test(core)) core += '.';
  } else {
    core = core.replace(/\.+$/g, '').trim();
  }
  return tail ? `${core} ${tail}` : core;
}

function looksCutOff(text) {
  const last = text.split(/\s+/).pop().toLowerCase().replace(/[^a-z]/g, '');
  return DANGLING.has(last) || /[,\-]$/.test(text.trim());
}

function hindiCount(text) {
  return text.toLowerCase().replace(/[^a-z\s]/g, ' ').split(/\s+/).filter((w) => HINDI_WORDS.has(w)).length;
}

function languageOk(text, language, words) {
  const h = hindiCount(text);
  if (language === 'HINGLISH') return h >= Math.max(2, Math.floor(words * 0.18));
  return h <= 2;
}

function startsBanned(text) {
  const t = text.trim().toLowerCase();
  return BANNED_OPENINGS.some((b) => t.startsWith(b.toLowerCase()));
}

/* ------------------ Compressed Prompt Builder (Strictly 3-6 Lines / 20-50 Words) ------------------ */
function buildPrompt(body, recent) {
  const language = body.language === 'HINGLISH' ? 'HINGLISH' : 'ENGLISH';
  const businessName = String(body.businessName || 'Shivay Restaurant').slice(0, 120);
  const category = String(body.category || '100% PURE VEGETARIAN FAMILY RESTAURANT IN CHHATIKARA').slice(0, 200);
  const description = String(
    body.description ||
      '100% Pure Vegetarian family restaurant at Chhatikara, Radhakund Road, Ral serving freshly prepared Special Thali, Delux Thali, Paneer dishes (Shahi, Kadai, Lababdar, Butter Masala, Tawa), Dal Makhani, Dal Tadka, Kaju Curry, Malai Kofta, Tandoori & Tawa Soya Chaap, Paneer & Mushroom Tikka, Veg Biryani & Pulao, Chinese & Hakka Noodles, Pasta & Grilled Sandwiches, Paratha Breakfast, Pakoda, Maggi, Peri Peri Fries, Kulhad Tea, Lassi and rich chocolate creamy Cold Coffee.'
  ).slice(0, 600);
  const city = String(body.city || 'Chhatikara, Radhakund Road, Ral').slice(0, 120);

  const recentModels = recent.map((r) => r.model).filter(Boolean).slice(-6);
  const chips = chosenChips(body);
  const activeChip = chips[0] || null;
  const isStrictChip = Boolean(activeChip && activeChip.strictRule);

  const length = chooseLength(recent, 3);
  const isDetailed = length.bucket === 'detailed';

  const picked = !isStrictChip && chance(0.55) ? pickModel(recentModels) : null;
  const model = picked ? picked.name : null;

  const persona = isStrictChip
    ? { id: `chip_${activeChip.id}`, cls: 'middle', text: pick(activeChip.personas) }
    : choosePersona(recent);

  const primaryTopic = activeChip
    ? { id: activeChip.id, text: activeChip.text, must: activeChip.must, forbid: activeChip.forbid || null }
    : chooseTopic(recent);
  const extraChips = [];

  let bonusTopic = null;
  if (length.lines >= 5 && (isDetailed || chance(0.55))) {
    const bonusPool = isStrictChip ? SUPPORTING_TOPICS : ALL_TOPICS;
    const recentTopics = recent.map((r) => r.topic).filter(Boolean).slice(-12);
    const freshPool = bonusPool.filter((t) => t !== primaryTopic.id && !recentTopics.includes(t));
    const candidateKey = pick(freshPool.length ? freshPool : bonusPool.filter((t) => t !== primaryTopic.id));
    if (candidateKey && TOPICS[candidateKey]) bonusTopic = TOPICS[candidateKey];
  }

  const opener = isStrictChip
    ? pick(activeChip.openers)
    : chooseFrom(OPENERS, 'opener', recent, 9);
  const middleFlow = isStrictChip
    ? pick(activeChip.middleFlows)
    : chooseFrom(MIDDLE_FLOWS, 'mid', recent, 5);
  const ending = chooseFrom(ENDINGS, 'ending', recent, 5);

  const hasSpellingSlip = chance(0.10);
  const style = hasSpellingSlip
    ? 'casual WhatsApp typing with 1 or 2 natural human spelling slips (like real diners typing fast on phone)'
    : pick(WRITING_STYLES);
  const useFullStop = chance(0.80);
  const hinglishLevel = pick(HINGLISH_LEVELS);
  const buyerLine = isStrictChip
    ? pick(activeChip.buyerLines) + ' '
    : chance(0.5)
      ? pick(BUYER_LINES) + ' '
      : '';

  const mentionName = chance(0.45);
  const mentionStaff = false;
  const useEmoji = chance(0.08);

  const seo = chooseKeyword(recent, isStrictChip ? activeChip.seoKeywords : SEO_KEYWORDS);
  const kwPlacement = pick(KEYWORD_PLACEMENTS);

  const languageBlock =
    language === 'HINGLISH'
      ? `LANGUAGE: HINGLISH = Hindi sentences typed in Roman/English letters like a Mathura / Vrindavan / Chhatikara diner on WhatsApp. Level: ${hinglishLevel}. Hindi grammar (hai, tha, kiya, mila, nahi, bahut, aur, ke liye). Dish/menu/SEO words can stay in English. Never write a full English sentence. No Devanagari.`
      : `LANGUAGE: Simple natural Indian English. Do not use Hindi words.`;

  const examples = shuffle(EXAMPLES[language]).map((e) => `- ${e}`).join('\n');

  const punctuationRule = useFullStop
    ? `- FULL STOPS: End every sentence with a full stop (.) and end the review with a full stop (.). No exclamation marks or dashes.`
    : `- NO FULL STOPS: Do NOT use a full stop (.) anywhere. Use commas, "aur"/"and", or natural flow.`;

  const prompt = `${languageBlock}

You are ${persona.text}. ${buyerLine}You ate at this ${SHOP_WORD} for ${isStrictChip ? activeChip.text : PRODUCT_WORD} and are writing a Google Maps review.
Business: ${businessName} (${city}) | ${category}
About: ${description}

Tone samples (feel only, never copy words/structure):
${examples}

THIS REVIEW:
- TARGET LENGTH (CRITICAL — DO NOT EXCEED 50 WORDS): ${length.rule} Stay strictly between ${length.min} and ${length.max} words (overall hard limit: 20 to 50 words max).
- Main topic: ${primaryTopic.text}.
${isStrictChip ? `- STRICT MENU BOUNDARY: ${activeChip.strictRule}` : ''}
${bonusTopic ? `- Also weave in a brief natural mention of ${bonusTopic.text}.` : '- Keep it focused strictly on the main topic.'}
- Style: ${style}.
- Opening: ${opener}.
${length.lines >= 4 ? `- Middle flow: ${middleFlow}.` : ''}
- Ending: ${ending}.
- SEO KEYWORD (MANDATORY): Naturally include the phrase "${seo}" ${kwPlacement}.
${mentionName ? `- Mention "Shivay Restaurant" once naturally.` : '- Do not repeat the full restaurant name.'}
${model ? `- You may mention ${model}.` : ''}
${mentionStaff ? `- Mention "${OWNER_NAME}" once naturally.` : '- Do not invent any person name.'}
${useEmoji ? '- One emoji at the very end is allowed.' : '- No emojis.'}

RULES:
- ONE single paragraph. No line breaks, bullets, or title.
${punctuationRule}
- Never start with: ${BANNED_OPENINGS.join(', ')}.
- Sound like a real human diner praising from the heart, not an ad. No hashtags, slogans, keyword stuffing, or heavy marketing words.
- 100% PURE VEG ACCURACY: Shivay Restaurant is STRICTLY 100% PURE VEGETARIAN. NEVER mention chicken, mutton, egg, fish, meat, pizza, burger, or dosa. Only mention dishes from Shivay Restaurant's verified menu.
- No fake facts: no other restaurant names, no exact rupee menu prices (like ₹250, ₹180, ₹90), no fake discount percentages, no technical jargon like NFC payment.
- Complete thought only. Output ONLY the review text.`;

  return { prompt, length, persona, topic: primaryTopic, extraChips, opener, middleFlow, ending, seo, model, language, useFullStop };
}

async function callGemini(apiKey, payload, signal) {
  const res = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent?key=${apiKey}`,
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
      signal,
    }
  );
  const data = await res.json();
  return { res, data };
}

/* ------------------ Single-Shot Attempt + Auto-Repair (Hard 20–50 Word Cap) ------------------ */
async function attempt(apiKey, body, recent, signal, strict = true) {
  const built = buildPrompt(body, recent);
  const { prompt, length, persona, topic, extraChips, opener, middleFlow, ending, seo, model, language, useFullStop } = built;

  const payload = {
    contents: [{ role: 'user', parts: [{ text: `Write the review for ${body.businessName || 'Shivay Restaurant'} now.` }] }],
    systemInstruction: { parts: [{ text: prompt }] },
    generationConfig: {
      temperature: 1.0,
      topP: 0.95,
      maxOutputTokens: MAX_OUTPUT_TOKENS,
    },
  };

  try {
    const { res, data } = await callGemini(apiKey, payload, signal);
    if (!res.ok) return { ok: false, error: data?.error?.message || 'Gemini API request failed.' };

    const candidate = data.candidates?.[0];
    const parts = candidate?.content?.parts || [];
    const raw = parts.filter((p) => !p.thought).map((p) => p.text || '').join('');
    const usage = data.usageMetadata;

    if (!raw.trim()) return { ok: false, error: 'Empty response from Gemini.' };
    if (candidate?.finishReason === 'MAX_TOKENS') return { ok: false, error: 'Response was cut off.' };

    let review = scrubRobotic(raw);
    review = fixCutOff(cleanReview(review, useFullStop));
    if (looksCutOff(review)) return { ok: false, error: 'Review ended mid-sentence.' };

    const stillOk = (t) => topic.must.test(t) && extraChips.every((c) => c.must.test(t));

    let words = countWords(review);
    const hardCap = Math.min(50, length.max + 2);
    if (words > hardCap) {
      review = trimToLimit(review, Math.min(50, length.max), stillOk);
      words = countWords(review);
    }

    review = finalizeReview(review, useFullStop);
    words = countWords(review);

    const maxAllowed = strict ? Math.min(50, length.max + 2) : 52;
    const minAllowed = strict ? Math.max(20, length.min - 2) : 18;

    if (words > maxAllowed) return { ok: false, error: 'Review too long (max 50 words).' };
    if (words < minAllowed) return { ok: false, error: 'Review too short (min 20 words).' };
    if (/[\u0900-\u097F]/.test(review)) return { ok: false, error: 'Devanagari used.' };
    if (AI_PHRASES.test(review)) return { ok: false, error: 'Robotic phrase used.' };
    if (startsBanned(review)) return { ok: false, error: 'Banned opening used.' };
    if (!languageOk(review, language, words)) return { ok: false, error: 'Wrong language style.' };
    if (!topic.must.test(review)) return { ok: false, error: 'Review missed the selected topic.' };
    if (topic.forbid && topic.forbid.test(review)) return { ok: false, error: 'Review mentioned an unrelated dish.' };
    if (/\b(chicken|mutton|egg|eggs|fish|meat|non[- ]veg|pizza|burger|dosa|nfc)\b/i.test(review)) {
      return { ok: false, error: 'Mentioned non-veg or non-menu item.' };
    }
    if (extraChips.some((c) => !c.must.test(review))) return { ok: false, error: 'Review missed a selected keyword.' };

    const recentOpenings = recent.map((r) => r.open).filter(Boolean);
    if (tooSimilar(review, recentOpenings)) return { ok: false, error: 'Too similar to an earlier review.' };

    return {
      ok: true,
      review,
      usage,
      meta: {
        lines: length.lines,
        bucket: length.bucket,
        voice: persona.id,
        cls: persona.cls,
        topic: topic.id,
        opener,
        mid: middleFlow,
        ending,
        seo,
        model: model || null,
        open: openingOf(review),
      },
    };
  } catch (e) {
    return {
      ok: false,
      error: e?.name === 'AbortError' ? 'Request timed out.' : e?.message || 'Request failed.',
    };
  }
}

export async function POST(request) {
  try {
    const body = await request.json();
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      return NextResponse.json({ error: 'API Key not configured.' }, { status: 500 });
    }
    if (rateLimited(request)) {
      return NextResponse.json({ error: 'Too many requests. Please wait a minute.' }, { status: 429 });
    }

    const recent = (Array.isArray(body.recentLengths) ? body.recentLengths : [])
      .filter((r) => r && typeof r === 'object')
      .slice(-RECENT_WINDOW);

    let lastError = 'Failed to generate review draft.';

    for (let round = 0; round < MAX_ROUNDS; round++) {
      const strict = round === 0;
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), CALL_TIMEOUT_MS);

      const result = await attempt(apiKey, body, recent, controller.signal, strict);
      clearTimeout(timer);

      if (result.ok) {
        remember(result.review);
        SERVER_KWS.push(result.meta.seo);
        while (SERVER_KWS.length > SEO_KEYWORDS.length) SERVER_KWS.shift();
        SERVER_LENGTHS.push({ lines: result.meta.lines, bucket: result.meta.bucket });
        while (SERVER_LENGTHS.length > RECENT_WINDOW) SERVER_LENGTHS.shift();

        if (result.usage) {
          console.log(
            `[API Cost] ${MODEL} | In: ${result.usage.promptTokenCount} | Out: ${result.usage.candidatesTokenCount} | Total: ${result.usage.totalTokenCount}`
          );
        }
        return NextResponse.json({ review: result.review, meta: result.meta });
      }
      lastError = result.error;
    }

    throw new Error(lastError);
  } catch (error) {
    console.error('API Review Generation Error:', error);
    return NextResponse.json(
      { error: error.message || 'Failed to generate review draft.' },
      { status: 500 }
    );
  }
}
