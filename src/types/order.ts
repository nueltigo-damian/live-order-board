export type OrderStatus = 'new' | 'preparing' | 'ready' | 'collected';

export interface Order {
  id: string;
  customerName: string;
  items: string;
  notes: string;
  status: OrderStatus;
  createdAt: number;
  updatedAt: number;
}

export interface NewOrderInput {
  customerName: string;
  items: string;
  notes: string;
}
