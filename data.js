// Local dataset: Food menu with sales information
const menu = [
  { item: "Burger", price: 80, sold: 12 },
  { item: "Fries", price: 50, sold: 20 },
  { item: "Siomai Rice", price: 60, sold: 25 },
  { item: "Milk Tea", price: 90, sold: 15 },
  { item: "Spaghetti", price: 70, sold: 8 },
];

console.log("Food Menu:");
console.log(menu.map((m) => m.item));

console.log("Best Sellers:");
console.log(menu.filter((m) => m.sold >= 15).map((m) => m.item));

console.log(
  "Total Sales:",
  menu.reduce((sum, m) => sum + m.price * m.sold, 0)
);

console.log("Food Sales Report:");
console.table(menu.map((m) => ({ ...m, sales: m.price * m.sold })));

// GitHub dataset: Café ordering app
const menuItems = [
  { id: 1, name: "Iced Spanish Latte", category: "Coffee", price: 150, inStock: true },
  { id: 2, name: "Matcha Cream Frappe", category: "Non-Coffee", price: 175, inStock: true },
  { id: 3, name: "Butter Croissant", category: "Pastry", price: 95, inStock: false },
  { id: 4, name: "Iced Americano", category: "Coffee", price: 115, inStock: true },
  { id: 5, name: "Blueberry Cheesecake", category: "Pastry", price: 160, inStock: true }
];

console.log("\nCafé Digital Menu:");
console.log(
  menuItems.map((item) => `${item.name} (${item.category}) - ₱${item.price}`)
);

console.log("\nAvailable Coffees:");
console.log(
  menuItems.filter(
    (item) => item.category === "Coffee" && item.inStock
  )
);

const totalInStockValue = menuItems
  .filter((item) => item.inStock)
  .reduce((total, item) => total + item.price, 0);

console.log("\nTotal Value of In-Stock Items:", `₱${totalInStockValue}`);
