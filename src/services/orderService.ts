import {
  collection,
  addDoc,
  updateDoc,
  doc,
  onSnapshot,
  query,
  orderBy,
  Timestamp,
} from 'firebase/firestore';
import { db } from '../config/firebase';
import type { Order, NewOrderInput, OrderStatus } from '../types/order';

const ORDERS_COLLECTION = 'orders';

export const subscribeToOrders = (callback: (orders: Order[]) => void) => {
  const ordersQuery = query(
    collection(db, ORDERS_COLLECTION),
    orderBy('createdAt', 'desc')
  );

  return onSnapshot(ordersQuery, (snapshot) => {
    const orders: Order[] = snapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    })) as Order[];
    callback(orders);
  });
};

export const addOrder = async (orderInput: NewOrderInput): Promise<void> => {
  const now = Date.now();
  await addDoc(collection(db, ORDERS_COLLECTION), {
    ...orderInput,
    status: 'new',
    createdAt: now,
    updatedAt: now,
  });
};

export const updateOrderStatus = async (
  orderId: string,
  newStatus: OrderStatus
): Promise<void> => {
  const orderRef = doc(db, ORDERS_COLLECTION, orderId);
  await updateDoc(orderRef, {
    status: newStatus,
    updatedAt: Date.now(),
  });
};
