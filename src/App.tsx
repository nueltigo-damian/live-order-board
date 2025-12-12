import { useEffect, useState } from 'react';
import { Plus, ChefHat, AlertCircle } from 'lucide-react';
import { subscribeToOrders, addOrder, updateOrderStatus } from './services/orderService';
import type { Order, NewOrderInput, OrderStatus } from './types/order';
import OrderColumn from './components/OrderColumn';
import AddOrderModal from './components/AddOrderModal';
import { Clock, Flame, CheckCircle, Package } from 'lucide-react';

function App() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    try {
      const unsubscribe = subscribeToOrders((newOrders) => {
        setOrders(newOrders);
        setIsLoading(false);
        setError(null);
      });

      return () => unsubscribe();
    } catch (err) {
      setError('Failed to connect to Firebase. Please check your configuration.');
      setIsLoading(false);
      console.error('Firebase connection error:', err);
    }
  }, []);

  const handleAddOrder = async (orderInput: NewOrderInput) => {
    await addOrder(orderInput);
  };

  const handleStatusChange = async (orderId: string, newStatus: OrderStatus) => {
    await updateOrderStatus(orderId, newStatus);
  };

  if (error) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-red-50 to-orange-50 flex items-center justify-center p-4">
        <div className="bg-white rounded-2xl shadow-xl p-8 max-w-md w-full">
          <div className="flex items-center gap-3 mb-4">
            <AlertCircle className="w-8 h-8 text-red-600" />
            <h2 className="text-2xl font-bold text-gray-900">Connection Error</h2>
          </div>
          <p className="text-gray-600 mb-4">{error}</p>
          <div className="bg-gray-50 rounded-lg p-4 text-sm">
            <p className="font-medium text-gray-900 mb-2">Setup Instructions:</p>
            <ol className="list-decimal list-inside space-y-1 text-gray-600">
              <li>Create a Firebase project at console.firebase.google.com</li>
              <li>Enable Firestore Database</li>
              <li>Copy your Firebase config</li>
              <li>Create a .env file with your Firebase credentials</li>
            </ol>
          </div>
        </div>
      </div>
    );
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 flex items-center justify-center">
        <div className="text-center">
          <ChefHat className="w-16 h-16 text-slate-600 mx-auto mb-4 animate-pulse" />
          <p className="text-slate-600 text-lg">Loading order board...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-[1800px] mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <ChefHat className="w-8 h-8 text-slate-700" />
              <h1 className="text-2xl font-bold text-gray-900">
                Live Order Board
              </h1>
            </div>
            <button
              onClick={() => setIsModalOpen(true)}
              className="bg-blue-600 hover:bg-blue-700 text-white font-medium px-6 py-2.5 rounded-lg transition-colors flex items-center gap-2 shadow-sm"
            >
              <Plus className="w-5 h-5" />
              New Order
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-[1800px] mx-auto px-6 py-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <OrderColumn
            title="New Orders"
            status="new"
            orders={orders}
            color="bg-blue-100"
            icon={<Clock className="w-6 h-6 text-blue-600" />}
            onStatusChange={handleStatusChange}
          />
          <OrderColumn
            title="Preparing"
            status="preparing"
            orders={orders}
            color="bg-amber-100"
            icon={<Flame className="w-6 h-6 text-amber-600" />}
            onStatusChange={handleStatusChange}
          />
          <OrderColumn
            title="Ready"
            status="ready"
            orders={orders}
            color="bg-green-100"
            icon={<CheckCircle className="w-6 h-6 text-green-600" />}
            onStatusChange={handleStatusChange}
          />
          <OrderColumn
            title="Collected"
            status="collected"
            orders={orders}
            color="bg-gray-100"
            icon={<Package className="w-6 h-6 text-gray-600" />}
            onStatusChange={handleStatusChange}
          />
        </div>
      </main>

      <AddOrderModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onAdd={handleAddOrder}
      />
    </div>
  );
}

export default App;
