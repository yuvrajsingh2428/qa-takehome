// Sample product catalogue for the storefront.
const PRODUCTS = [
  { id: "P1", name: "Wireless Headphones", price: 79.99, stock: 5 },
  { id: "P2", name: "USB-C Cable",         price: 12.50, stock: 0 },  // out of stock
  { id: "P3", name: "Laptop Stand",        price: 34.00, stock: 3 },
  { id: "P4", name: "Mechanical Keyboard", price: 119.99, stock: 10 },
  { id: "P5", name: "1080p Webcam",        price: 59.99, stock: 2 },
];

const DISCOUNT_CODES = {
  SAVE10: { type: "percent", value: 10 },
};

const TAX_RATE = 0.08;
const FLAT_SHIPPING = 5.00;
