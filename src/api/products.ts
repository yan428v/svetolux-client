import type { Product } from "../types";
import { PRODUCT_API, request } from "./client";

type ProductDto = Omit<Product, "price"> & { price: string };

function fromDto(dto: ProductDto): Product {
  return { ...dto, price: Number(dto.price) };
}

export async function getProducts(): Promise<Product[]> {
  const dtos: ProductDto[] = await request<ProductDto[]>(`${PRODUCT_API}/api/products`);
  return dtos.map(fromDto);
}

export async function getProduct(id: number): Promise<Product> {
  const dto: ProductDto = await request<ProductDto>(`${PRODUCT_API}/api/products/${id}`);
  return fromDto(dto);
}
