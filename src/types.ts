export type DeliveryType = "pickup" | "delivery";

export type OrderStatus = "new" | "processing" | "shipped" | "completed" | "cancelled";

export type Category = {
  id: number;
  name: string;
};

export type Product = {
  id: number;
  name: string;
  description: string | null;
  price: number;
  image_url: string | null;
  category_id: number | null;
  power_watts: number | null;
  base_type: string | null;
  color_temp: number | null;
  stock: number;
  is_active: boolean;
};

export type ProductInput = {
  name: string;
  description: string | null;
  price: number;
  image_url: string | null;
  category_id: number | null;
  power_watts: number | null;
  base_type: string | null;
  color_temp: number | null;
  stock: number;
  is_active: boolean;
};

export type CartItem = {
  product: Product;
  quantity: number;
};

export type CheckoutForm = {
  customer_name: string;
  customer_email: string;
  customer_phone: string;
  delivery_address: string;
  delivery_type: DeliveryType;
};

export type OrderItemInput = {
  product_id: number;
  quantity: number;
};

export type CreateOrderPayload = {
  customer_name: string;
  customer_email: string;
  customer_phone: string;
  delivery_address: string | null;
  delivery_type: DeliveryType;
  items: OrderItemInput[];
};

export type OrderItemRead = {
  id: number;
  product_id: number;
  product_name: string;
  price: number;
  quantity: number;
};

export type OrderRead = {
  id: number;
  customer_name: string;
  customer_email: string;
  customer_phone: string;
  delivery_address: string | null;
  delivery_type: DeliveryType;
  status: OrderStatus;
  total_price: number;
  created_at: string;
  updated_at: string;
  items: OrderItemRead[];
};

export type ApiError = {
  status: number;
  code: string;
  message: string;
};
