const fs = require('fs');
let content = fs.readFileSync('src/App.tsx', 'utf-8');

const regex = /const sidesDessertsItems = \[[\s\S]*?\];\s*const drinksItems = \[[\s\S]*?\];/m;

const newSidesAndDrinks = `const sidesDessertsItems = [
    { id: 'masa', name: 'Golden Masa', available: true, image: 'https://raw.githubusercontent.com/Abdulkoko-10/Snubak-Foods/Abdulkoko-10-public/public/masa/masa_101.jpg' },
    { id: 'popcorn', name: 'Caramel Popcorn', available: true, image: 'https://raw.githubusercontent.com/Abdulkoko-10/Snubak-Foods/Abdulkoko-10-public/public/popcorn/popcorn_101.jpg' },
    { id: 'appleSoup', name: 'Stewed Apple Essence Soup', available: false },
    { id: 'garlicVeg', name: 'Garlic Oil Vegetables', available: false },
    { id: 'fragrantRice', name: 'Fragrant Rice', available: false },
    { id: 'braisedEgg', name: 'Braised Egg', available: false },
    { id: 'celestialBun', name: 'Celestial Bun', available: false },
    { id: 'phoenixClouds', name: 'Phoenix Among The Clouds', available: false },
    { id: 'jadeFeathers', name: 'Jade Feathers', available: false },
    { id: 'crimsonFeathers', name: 'Crimson Feathers', available: false },
    { id: 'mrRobert', name: 'Mr. Robert', available: false },
    { id: 'jiangGong', name: 'Jiang Gong', available: false },
    { id: 'luckyStar', name: 'Lucky Star', available: false },
    { id: 'lemongrassMist', name: 'Lemongrass Pandan Mist', available: false },
    { id: 'iLoveYou', name: 'I Love You', available: false },
    { id: 'icecream', name: 'Artisan Ice Cream', available: true, image: 'https://raw.githubusercontent.com/Abdulkoko-10/Snubak-Foods/Abdulkoko-10-public/public/icecream/icecream_080.jpg' }
  ];

  const drinksItems = [
    { id: 'chineseTea', name: 'Chinese Tea', available: false },
    { id: 'teh', name: 'Teh', available: false },
    { id: 'teho', name: 'Teh O\\'', available: false },
    { id: 'tehc', name: 'Teh C\\'', available: false },
    { id: 'tehTarik', name: 'Teh Tarik', available: false },
    { id: 'kopi', name: 'Kopi', available: false },
    { id: 'kopio', name: 'Kopi O\\'', available: false },
    { id: 'kopic', name: 'Kopi C\\'', available: false },
    { id: 'milo', name: 'Milo', available: false },
    { id: 'lemon', name: 'Lemon', available: false },
    { id: 'lemonTea', name: 'Lemon Tea', available: false },
    { id: 'honeyLemon', name: 'Honey Lemon', available: false },
    { id: 'softDrinks', name: 'Soft Drinks', available: false },
    { id: 'loHanGuo', name: 'Lo Han Guo', available: false },
    { id: 'sagoMilkTea', name: 'Signature Sago Milk Tea', available: false },
    { id: 'roseSagoMilkTea', name: 'Rose Blossom Sago Milk Tea', available: false }
  ];`;

content = content.replace(regex, newSidesAndDrinks);
fs.writeFileSync('src/App.tsx', content, 'utf-8');
console.log("Updated App.tsx");
