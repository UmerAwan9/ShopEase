"use client";

import { useEffect, useState } from "react";

export default function OrdersPage() {
  const [orders, setOrders] = useState([]);
  const [statusFilter, setStatusFilter] = useState("All");
  const [searchTerm, setSearchTerm] = useState("");
  const [sortOrder, setSortOrder] = useState("newest");

  useEffect(() => {
    try {
      const savedOrders = localStorage.getItem("shopease-orders");

      if (savedOrders) {
        setOrders(JSON.parse(savedOrders));
      }
    } catch (error) {
      console.error("Failed to load orders:", error);
    }
  }, []);

  const filteredOrders = orders.filter((order) => {
  const matchesStatus =
    statusFilter === "All" ||
    (order.status || "Processing") === statusFilter;

  const search = searchTerm.toLowerCase();

  const matchesSearch =
    String(order.orderId || "").toLowerCase().includes(search) ||
    (order.items || []).some((item) =>
      String(item.name || "").toLowerCase().includes(search)
    );

  return matchesStatus && matchesSearch;
});

  const sortedOrders = [...filteredOrders].sort((a, b) => {
  const dateA = new Date(a.date || 0).getTime();
  const dateB = new Date(b.date || 0).getTime();

  return sortOrder === "newest"
    ? dateB - dateA
    : dateA - dateB;
});

  const downloadInvoice = (order) => {
    // Invoice sirf Delivered order ke liye
    if (order.status !== "Delivered") {
      alert("Invoice is available only for delivered orders.");
      return;
    }

    const invoiceWindow = window.open(
      "",
      "_blank",
      "width=800,height=900"
    );

    if (!invoiceWindow) {
      alert("Please allow pop-ups to download the invoice.");
      return;
    }

    const escapeHTML = (value) =>
      String(value ?? "").replace(/[&<>"']/g, (char) => {
        const entities = {
          "&": "&amp;",
          "<": "&lt;",
          ">": "&gt;",
          '"': "&quot;",
          "'": "&#39;",
        };

        return entities[char];
      });

    const itemsHTML = (order.items || [])
      .map(
        (item) => `
          <tr>
            <td>${escapeHTML(item.name)}</td>
            <td>${Number(item.quantity || 0)}</td>
            <td>$${Number(item.price || 0).toFixed(2)}</td>
            <td>
              $${(
                Number(item.price || 0) *
                Number(item.quantity || 0)
              ).toFixed(2)}
            </td>
          </tr>
        `
      )
      .join("");

    invoiceWindow.document.write(`
      <!DOCTYPE html>
      <html>
        <head>
          <title>Invoice ${escapeHTML(order.orderId)}</title>

          <style>
            body {
              font-family: Arial, sans-serif;
              padding: 40px;
              color: #222;
            }

            h1 {
              color: #635bdb;
            }

            .details {
              margin: 25px 0;
              line-height: 1.8;
            }

            table {
              width: 100%;
              border-collapse: collapse;
              margin-top: 25px;
            }

            th,
            td {
              border: 1px solid #ddd;
              padding: 12px;
              text-align: left;
            }

            th {
              background: #f3f3f3;
            }

            .total {
              text-align: right;
              margin-top: 25px;
              font-size: 22px;
              font-weight: bold;
              color: #635bdb;
            }

            .footer {
              margin-top: 40px;
              color: #666;
            }
          </style>
        </head>

        <body>
          <h1>ShopEase</h1>
          <h2>Order Invoice</h2>

          <div class="details">
            <strong>Order ID:</strong>
            ${escapeHTML(order.orderId)}
            <br />

            <strong>Order Date:</strong>
            ${escapeHTML(order.date)}
            <br />

            <strong>Status:</strong>
            ${escapeHTML(order.status || "Processing")}
            <br />

            <strong>Customer:</strong>
            ${escapeHTML(order.customerName)}
            <br />

            <strong>Email:</strong>
            ${escapeHTML(order.customerEmail)}
            <br />

            <strong>Address:</strong>
            ${escapeHTML(order.customerAddress)}
          </div>

          <table>
            <thead>
              <tr>
                <th>Product</th>
                <th>Quantity</th>
                <th>Price</th>
                <th>Subtotal</th>
              </tr>
            </thead>

            <tbody>
              ${itemsHTML}
            </tbody>
          </table>

          <div class="total">
            Order Total: $${Number(order.total || 0).toFixed(2)}
          </div>

          <p class="footer">
            Thank you for shopping with ShopEase!
          </p>
        </body>
      </html>
    `);

    invoiceWindow.document.close();
    invoiceWindow.focus();
    invoiceWindow.print();
  };

  const cancelOrder = (orderId) => {
    const updatedOrders = orders.map((order) =>
      order.orderId === orderId &&
      (order.status || "Processing") === "Processing"
        ? { ...order, status: "Cancelled" }
        : order
    );

    setOrders(updatedOrders);

    localStorage.setItem(
      "shopease-orders",
      JSON.stringify(updatedOrders)
    );
  };

  return (
    <main className="min-h-screen bg-gray-50 px-6 py-12">
      <div className="mx-auto max-w-5xl">
        <h1 className="mb-2 text-3xl font-bold text-gray-900">
          My Orders
        </h1>

        <p className="mb-8 text-gray-500">
          View your previous purchases.
        </p>

        {/* Search and Filters */}
        <div className="mb-6">
          <label className="mb-2 block font-semibold text-gray-700">
            Filter Orders
          </label>

          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search by Order ID or product..."
            className="mb-4 w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-gray-800"
          />

          <div className="flex flex-wrap items-center gap-4">
  {/* Status dropdown */}
  <select
    value={statusFilter}
    onChange={(e) => setStatusFilter(e.target.value)}
    className="rounded-lg border border-gray-300 bg-white px-4 py-3 text-gray-800"
  >
    <option value="All">All Orders</option>
    <option value="Processing">Processing</option>
    <option value="Shipped">Shipped</option>
    <option value="Delivered">Delivered</option>
    <option value="Cancelled">Cancelled</option>
  </select>

  {/* Sorting dropdown */}
  <select
    value={sortOrder}
    onChange={(e) => setSortOrder(e.target.value)}
    className="rounded-lg border border-gray-300 bg-white px-4 py-3 text-gray-800"
  >
    <option value="newest">Newest First</option>
    <option value="oldest">Oldest First</option>
  </select>
</div>
        </div>

        {/* Orders */}
        {orders.length === 0 ? (
          <div className="rounded-xl bg-white p-10 text-center shadow">
            <p className="text-lg text-gray-500">
              You haven't placed any orders yet.
            </p>

            <a
              href="/"
              className="mt-5 inline-block rounded-lg bg-purple-600 px-6 py-3 font-semibold text-white"
            >
              Start Shopping
            </a>
          </div>
        ) : filteredOrders.length === 0 ? (
          <div className="rounded-xl border bg-white p-10 text-center shadow-sm">
            <h2 className="text-xl font-bold text-gray-800">
              No matching orders
            </h2>

            <p className="mt-2 text-gray-500">
              Try another Order ID, product name, or status.
            </p>

            <button
              onClick={() => {
                setSearchTerm("");
                setStatusFilter("All");
              }}
              className="mt-5 rounded-lg bg-purple-600 px-5 py-3 font-semibold text-white hover:bg-purple-700"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="space-y-6">
            {sortedOrders.map((order) => {
              const status = order.status || "Processing";
              const trackingSteps = [
                "Processing",
                "Shipped",
                "Delivered",
              ];
              const currentStep = trackingSteps.indexOf(status);

              return (
                <div
                  key={order.orderId}
                  className="rounded-xl border bg-white p-6 shadow-sm"
                >
                  {/* Order Header */}
                  <div className="mb-5 flex flex-wrap justify-between gap-3 border-b pb-4">
                    <div>
                      <h2 className="font-bold text-purple-600">
                        Order ID: {order.orderId}
                      </h2>

                      <p className="mt-2 text-base font-semibold text-gray-900">
  <span className="text-gray-700">Status:</span>{" "}
  <span
    className={
      status === "Delivered"
        ? "text-green-700"
        : status === "Shipped"
        ? "text-blue-700"
        : status === "Cancelled"
        ? "text-red-700"
        : "text-yellow-700"
    }
  >
    {status}
  </span>
</p>

                      {/* Order Tracking */}
                      {status !== "Cancelled" && (
                        <div className="mt-6 rounded-xl bg-gray-50 p-5">
                          <h3 className="mb-5 font-bold text-gray-800">
                            Order Tracking
                          </h3>

                          {trackingSteps.map((step, index) => {
                            const completed = index <= currentStep;

                            return (
                              <div
                                key={step}
                                className="mb-4 flex items-center gap-3"
                              >
                                <div
                                  className={`flex h-8 w-8 items-center justify-center rounded-full text-white ${
                                    completed
                                      ? "bg-purple-600"
                                      : "bg-gray-300"
                                  }`}
                                >
                                  {completed ? "✓" : index + 1}
                                </div>

                                <span
                                  className={`font-semibold ${
                                    completed
                                      ? "text-purple-600"
                                      : "text-gray-400"
                                  }`}
                                >
                                  {step}
                                </span>
                              </div>
                            );
                          })}
                        </div>
                      )}

                      {status === "Cancelled" && (
                        <p className="mt-4 font-semibold text-red-600">
                          This order has been cancelled.
                        </p>
                      )}

                      <p className="mt-2 text-sm text-gray-500">
                        {order.date}
                      </p>
                    </div>

                    {/* Status Badge */}
                    <span
                      className={`h-fit rounded-full px-4 py-2 text-sm font-semibold ${
                        status === "Delivered"
                          ? "bg-green-100 text-green-700"
                          : status === "Shipped"
                          ? "bg-blue-100 text-blue-700"
                          : status === "Cancelled"
                          ? "bg-red-100 text-red-700"
                          : "bg-yellow-100 text-yellow-700"
                      }`}
                    >
                      {status}
                    </span>
                  </div>

                  {/* Order Items */}
                  <div className="space-y-4">
                    {(order.items || []).map((item, index) => (
                      <div
                        key={item.id || `${item.name}-${index}`}
                        className="flex items-center gap-4"
                      >
                        <img
                          src={item.image}
                          alt={item.name}
                          className="h-16 w-16 rounded-lg object-cover"
                        />

                        <div className="flex-1">
                          <h3 className="font-semibold text-gray-800">
                            {item.name}
                          </h3>

                          <p className="text-sm text-gray-500">
                            Quantity: {item.quantity}
                          </p>
                        </div>

                        <p className="font-bold text-gray-800">
                          $
                          {Number(item.price || 0) *
                            Number(item.quantity || 0)}
                        </p>
                      </div>
                    ))}
                  </div>

                  {/* Customer Details and Actions */}
                  <div className="mt-5 border-t pt-4">
                    <p className="text-sm text-gray-600">
                      Customer: {order.customerName}
                    </p>

                    <p className="text-sm text-gray-600">
                      Email: {order.customerEmail}
                    </p>

                    <p className="text-sm text-gray-600">
                      Address: {order.customerAddress}
                    </p>

                    <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
                      <h3 className="text-xl font-bold text-purple-600">
                        Total: $
                        {Number(order.total || 0).toFixed(2)}
                      </h3>

                      {/* Invoice only for Delivered */}
                      {status === "Delivered" && (
                        <button
                          onClick={() => downloadInvoice(order)}
                          className="rounded-lg bg-purple-600 px-5 py-3 font-semibold text-white transition hover:bg-purple-700"
                        >
                          Download Invoice
                        </button>
                      )}

                      {/* Cancel only for Processing */}
                      {status === "Processing" && (
                        <button
                          onClick={() => {
                            const confirmed = window.confirm(
                              "Are you sure you want to cancel this order?"
                            );

                            if (confirmed) {
                              cancelOrder(order.orderId);
                            }
                          }}
                          className="rounded-lg bg-red-600 px-5 py-3 font-semibold text-white transition hover:bg-red-700"
                        >
                          Cancel Order
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </main>
  );
}