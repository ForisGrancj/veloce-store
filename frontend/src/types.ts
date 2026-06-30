export interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  category: string;
  imageUrl: string;
  stock: number;
}

export interface OrderItem {
  id?: number;
  orderId?: number;
  productId: number;
  quantity: number;
  price: number;
  product?: Product;
}

export interface Order {
  id?: number;
  customerName: string;
  customerEmail: string;
  orderDate?: string;
  totalAmount: number;
  status: string;
  orderItems: OrderItem[];
}

export interface CartItem {
  product: Product;
  quantity: number;
}
