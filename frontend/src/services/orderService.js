import api from "./api";

export function placeOrderRequest(order) {
  return api.post("/orders", order);
}

export function getOrdersRequest() {
  return api.get("/orders");
}

export function getOrderRequest(id) {
  return api.get(`/orders/${id}`);
}
