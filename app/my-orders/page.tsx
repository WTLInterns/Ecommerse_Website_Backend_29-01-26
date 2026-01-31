'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { ArrowLeft, Package, Calendar, Truck, CheckCircle, XCircle } from 'lucide-react';

interface Order {
  id: string;
  orderDate: string;
  status: 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled';
  totalAmount: number;
  items: number;
}

export default function MyOrders() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // In a real app, you would fetch orders from API
    // For now, we'll show a placeholder
    const mockOrders: Order[] = [
      {
        id: 'ORD-001',
        orderDate: '2024-01-15',
        status: 'delivered',
        totalAmount: 2599,
        items: 2
      },
      {
        id: 'ORD-002',
        orderDate: '2024-01-20',
        status: 'shipped',
        totalAmount: 1299,
        items: 1
      }
    ];
    
    setTimeout(() => {
      setOrders(mockOrders);
      setLoading(false);
    }, 1000);
  }, []);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'delivered':
        return 'text-green-600 bg-green-100';
      case 'shipped':
        return 'text-blue-600 bg-blue-100';
      case 'processing':
        return 'text-yellow-600 bg-yellow-100';
      case 'pending':
        return 'text-gray-600 bg-gray-100';
      case 'cancelled':
        return 'text-red-600 bg-red-100';
      default:
        return 'text-gray-600 bg-gray-100';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'delivered':
        return <CheckCircle className="w-4 h-4" />;
      case 'shipped':
        return <Truck className="w-4 h-4" />;
      case 'cancelled':
        return <XCircle className="w-4 h-4" />;
      default:
        return <Package className="w-4 h-4" />;
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-amber-600"></div>
          <p className="mt-4 text-gray-600">Loading your orders...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      {/* Page Header */}
      <div className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div>
            <h1 className="text-3xl font-bold text-black tracking-tight">My Orders</h1>
            <p className="mt-2 text-sm text-gray-600">Track your orders and view order history</p>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
        {orders.length === 0 ? (
          <div className="bg-white shadow-xl rounded-2xl p-12 text-center">
            <h2 className="text-2xl font-bold text-black mb-3">No Orders Yet</h2>
            <p className="text-gray-600 mb-8 text-lg">You haven't placed any orders yet. Start shopping to see your orders here.</p>
            <Link 
              href="/" 
              className="inline-flex items-center px-6 py-3 border border-gray-300 text-black rounded-lg hover:bg-gray-50 transition-all duration-200"
            >
              Start Shopping
            </Link>
          </div>
        ) : (
          <div className="space-y-6">
            {/* Orders List */}
            <div className="space-y-6">
              <h3 className="text-lg font-semibold text-black">Recent Orders</h3>
              
              {orders.map((order, index) => (
                <div key={order.id} className="bg-white shadow-xl rounded-2xl overflow-hidden hover:shadow-2xl transition-all duration-300">
                  <div className="border-b border-gray-200 px-6 py-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="text-lg font-semibold text-black">Order #{order.id}</h3>
                        <div className="flex items-center text-gray-600 text-sm mt-1">
                          {new Date(order.orderDate).toLocaleDateString('en-US', { 
                            year: 'numeric', 
                            month: 'long', 
                            day: 'numeric' 
                          })}
                        </div>
                      </div>
                      <div className={`px-4 py-2 rounded-full text-sm font-semibold border ${
                        order.status === 'delivered' 
                          ? 'border-green-500 text-green-700' 
                          : order.status === 'shipped'
                          ? 'border-blue-500 text-blue-700'
                          : order.status === 'processing'
                          ? 'border-yellow-500 text-yellow-700'
                          : order.status === 'cancelled'
                          ? 'border-red-500 text-red-700'
                          : 'border-gray-500 text-gray-700'
                      }`}>
                        <span className="capitalize">{order.status}</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="p-6">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                      <div className="md:col-span-2">
                        <div className="flex items-center justify-between mb-4">
                          <div>
                            <p className="text-sm text-gray-600 font-medium">Order Details</p>
                            <p className="text-lg font-semibold text-black mt-1">
                              {order.items} {order.items === 1 ? 'Item' : 'Items'}
                            </p>
                          </div>
                          <div className="text-right">
                            <p className="text-sm text-gray-600 font-medium">Total Amount</p>
                            <p className="text-2xl font-bold text-black mt-1">
                              ₹{order.totalAmount.toLocaleString()}
                            </p>
                          </div>
                        </div>
                      </div>
                      
                      <div className="flex flex-col justify-between">
                        <div className="space-y-3">
                          <button className="w-full px-4 py-3 border border-gray-300 text-black rounded-lg hover:bg-gray-50 transition-all duration-200 font-medium">
                            View Details
                          </button>
                          {order.status === 'delivered' && (
                            <button className="w-full px-4 py-3 border border-gray-300 text-black rounded-lg hover:bg-gray-50 transition-all duration-200 font-medium">
                              Buy Again
                            </button>
                          )}
                          {order.status === 'shipped' && (
                            <button className="w-full px-4 py-3 border border-gray-300 text-black rounded-lg hover:bg-gray-50 transition-all duration-200 font-medium">
                              Track Order
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
