import type { CreateOrderPayload, OrderItemRead, OrderRead } from "../types";
import { ORDER_API, request } from "./client";

type OrderItemDto = Omit<OrderItemRead, "price"> & { price: string };
type OrderDto = Omit<OrderRead, "total_price" | "items"> & {
  total_price: string;
  items: OrderItemDto[];
};

function fromDto(dto: OrderDto): OrderRead {
  return {
    ...dto,
    total_price: Number(dto.total_price),
    items: dto.items.map((i) => ({ ...i, price: Number(i.price) })),
  };
}

export async function createOrder(payload: CreateOrderPayload): Promise<OrderRead> {
  const dto: OrderDto = await request<OrderDto>(`${ORDER_API}/api/orders`, {
    method: "POST",
    body: JSON.stringify(payload),
  });
  return fromDto(dto);
}

export async function getOrder(id: number): Promise<OrderRead> {
  const dto: OrderDto = await request<OrderDto>(`${ORDER_API}/api/orders/${id}`);
  return fromDto(dto);
}
