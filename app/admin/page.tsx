"use client";

import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";
import { useEffect, useState } from "react";

export default function AdminPage() {
  const [orders, setOrders] = useState<any[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  useEffect(() => {
    const saved = localStorage.getItem("shopease-orders");

    if (saved) {
      try {
        setOrders(JSON.parse(saved));
      } catch {
        setOrders([]);
      }
    }
  }, []);

  const exportOrdersToCSV = () => {
  if (orders.length === 0) {
    alert("No orders available to export");
    return;
  }

  const headers = [
    "Order ID",
    "Customer Name",
    "Customer Email",
    "Order Amount",
    "Order Status",
    "Order Date",
  ];

  const rows = orders.map((order) => [
    order.orderId,
    order.customerName,
    order.customerEmail,
    order.total,
    order.status || "Processing",
    order.date,
  ]);

  const csvContent = [
    headers,
    ...rows,
  ]
    .map((row) =>
      row
        .map(
          (value) =>
            `"${String(value ?? "").replace(/"/g, '""')}"`
        )
        .join(",")
    )
    .join("\n");

  const blob = new Blob(
    ["\uFEFF" + csvContent],
    { type: "text/csv;charset=utf-8;" }
  );

  const url = URL.createObjectURL(blob);

  const link = document.createElement("a");
  link.href = url;
  link.download = "shopease-orders.csv";
  link.click();

  URL.revokeObjectURL(url);
};

  const updateStatus = (orderId: string, status: string) => {
    const updatedOrders = orders.map((order) =>
      order.orderId === orderId ? { ...order, status } : order,
    );

    setOrders(updatedOrders);

    localStorage.setItem("shopease-orders", JSON.stringify(updatedOrders));
  };

  const filteredOrders = orders.filter((order) => {
  const search = searchTerm.toLowerCase();

  const matchesSearch =
    order.orderId?.toLowerCase().includes(search) ||
    order.customerName?.toLowerCase().includes(search) ||
    order.customerEmail?.toLowerCase().includes(search);

  const matchesStatus =
    statusFilter === "All" ||
    (order.status || "Processing") === statusFilter;

  return matchesSearch && matchesStatus;
});

  const totalRevenue = orders.reduce(
  (sum, order) => sum + Number(order.total || 0),
  0
);

const processingCount = orders.filter(
  (order) => (order.status || "Processing") === "Processing"
).length;

const shippedCount = orders.filter(
  (order) => order.status === "Shipped"
).length;

const deliveredCount = orders.filter(
  (order) => order.status === "Delivered"
).length;

  const productSales = orders.reduce(
  (
    acc: { name: string; units: number; revenue: number }[],
    order
  ) => {
    (order.items || []).forEach((item: any) => {
      const existing = acc.find(
        (product) => product.name === item.name
      );

      const quantity = Number(item.quantity || 0);
      const price = Number(item.price || 0);

      if (existing) {
        existing.units += quantity;
        existing.revenue += price * quantity;
      } else {
        acc.push({
          name: item.name,
          units: quantity,
          revenue: price * quantity,
        });
      }
    });

    return acc;
  },
  []
);

const topSellingProduct = [...productSales].sort(
  (a, b) => b.units - a.units
)[0];

  return (
    <main className="min-h-screen bg-gray-50 px-6 py-10">
      <div className="mx-auto max-w-6xl">
        <h1 className="mb-2 text-3xl font-bold text-gray-900">
          Admin Dashboard
        </h1>

        <p className="mb-8 text-gray-500">
          Manage customer orders and update delivery status.
        </p>

        <div className="mb-6 flex flex-wrap gap-4">
  <input
    type="text"
    placeholder="Search by Order ID or Customer..."
    value={searchTerm}
    onChange={(e) => setSearchTerm(e.target.value)}
    className="min-w-[220px] flex-1 rounded-lg border bg-white px-4 py-3 text-gray-900"
  />

  <select
    value={statusFilter}
    onChange={(e) => setStatusFilter(e.target.value)}
    className="rounded-lg border bg-white px-4 py-3 text-gray-900"
  >
    <option value="All">All Orders</option>
    <option value="Processing">Processing</option>
    <option value="Shipped">Shipped</option>
    <option value="Delivered">Delivered</option>
    <option value="Cancelled">Cancelled</option>
  </select>

  <button
  onClick={exportOrdersToCSV}
  className="rounded-lg bg-purple-600 px-5 py-3 font-semibold text-white transition hover:bg-purple-700"
>
  📥 Export Orders
</button>
</div>

        <div className="mb-6 rounded-xl bg-white p-5 shadow-sm">
          <div className="mb-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">

  <div className="rounded-xl bg-white p-6 shadow-sm">
    <p className="text-sm text-gray-500">Total Orders</p>
    <h2 className="mt-2 text-3xl font-bold text-purple-600">
      {orders.length}
    </h2>
  </div>

  <div className="rounded-xl bg-white p-6 shadow-sm">
    <p className="text-sm text-gray-500">Total Revenue</p>
    <h2 className="mt-2 text-3xl font-bold text-green-600">
      ${totalRevenue}
    </h2>
  </div>

  <div className="rounded-xl bg-white p-6 shadow-sm">
    <p className="text-sm text-gray-500">Processing Orders</p>
    <h2 className="mt-2 text-3xl font-bold text-yellow-600">
      {processingCount}
    </h2>
  </div>

  <div className="rounded-xl bg-white p-6 shadow-sm">
    <p className="text-sm text-gray-500">Shipped / Delivered</p>
    <h2 className="mt-2 text-3xl font-bold text-blue-600">
      {shippedCount + deliveredCount}
    </h2>
  </div>
</div>
        </div>

        <div className="mt-8 mb-8 rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
  <h2 className="mb-2 text-xl font-bold text-gray-900">
    Sales Analytics
  </h2>

  <p className="mb-6 text-sm text-gray-500">
    Product-wise units sold
  </p>

  {productSales.length === 0 ? (
    <p className="py-12 text-center text-gray-500">
      No sales data available yet.
    </p>
  ) : (
    <ResponsiveContainer width="100%" height={300}>
      <BarChart data={productSales}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="name" />
        <YAxis allowDecimals={false} />
        <Tooltip />
        <Bar
          dataKey="units"
          fill="#635bdb"
          radius={[6, 6, 0, 0]}
          name="Units Sold"
        />
      </BarChart>
    </ResponsiveContainer>
  )}

  <div className="mt-5 border-t border-gray-100 pt-4">
    <p className="text-sm text-gray-500">
      Best Selling Product
    </p>

    <p className="mt-1 font-bold text-gray-900">
      {topSellingProduct
        ? `${topSellingProduct.name} (${topSellingProduct.units} units)`
        : "No sales yet"}
    </p>
  </div>
</div>

        {orders.length === 0 ? (
          <div className="rounded-xl bg-white p-10 text-center shadow">
            No orders available.
          </div>
        ) : (
          <div className="space-y-5">
            {filteredOrders.length === 0 ? (
  <p className="rounded-xl bg-white p-8 text-center text-gray-500">
    No matching orders found.
  </p>
) : filteredOrders.map((order) => (
              <div
                key={order.orderId}
                className="rounded-xl border bg-white p-6 shadow-sm"
              >
                <div className="flex flex-wrap justify-between gap-4">
                  <div>
                    <h2 className="font-bold text-purple-600">
                      {order.orderId}
                    </h2>

                    <p className="mt-2 text-gray-600">
                      Customer: {order.customerName}
                    </p>

                    <p className="text-sm text-gray-500">
                      {order.customerEmail}
                    </p>
                  </div>

                  <div>
                    <label className="mb-2 block text-sm font-semibold text-gray-700">
                      Update Status
                    </label>

                    <select
                      value={order.status || "Processing"}
                      onChange={(e) =>
                        updateStatus(order.orderId, e.target.value)
                      }
                      className="rounded-lg border border-gray-300 bg-white px-4 py-3 text-gray-900 focus:border-purple-600 focus:outline-none"
                    >
                      <option
                        value="Processing"
                        className="bg-white text-gray-900"
                      >
                        Processing
                      </option>
                      <option
                        value="Shipped"
                        className="bg-white text-gray-900"
                      >
                        Shipped
                      </option>
                      <option
                        value="Delivered"
                        className="bg-white text-gray-900"
                      >
                        Delivered
                      </option>
                      <option
                        value="Cancelled"
                        className="bg-white text-gray-900"
                      >
                        Cancelled
                      </option>
                    </select>
                  </div>
                </div>

                <div className="mt-5 border-t pt-4">
                  <div className="mt-5 border-t pt-4">
  <h3 className="mb-3 font-bold text-gray-800">
    Order Products
  </h3>

  {(order.items || []).map((item: any, index: number) => (
    <div
      key={index}
      className="mb-3 flex flex-wrap justify-between gap-3 rounded-lg bg-gray-50 p-3"
    >
      <div>
        <p className="font-semibold text-gray-800">
          {item.name}
        </p>

        <p className="text-sm text-gray-500">
          Quantity: {item.quantity}
        </p>
      </div>

      <p className="font-bold text-purple-600">
        ${item.price * item.quantity}
      </p>
    </div>
  ))}
</div>

                  <p className="mt-2 font-bold text-purple-600">
                    Total: ${order.total}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
