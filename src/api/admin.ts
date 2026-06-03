import type { Category, OrderRead, OrderStatus, Product, ProductInput } from "../types";
import { ADMIN_API, request } from "./client";

const TOKEN_KEY = "svetolux-admin-token";

export function getToken(): string | null {
  return localStorage.getItem(TOKEN_KEY);
}

export function setToken(token: string): void {
  localStorage.setItem(TOKEN_KEY, token);
}

export function clearToken(): void {
  localStorage.removeItem(TOKEN_KEY);
}

function authHeaders(): Record<string, string> {
  const token: string | null = getToken();
  return token ? { Authorization: `Bearer ${token}` } : {};
}

type ProductDto = Omit<Product, "price"> & { price: string };
type OrderItemDto = Omit<OrderRead["items"][number], "price"> & { price: string };
type OrderDto = Omit<OrderRead, "total_price" | "items"> & {
  total_price: string;
  items: OrderItemDto[];
};

function productFromDto(dto: ProductDto): Product {
  return { ...dto, price: Number(dto.price) };
}

function orderFromDto(dto: OrderDto): OrderRead {
  return {
    ...dto,
    total_price: Number(dto.total_price),
    items: dto.items.map((i) => ({ ...i, price: Number(i.price) })),
  };
}

export async function adminLogin(username: string, password: string): Promise<string> {
  const result = await request<{ access_token: string }>(`${ADMIN_API}/api/auth/login`, {
    method: "POST",
    body: JSON.stringify({ username, password }),
  });
  return result.access_token;
}

export async function adminGetCategories(): Promise<Category[]> {
  return request<Category[]>(`${ADMIN_API}/api/categories`, { headers: authHeaders() });
}

export async function adminGetProducts(): Promise<Product[]> {
  const dtos = await request<ProductDto[]>(`${ADMIN_API}/api/products`, {
    headers: authHeaders(),
  });
  return dtos.map(productFromDto);
}

export async function adminCreateProduct(input: ProductInput): Promise<Product> {
  const dto = await request<ProductDto>(`${ADMIN_API}/api/products`, {
    method: "POST",
    headers: authHeaders(),
    body: JSON.stringify(input),
  });
  return productFromDto(dto);
}

export async function adminUpdateProduct(id: number, input: ProductInput): Promise<Product> {
  const dto = await request<ProductDto>(`${ADMIN_API}/api/products/${id}`, {
    method: "PUT",
    headers: authHeaders(),
    body: JSON.stringify(input),
  });
  return productFromDto(dto);
}

export async function adminDeleteProduct(id: number): Promise<void> {
  await request<void>(`${ADMIN_API}/api/products/${id}`, {
    method: "DELETE",
    headers: authHeaders(),
  });
}

export async function adminGetOrders(status: OrderStatus | null): Promise<OrderRead[]> {
  const query: string = status ? `?status=${status}` : "";
  const dtos = await request<OrderDto[]>(`${ADMIN_API}/api/orders${query}`, {
    headers: authHeaders(),
  });
  return dtos.map(orderFromDto);
}

export async function adminUpdateOrderStatus(
  id: number,
  status: OrderStatus,
): Promise<OrderRead> {
  const dto = await request<OrderDto>(`${ADMIN_API}/api/orders/${id}/status`, {
    method: "PATCH",
    headers: authHeaders(),
    body: JSON.stringify({ status }),
  });
  return orderFromDto(dto);
}
