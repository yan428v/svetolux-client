export type Category = "LED" | "Накаливания" | "Галогенные";

export type DeliveryType = "pickup" | "delivery";

export type Product = {
  id: number;
  name: string;
  description: string;
  price: number;
  category: Category;
  power_watts: number;
  base_type: string;
  color_temp: number;
  stock: number;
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
