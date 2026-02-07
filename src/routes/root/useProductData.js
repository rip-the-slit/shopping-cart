import { useEffect, useState } from "react";

export default function useProductData() {
  const [data, setData] = useState(null);

  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then((response) => {
        if (response.status >= 400) {
          throw new Error("Server error");
        }
        return response.json();
      })
      .then((data) => setData(data))
      .catch((error) => {
        throw error;
      });
  }, []);

  return data;
}
