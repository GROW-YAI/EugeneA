import { useState } from "react";
import { Truck, Search, Package, CheckCircle, Clock } from "lucide-react";

const TrackOrder = () => {
  const [orderId, setOrderId] = useState("");
  const [searched, setSearched] = useState(false);

  // Mock order data
  const mockOrder = {
    id: "ORD-2024-001",
    status: "In Transit",
    estimatedDelivery: "2024-06-20",
    items: [
      { name: "Fresh Plantains", quantity: 2, price: 25.0 },
      { name: "Organic Carrots", quantity: 1, price: 18.0 },
    ],
    timeline: [
      { status: "Order Placed", date: "2024-06-15", completed: true },
      { status: "Processing", date: "2024-06-16", completed: true },
      { status: "Shipped", date: "2024-06-17", completed: true },
      { status: "In Transit", date: "2024-06-18", completed: false },
      { status: "Delivered", date: "Estimated: 2024-06-20", completed: false },
    ],
  };

  const handleSearch = (e) => {
    e.preventDefault();
    if (orderId.trim()) {
      setSearched(true);
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case "Delivered":
        return <CheckCircle className="w-5 h-5" />;
      case "In Transit":
        return <Truck className="w-5 h-5" />;
      default:
        return <Clock className="w-5 h-5" />;
    }
  };

  return (
    <div className="bg-gray-100 min-h-screen py-8 md:py-16">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl md:text-4xl font-bold text-[#244521] mb-8 text-center">
          Track Your Order
        </h1>

        {/* Search Form */}
        <form
          onSubmit={handleSearch}
          className="bg-white rounded-lg shadow-md p-4 sm:p-6 mb-8"
        >
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Enter your order ID (e.g., ORD-2024-001)"
                value={orderId}
                onChange={(e) => setOrderId(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
              />
            </div>
            <button
              type="submit"
              className="bg-[#244521] hover:bg-green-700 text-white font-bold py-3 px-6 rounded-lg transition duration-300"
            >
              Track Order
            </button>
          </div>
        </form>

        {/* Order Details */}
        {searched && (
          <div className="space-y-6">
            {/* Order Summary */}
            <div className="bg-white rounded-lg shadow-md p-4 sm:p-6">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-4 gap-2">
                <div>
                  <h2 className="text-xl font-bold text-[#244521]">
                    Order {mockOrder.id}
                  </h2>
                  <p className="text-gray-600 text-sm">
                    Estimated Delivery: {mockOrder.estimatedDelivery}
                  </p>
                </div>
                <div className="flex items-center gap-2 bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-medium">
                  {getStatusIcon(mockOrder.status)}
                  {mockOrder.status}
                </div>
              </div>

              {/* Items */}
              <div className="border-t pt-4">
                <h3 className="font-semibold text-gray-700 mb-3">Items</h3>
                <div className="space-y-2">
                  {mockOrder.items.map((item, index) => (
                    <div
                      key={index}
                      className="flex justify-between items-center py-2 border-b last:border-0"
                    >
                      <div className="flex items-center gap-3">
                        <Package className="w-5 h-5 text-gray-400" />
                        <span className="text-gray-700">{item.name}</span>
                      </div>
                      <div className="text-right">
                        <span className="text-gray-600">x{item.quantity}</span>
                        <span className="ml-4 font-medium">
                          ${item.price.toFixed(2)}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Timeline */}
            <div className="bg-white rounded-lg shadow-md p-4 sm:p-6">
              <h3 className="text-lg font-bold text-[#244521] mb-4">
                Order Timeline
              </h3>
              <div className="space-y-4">
                {mockOrder.timeline.map((event, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <div
                      className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center ${
                        event.completed
                          ? "bg-green-500 text-white"
                          : "bg-gray-200 text-gray-500"
                      }`}
                    >
                      {event.completed ? (
                        <CheckCircle className="w-5 h-5" />
                      ) : (
                        <Clock className="w-5 h-5" />
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-1">
                        <span
                          className={`font-medium ${
                            event.completed
                              ? "text-gray-900"
                              : "text-gray-500"
                          }`}
                        >
                          {event.status}
                        </span>
                        <span className="text-sm text-gray-500">
                          {event.date}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {!searched && (
          <div className="text-center text-gray-500 py-12">
            <Truck className="w-16 h-16 mx-auto mb-4 text-gray-300" />
            <p className="text-lg">Enter your order ID above to track your delivery.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default TrackOrder;
