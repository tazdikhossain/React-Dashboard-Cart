import { useState, useEffect } from "react";

const productsData = [
  { id: 1, name: "T-shirt", price: 20 },
  { id: 2, name: "Shoes", price: 50 },
  { id: 3, name: "Hat", price: 15 },
  { id: 4, name: "Socks", price: 5 },
];

export default function useProducts(searchQuery) {
  const [filtered, setFiltered] = useState(productsData);

  useEffect(() => {
    if (!searchQuery) {
      setFiltered(productsData);
    } else {
      const filteredProds = productsData.filter((p) =>
        p.name.toLowerCase().includes(searchQuery.toLowerCase())
      );
      setFiltered(filteredProds);
    }
  }, [searchQuery]);

  return filtered;
}
