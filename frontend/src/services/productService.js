import api from "./api";

export function getProductsRequest() {
  return api.get("/products");
}

export function getProductRequest(id) {
  return api.get(`/products/${id}`);
}
