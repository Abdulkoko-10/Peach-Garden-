const fs = require('fs');
let content = fs.readFileSync('src/components/KnifeNavbar.tsx', 'utf-8');

const regex = /export const categories = \[[\s\S]*?\];\s*interface KnifeNavbarProps \{/m;

const newCode = `export const categories = [
  { name: 'All', langKey: 'catAll', icon: Leaf, subItems: [] },
  { name: 'Roasted Herbal Duck', langKey: 'catDuck', icon: ConciergeBell, subItems: [
    { name: 'Peking Duck', langKey: 'shawarma', id: 'shawarma' },
    { name: 'Roasted Herbal Duck Rice', langKey: 'duckRice', id: 'duckRice' },
    { name: 'Roasted Herbal Drumstick Duck Rice', langKey: 'drumstickDuckRice', id: 'drumstickDuckRice' },
    { name: 'Roasted Herbal Duck Noodles', langKey: 'duckNoodles', id: 'duckNoodles' },
    { name: 'Roasted Herbal Drumstick Duck Noodles', langKey: 'drumstickDuckNoodles', id: 'drumstickDuckNoodles' },
    { name: 'Roasted Herbal Duck', langKey: 'duck', id: 'duck' }
  ] },
  { name: 'Chicken', langKey: 'catChicken', icon: UtensilsCrossed, subItems: [
    { name: 'Golden Phoenix Chicken Rice', langKey: 'phoenixChickenRice', id: 'phoenixChickenRice' },
    { name: 'Ancient Roasted Chicken Rice', langKey: 'ancientChickenRice', id: 'ancientChickenRice' },
    { name: 'Ancient Roasted Chicken', langKey: 'ancientChicken', id: 'ancientChicken' }
  ] },
  { name: 'Noodles', langKey: 'catNoodles', icon: UtensilsCrossed, subItems: [
    { name: 'Peach Garden Flamed Noodles', langKey: 'flamedNoodles', id: 'flamedNoodles' },
    { name: 'Duck Egg River Noodles', langKey: 'duckEggRiverNoodles', id: 'duckEggRiverNoodles' },
    { name: 'Curry Stream Noodles', langKey: 'curryStreamNoodles', id: 'curryStreamNoodles' },
    { name: 'Warrior Noodles', langKey: 'warriorNoodles', id: 'warriorNoodles' },
  ] },
  { name: 'Sides & Desserts', langKey: 'catSidesDesserts', icon: Croissant, subItems: [
    { name: 'Golden Masa', langKey: 'masa', id: 'masa' },
    { name: 'Caramel Popcorn', langKey: 'popcorn', id: 'popcorn' },
    { name: 'Stewed Apple Essence Soup', langKey: 'appleSoup', id: 'appleSoup' },
    { name: 'Garlic Oil Vegetables', langKey: 'garlicVeg', id: 'garlicVeg' },
    { name: 'Fragrant Rice', langKey: 'fragrantRice', id: 'fragrantRice' },
    { name: 'Braised Egg', langKey: 'braisedEgg', id: 'braisedEgg' },
    { name: 'Celestial Bun', langKey: 'celestialBun', id: 'celestialBun' },
    { name: 'Phoenix Among The Clouds', langKey: 'phoenixClouds', id: 'phoenixClouds' },
    { name: 'Jade Feathers', langKey: 'jadeFeathers', id: 'jadeFeathers' },
    { name: 'Crimson Feathers', langKey: 'crimsonFeathers', id: 'crimsonFeathers' },
    { name: 'Mr. Robert', langKey: 'mrRobert', id: 'mrRobert' },
    { name: 'Jiang Gong', langKey: 'jiangGong', id: 'jiangGong' },
    { name: 'Lucky Star', langKey: 'luckyStar', id: 'luckyStar' },
    { name: 'Lemongrass Pandan Mist', langKey: 'lemongrassMist', id: 'lemongrassMist' },
    { name: 'I Love You', langKey: 'iLoveYou', id: 'iLoveYou' },
    { name: 'Artisan Ice Cream', langKey: 'icecream', id: 'icecream' },
  ] },
  { name: 'Drinks', langKey: 'catDrinks', icon: CupSoda, subItems: [
    { name: 'Chinese Tea', langKey: 'chineseTea', id: 'chineseTea' },
    { name: 'Teh', langKey: 'teh', id: 'teh' },
    { name: 'Teh O\\'', langKey: 'teho', id: 'teho' },
    { name: 'Teh C\\'', langKey: 'tehc', id: 'tehc' },
    { name: 'Teh Tarik', langKey: 'tehTarik', id: 'tehTarik' },
    { name: 'Kopi', langKey: 'kopi', id: 'kopi' },
    { name: 'Kopi O\\'', langKey: 'kopio', id: 'kopio' },
    { name: 'Kopi C\\'', langKey: 'kopic', id: 'kopic' },
    { name: 'Milo', langKey: 'milo', id: 'milo' },
    { name: 'Lemon', langKey: 'lemon', id: 'lemon' },
    { name: 'Lemon Tea', langKey: 'lemonTea', id: 'lemonTea' },
    { name: 'Honey Lemon', langKey: 'honeyLemon', id: 'honeyLemon' },
    { name: 'Soft Drinks', langKey: 'softDrinks', id: 'softDrinks' },
    { name: 'Lo Han Guo', langKey: 'loHanGuo', id: 'loHanGuo' },
    { name: 'Signature Sago Milk Tea', langKey: 'sagoMilkTea', id: 'sagoMilkTea' },
    { name: 'Rose Blossom Sago Milk Tea', langKey: 'roseSagoMilkTea', id: 'roseSagoMilkTea' },
  ] }
];

interface KnifeNavbarProps {`;

if (regex.test(content)) {
  content = content.replace(regex, newCode);
  fs.writeFileSync('src/components/KnifeNavbar.tsx', content, 'utf-8');
  console.log("Updated KnifeNavbar successfully");
} else {
  console.log("Regex not matched");
}
