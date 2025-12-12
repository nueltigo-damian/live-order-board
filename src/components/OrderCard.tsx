import { Clock, User, FileText, StickyNote, ChevronRight } from 'lucide-react';
import type { Order, OrderStatus } from '../types/order';

interface OrderCardProps {
  order: Order;
  onStatusChange: (orderId: string, newStatus: OrderStatus) => void;
}

const statusConfig: Record<
  OrderStatus,
  { next?: OrderStatus; label: string; color: string; bgColor: string }
> = {
  new: {
    next: 'preparing',
    label: 'Start Preparing',
    color: 'text-blue-600',
    bgColor: 'bg-blue-50',
  },
  preparing: {
    next: 'ready',
    label: 'Mark Ready',
    color: 'text-amber-600',
    bgColor: 'bg-amber-50',
  },
  ready: {
    next: 'collected',
    label: 'Mark Collected',
    color: 'text-green-600',
    bgColor: 'bg-green-50',
  },
  collected: {
    label: 'Completed',
    color: 'text-gray-500',
    bgColor: 'bg-gray-50',
  },
};

export default function OrderCard({ order, onStatusChange }: OrderCardProps) {
  const config = statusConfig[order.status];
  const formattedTime = new Date(order.createdAt).toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
  });

  const handleNextStatus = () => {
    if (config.next) {
      onStatusChange(order.id, config.next);
    }
  };

  return (
    <div className={`${config.bgColor} rounded-xl p-4 shadow-sm border border-gray-200 transition-all hover:shadow-md`}>
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center gap-2">
          <User className={`w-5 h-5 ${config.color}`} />
          <h3 className="font-semibold text-gray-900 text-lg">
            {order.customerName}
          </h3>
        </div>
        <div className="flex items-center gap-1 text-sm text-gray-500">
          <Clock className="w-4 h-4" />
          <span>{formattedTime}</span>
        </div>
      </div>

      <div className="space-y-2 mb-4">
        <div className="flex items-start gap-2">
          <FileText className="w-4 h-4 text-gray-400 mt-0.5 flex-shrink-0" />
          <p className="text-gray-700 text-sm leading-relaxed">{order.items}</p>
        </div>

        {order.notes && (
          <div className="flex items-start gap-2">
            <StickyNote className="w-4 h-4 text-gray-400 mt-0.5 flex-shrink-0" />
            <p className="text-gray-600 text-sm italic leading-relaxed">
              {order.notes}
            </p>
          </div>
        )}
      </div>

      {config.next && (
        <button
          onClick={handleNextStatus}
          className={`w-full ${config.color.replace('text-', 'bg-').replace('-600', '-600')} hover:${config.color.replace('text-', 'bg-').replace('-600', '-700')} text-white font-medium py-2 px-4 rounded-lg transition-colors flex items-center justify-center gap-2`}
        >
          {config.label}
          <ChevronRight className="w-4 h-4" />
        </button>
      )}
    </div>
  );
}
