import iphone from "../assets/img/iphone.png";
import samsungS24 from "../assets/img/Samsung Galaxy S24 Ultra.png";
import lenovoLaptop from "../assets/img/Lenovo IdeaPad Slim 3.png";
import smartwatch from "../assets/img/Noise ColorFit Smartwatch.png";
import product3 from "../assets/img/product-3.png";
import product4 from "../assets/img/product-4.png";
import product5 from "../assets/img/product-5.png";
import product8 from "../assets/img/product-8.png";
const products = [
  {
    id: 1,
    title: "Apple iPhone 15 (128 GB)",
    category: "Mobiles",
    price: 79999,
    image: iphone,
    description:
      "Apple iPhone 15 features a powerful A16 Bionic chip, advanced dual-camera system, stunning Super Retina XDR display, and all-day battery life."
  },
  {
    id: 2,
    title: "Samsung Galaxy S24 Ultra",
    category: "Mobiles",
    price: 124999,
    image: samsungS24,
    description:
      "Samsung Galaxy S24 Ultra with premium AMOLED display, flagship performance, and professional-grade camera."
  },
  {
    id: 3,
    title: "OnePlus 12",
    category: "Mobiles",
    price: 64999,
    image: product3,
    description:
      "OnePlus 12 delivers smooth performance, fast charging, and a clean Android experience."
  },
  {
    id: 4,
    title: "Lenovo IdeaPad Slim 3",
    category: "Laptops",
    price: 58999,
    image: lenovoLaptop,
    description:
      "Lenovo IdeaPad Slim 3 laptop with reliable performance, lightweight design, and long battery life."
  },
  {
    id: 5,
    title: "HP Pavilion Laptop",
    category: "Laptops",
    price: 68999,
    image: product5,
    description:
      "HP Pavilion laptop ideal for work, study, and daily tasks."
  },
  {
    id: 6,
    title: "Noise ColorFit Smartwatch",
    category: "Wearables",
    price: 3999,
    image: smartwatch,
    description:
      "Noise ColorFit smartwatch with fitness tracking, heart rate monitoring, and stylish design."
  },
  {
    id: 7,
    title: "Wireless Headphones",
    category: "Accessories",
    price: 2999,
    image: product4,
    description:
      "Comfortable wireless headphones with powerful sound and long battery life."
  },
  {
    id: 8,
    title: "Smart LED TV",
    category: "Electronics",
    price: 28999,
    image: product8,
    description:
      "Smart LED TV with Full HD display and built-in streaming apps."
  }
];

export default products;

