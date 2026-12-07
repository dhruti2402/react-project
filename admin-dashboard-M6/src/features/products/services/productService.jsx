
const products = [
  {
    id: 1,
    name: "Laptop",
    price: 55000,
    category: "Electronics",
    stock: 12,
  },
  {
    id: 2,
    name: "Mobile",
    price: 25000,
    category: "Electronics",
    stock: 20,
  },
  {
    id: 3,
    name: "Headphones",
    price: 2000,
    category: "Accessories",
    stock: 35,
  },
];

export const getProducts = () => {
  return products;
}
