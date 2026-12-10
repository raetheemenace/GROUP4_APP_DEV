const menuItems = [
  { id: 1, name: "Spanish Latte", category: "Coffee", price: 150, inStock: true },
  { id: 2, name: "Matcha Latte", category: "Tea", price: 165, inStock: true },
  { id: 3, name: "Butter Croissant", category: "Pastry", price: 95, inStock: false },
  { id: 4, name: "Americano", category: "Coffee", price: 120, inStock: true },
  { id: 5, name: "Blueberry Muffin", category: "Pastry", price: 110, inStock: true }
];

// Challenge Task 4: Mini report with console.table and a computed column
const menuReport = menuItems.map((item) => ({
  Name: item.name,
  Category: item.category,
  Price: `₱${item.price}`,
  "Price w/ 12% VAT": `₱${(item.price * 1.12).toFixed(2)}`, // Computed column
  Availability: item.inStock ? "In Stock" : "Sold Out"
}));

console.table(menuReport);
// Question 1 (map): What are the names and formatted prices of all items on the menu?
const menuDisplay = menuItems.map((item) => `${item.name} - ₱${item.price}`);
console.log("1. Menu List:", menuDisplay);

// Question 2 (filter): Which coffee items are currently in stock?
const availableCoffees = menuItems.filter(
  (item) => item.category === "Coffee" && item.inStock
);
console.log("2. Available Coffees:", availableCoffees);

// Question 3 (reduce): What is the total cost if a customer orders one of every in-stock item?
const totalAvailableCost = menuItems
  .filter((item) => item.inStock)
  .reduce((sum, item) => sum + item.price, 0);
console.log("3. Total cost of all in-stock items: ₱" + totalAvailableCost);