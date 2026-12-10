// 1. Array of 5 objects for a Café Ordering App (swap with your group's app data if needed)
const menuItems = [
  { id: 1, name: "Iced Spanish Latte", category: "Coffee", price: 150, inStock: true },
  { id: 2, name: "Matcha Cream Frappe", category: "Non-Coffee", price: 175, inStock: true },
  { id: 3, name: "Butter Croissant", category: "Pastry", price: 95, inStock: false },
  { id: 4, name: "Iced Americano", category: "Coffee", price: 115, inStock: true },
  { id: 5, name: "Blueberry Cheesecake", category: "Pastry", price: 160, inStock: true }
];

// 2. Question 1 (map): What are the formatted menu labels for our digital display board?
const menuBoard = menuItems.map((item) => `${item.name} (${item.category}) - ₱${item.price}`);
console.log("Digital Menu Board:", menuBoard);

// 3. Question 2 (filter): Which coffee items are currently available to order?
const availableCoffees = menuItems.filter(
  (item) => item.category === "Coffee" && item.inStock
);
console.log("Available Coffees:", availableCoffees);

// 4. Question 3 (reduce): What is the total value of all in-stock menu items?
const totalInStockValue = menuItems
  .filter((item) => item.inStock)
  .reduce((total, item) => total + item.price, 0);
console.log(`Total Value of In-Stock Items: ₱${totalInStockValue}`);