import { createContext, useContext, useEffect, useState } from "react";
import { getErrorMessage } from "../services/api";
import { getProductsRequest } from "../services/productService";
import { getProductImage } from "../utils/format";

const ProductContext = createContext(null);

export function ProductProvider({ children }) {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  async function refreshProducts() {
    setLoading(true);
    try {
      const response = await getProductsRequest();
      const productsWithIds = response.data.data.map((product, index) => ({
        ...product,
        displayId: index + 1,
        image: getProductImage(index + 1),
      }));
      setProducts(productsWithIds);
      setError("");
    } catch (requestError) {
      setError(getErrorMessage(requestError, "Could not load products."));
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    refreshProducts();
  }, []);

  return (
    <ProductContext.Provider value={{ products, loading, error, refreshProducts }}>
      {children}
    </ProductContext.Provider>
  );
}

export function useProducts() {
  return useContext(ProductContext);
}
