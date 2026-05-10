import type { Category } from "../types";
import { PRODUCT_API, request } from "./client";

export async function getCategories(): Promise<Category[]> {
  return request<Category[]>(`${PRODUCT_API}/api/categories`);
}
