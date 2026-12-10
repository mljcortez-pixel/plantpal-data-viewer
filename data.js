const menu = [
  { item: "Burger", price: 80, sold: 12 },
  { item: "Fries", price: 50, sold: 20 },
  { item: "Siomai Rice", price: 60, sold: 25 },
  { item: "Milk Tea", price: 90, sold: 15 },
  { item: "Spaghetti", price: 70, sold: 8 },
];

// 1. What items do we sell?
console.log(menu.map((m) => m.item));

// 2. Which items are best sellers (15 or more sold)?
console.log(menu.filter((m) => m.sold >= 15).map((m) => m.item));

// 3. How much are the total sales?
console.log("Total sales:", menu.reduce((sum, m) => sum + m.price * m.sold, 0));

// Challenge: table with a computed column
console.table(menu.map((m) => ({ ...m, sales: m.price * m.sold })));