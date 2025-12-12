import type { Order, OrderStatus } from '../types/order';
import OrderCard from './OrderCard';

interface OrderColumnProps {
  title: string;
  status: OrderStatus;
  orders: Order[];
  color: string;
  icon: React.ReactNode;
  onStatusChange: (orderId: string, newStatus: OrderStatus) => void;
}

export default function OrderColumn({
  title,
  status,
  orders,
  color,
  icon,
  onStatusChange,
}: OrderColumnProps) {
  const columnOrders = orders.filter((order) => order.status === status);

  return (
    <div className="flex-1 min-w-[300px]">
      <div className={`${color} rounded-xl p-4 mb-4 shadow-sm`}>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            {icon}
            <h2 className="text-lg font-bold text-gray-900">{title}</h2>
          </div>
          <span className="bg-white px-3 py-1 rounded-full text-sm font-semibold text-gray-700">
            {columnOrders.length}
          </span>
        </div>
      </div>

      <div className="space-y-3 min-h-[200px]">
        {columnOrders.length === 0 ? (
          <div className="text-center py-8 text-gray-400 text-sm">
            No orders in this stage
          </div>
        ) : (
          columnOrders.map((order) => (
            <OrderCard
              key={order.id}
              order={order}
              onStatusChange={onStatusChange}
            />
          ))
        )}
      </div>
    </div>
  );
}
