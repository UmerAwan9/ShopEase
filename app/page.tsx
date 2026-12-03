"use client";

import { useState, useEffect } from "react";

const products = [
  {
    id: 1,
    name: "Premium Headphones",
    category: "Electronics",
    price: 89,
    oldPrice: 120,
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600",
  },
  {
    id: 2,
    name: "Smart Watch Pro",
    category: "Accessories",
    price: 129,
    oldPrice: 160,
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600",
  },
  {
    id: 3,
    name: "Wireless Speaker",
    category: "Electronics",
    price: 59,
    oldPrice: 85,
    image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=600",
  },
  {
    id: 4,
    name: "Classic Sneakers",
    category: "Fashion",
    price: 75,
    oldPrice: 100,
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600",
  },
];

export default function Page() {
  const [cart, setCart] = useState<
    {
      id: number;
      name: string;
      price: number;
      image: string;
      quantity: number;
    }[]
  >(() => []);

  const [isCartOpen, setIsCartOpen] = useState(false);
  const [notification, setNotification] = useState("");
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [orderId, setOrderId] = useState("");
  const [customerName, setCustomerName] = useState("");
  const [customerEmail, setCustomerEmail] = useState("");
  const [customerAddress, setCustomerAddress] = useState("");
  const [orders, setOrders] = useState<any[]>([]);
  const [isOrdersLoaded, setIsOrdersLoaded] = useState(false);
  const [checkoutError, setCheckoutError] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedProduct, setSelectedProduct] = useState<(typeof products)[number] | null>(null);
  const [isCartLoaded, setIsCartLoaded] = useState(false);
  const [wishlist, setWishlist] = useState<number[]>([]);
  const [isWishlistLoaded, setIsWishlistLoaded] = useState(false);

  useEffect(() => {
  try {
    const savedOrders = localStorage.getItem("shopease-orders");

    if (savedOrders) {
      setOrders(JSON.parse(savedOrders));
    }
  } catch (error) {
    console.error("Could not load orders:", error);
  } finally {
    setIsOrdersLoaded(true);
  }
}, []);

  useEffect(() => {
    if (!notification) return;

    const timer = setTimeout(() => {
      setNotification("");
    }, 2500);

    return () => clearTimeout(timer);
  }, [notification]);
  const addToCart = (product: (typeof products)[number]) => {
    setCart((prevCart) => {
      const existingProduct = prevCart.find((item) => item.id === product.id);

      if (existingProduct) {
        return prevCart.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item,
        );
      }

      return [...prevCart, { ...product, quantity: 1 }];
    });

    setNotification(`${product.name} added to cart!`);
  };

  const toggleWishlist = (productId: number) => {
  setWishlist((prev) =>
    prev.includes(productId)
      ? prev.filter((id) => id !== productId)
      : [...prev, productId]
  );
};

  useEffect(() => {
  try {
    const savedCart = localStorage.getItem("shopease-cart");

    if (savedCart) {
      setCart(JSON.parse(savedCart));
    }
  } catch (error) {
    console.error("Could not load cart:", error);
  } finally {
    setIsCartLoaded(true);
  }
}, []);

useEffect(() => {
  if (!isCartLoaded) return;

  localStorage.setItem("shopease-cart", JSON.stringify(cart));
}, [cart, isCartLoaded]);

  const filteredProducts = products.filter((product) => {

  const matchesSearch = product.name
    .toLowerCase()
    .includes(searchTerm.toLowerCase());

  const matchesCategory =
    selectedCategory === "All" ||
    product.category === selectedCategory;

  return matchesSearch && matchesCategory;
});

useEffect(() => {
  try {
    const savedWishlist = localStorage.getItem("shopease-wishlist");

    if (savedWishlist) {
      setWishlist(JSON.parse(savedWishlist));
    }
  } catch (error) {
    console.error("Could not load wishlist:", error);
  } finally {
    setIsWishlistLoaded(true);
  }
}, []);

useEffect(() => {
  if (!isWishlistLoaded) return;

  localStorage.setItem(
    "shopease-wishlist",
    JSON.stringify(wishlist)
  );
}, [wishlist, isWishlistLoaded]);

  return (
    <main
  style={{
    fontFamily: "Arial, sans-serif",
    color: "#172033",
    background: "#ffffff",
    minHeight: "100vh",
  }}
>
      {notification && (
        <div className="fixed right-5 top-5 z-[100] flex items-center gap-3 rounded-xl bg-green-600 px-6 py-4 text-white shadow-2xl">
          <span className="text-xl">✓</span>

          <span className="font-semibold">{notification}</span>

          <button
            onClick={() => setNotification("")}
            className="ml-2 font-bold"
          >
            ✕
          </button>
        </div>
      )}

      <nav
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          padding: "22px 7%",
          background: "#ffffff",
          borderBottom: "1px solid #e5e7eb",
          flexWrap: "wrap",
          gap: 15,
        }}
      >
        <h2
          style={{
            color: "#635bdb",
            margin: 0,
            fontSize: 26,
            fontWeight: "bold",
          }}
        >
          ShopEase.
        </h2>

        <div
          style={{
            display: "flex",
            gap: 28,
            alignItems: "center",
            flexWrap: "wrap",
          }}
        >
          <a
            href="#"
            style={{
              color: "#172033",
              textDecoration: "none",
              fontWeight: 600,
            }}
          >
            Home
          </a>

          <a
            href="#products"
            style={{
              color: "#172033",
              textDecoration: "none",
              fontWeight: 600,
            }}
          >
            Products
          </a>

          <a
            href="#about"
            style={{
              color: "#172033",
              textDecoration: "none",
              fontWeight: 600,
            }}
          >
            About
          </a>

          <a
  href="/wishlist"
  className="font-semibold text-gray-800 hover:text-red-500"
>
  ♥ Wishlist ({wishlist.length})
</a>

          <a
  href="/orders"
  className="font-semibold text-gray-800 hover:text-purple-600"
>
  📦 My Orders
</a>

          <button
            onClick={() => setIsCartOpen(!isCartOpen)}
            className="rounded-lg bg-purple-600 px-5 py-2 text-white hover:bg-purple-700"
          >
            Cart ({cart.reduce((total, item) => total + item.quantity, 0)})
          </button>
        </div>
      </nav>

      <section
        style={{
          background: "#f2f1ff",
          padding: "75px 7%",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          flexWrap: "wrap",
          gap: 30,
        }}
      >
        <div style={{ maxWidth: 500 }}>
          <p style={{ color: "#635bdb", fontWeight: "bold" }}>
            WELCOME TO SHOEASE
          </p>

          <h1 style={{ fontSize: "clamp(38px, 6vw, 58px)", lineHeight: 1.1 }}>
            Discover Products You'll Love.
          </h1>

          <p style={{ color: "#667085", lineHeight: 1.8 }}>
            Explore our collection of quality products, modern accessories and
            everyday essentials.
          </p>

          <a
            href="#products"
            style={{
              display: "inline-block",
              background: "#635bdb",
              color: "white",
              padding: "14px 25px",
              borderRadius: 8,
              textDecoration: "none",
              marginTop: 15,
            }}
          >
            Shop Now →
          </a>
        </div>

        <div
          style={{
            fontSize: 125,
            background: "white",
            borderRadius: 25,
            padding: 35,
          }}
        >
          🛍️
        </div>
      </section>

      

<section id="products" style={{ padding: "65px 7%", background: "#ffffff" }}>
  <div style={{ textAlign: "center", marginBottom: 35 }}>
    <p style={{ color: "#635bdb", fontWeight: "bold" }}>
      OUR COLLECTION
    </p>

    <h2 style={{ fontSize: 34, color: "#172033" }}>
      Featured Products
    </h2>

    <p style={{ color: "#667085" }}>
      Explore our popular products.
    </p>
  </div>

  {/* Search Bar */}
  <div
    style={{
      display: "flex",
      justifyContent: "center",
      gap: 12,
      flexWrap: "wrap",
      marginBottom: 35,
    }}
  >
    <input
      type="text"
      placeholder="Search products..."
      value={searchTerm}
      onChange={(e) => setSearchTerm(e.target.value)}
      style={{
        width: "100%",
        maxWidth: 500,
        padding: "14px 18px",
        border: "1px solid #9ca3af",
        borderRadius: 10,
        background: "#ffffff",
        color: "#172033",
        fontSize: 16,
        outline: "none",
      }}
    />

    <select
      value={selectedCategory}
      onChange={(e) => setSelectedCategory(e.target.value)}
      style={{
        padding: "14px 18px",
        border: "1px solid #9ca3af",
        borderRadius: 10,
        background: "#ffffff",
        color: "#172033",
        fontSize: 16,
        cursor: "pointer",
      }}
    >
      <option value="All">All Categories</option>
      <option value="Electronics">Electronics</option>
      <option value="Fashion">Fashion</option>
      <option value="Accessories">Accessories</option>
    </select>
  </div>

  {/* Separate Product Grid */}
  <div
    style={{
      display: "grid",
      gridTemplateColumns: "repeat(auto-fill, minmax(230px, 260px))",
      justifyContent: "center",
      gap: 24,
      maxWidth: 1200,
      margin: "0 auto",
    }}
  >
    {filteredProducts.map((product) => (
      <div
        key={product.id}
        style={{
          border: "1px solid #374151",
          borderRadius: 14,
          padding: 12,
          background: "#ffffff",
          boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
        }}
      >
        <div
          style={{
            height: 180,
            overflow: "hidden",
            borderRadius: 10,
            background: "#f5f4ff",
          }}
        >
          <img
            src={product.image}
            alt={product.name}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
            }}
          />
        </div>

        <p style={{ color: "#635bdb", fontSize: 13 }}>
          {product.category}
        </p>

        <h3 style={{ color: "#172033", fontSize: 18 }}>
          {product.name}
        </h3>

        <p style={{ marginTop: 8, color: "#172033" }}>
          <strong style={{ color: "#635bdb" }}>
            ${product.price}
          </strong>{" "}
          <span
            style={{
              color: "#9ca3af",
              textDecoration: "line-through",
            }}
          >
            ${product.oldPrice}
          </span>
        </p>

        <button
  onClick={() => toggleWishlist(product.id)}
  className={`mb-3 w-full rounded-lg border-2 px-4 py-2 font-semibold transition ${
    wishlist.includes(product.id)
      ? "border-red-500 bg-red-50 text-red-600"
      : "border-gray-300 bg-white text-gray-700 hover:border-red-400"
  }`}
>
  {wishlist.includes(product.id)
    ? "♥ Added to Wishlist"
    : "♡ Add to Wishlist"}
</button>

        <button
  onClick={() => setSelectedProduct(product)}
  className="mt-3 w-full rounded-lg border-2 border-purple-600 bg-white px-4 py-3 font-semibold text-purple-600 transition hover:bg-purple-50"
>
  View Details
</button>
        
        <button
          onClick={() => addToCart(product)}
          className="mt-3 w-full rounded-lg bg-purple-600 px-4 py-3 font-semibold text-white transition-all duration-200 hover:-translate-y-1 hover:bg-purple-700 hover:shadow-lg active:scale-95"
        >
          Add to Cart +
        </button>
      </div>
    ))}

    {filteredProducts.length === 0 && (
      <p
        style={{
          gridColumn: "1 / -1",
          textAlign: "center",
          padding: 30,
          color: "#667085",
        }}
      >
        No products found.
      </p>
    )}
  </div>
</section>

      
{selectedProduct && (
  <div className="fixed inset-0 z-[70] flex items-center justify-center bg-black/60 p-4">
    <div className="w-full max-w-lg max-h-[85vh] overflow-y-auto rounded-2xl bg-white p-5 text-gray-900 shadow-2xl">
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-2xl font-bold">
          Product Details
        </h2>

        <button
          onClick={() => setSelectedProduct(null)}
          className="rounded-lg bg-gray-100 px-3 py-2 text-gray-700 hover:bg-red-100 hover:text-red-600"
        >
          ✕
        </button>
      </div>

      <img
        src={selectedProduct.image}
        alt={selectedProduct.name}
        className="mb-4 h-44 w-full rounded-xl object-cover"
      />

      <p className="mb-2 text-sm font-semibold text-purple-600">
        {selectedProduct.category}
      </p>

      <h3 className="text-2xl font-bold">
        {selectedProduct.name}
      </h3>

      <div className="mt-3 flex items-center gap-3">
        <span className="text-2xl font-bold text-purple-600">
          ${selectedProduct.price}
        </span>

        <span className="text-gray-400 line-through">
          ${selectedProduct.oldPrice}
        </span>
      </div>

      <p className="mt-4 leading-7 text-gray-600">
        Discover premium quality and modern design with this
        amazing product. Perfect for your everyday needs.
      </p>

      <button
        onClick={() => {
          addToCart(selectedProduct);
          setSelectedProduct(null);
        }}
        className="mt-6 w-full rounded-lg bg-purple-600 py-3 font-semibold text-white hover:bg-purple-700"
      >
        Add to Cart +
      </button>
    </div>
  </div>
)}

      {isCartOpen && (
        <div className="fixed inset-0 z-50 flex justify-end bg-black/50">
          <div className="h-full w-full max-w-md overflow-y-auto bg-white p-6 text-gray-900 shadow-xl">
            <div className="mb-6 flex items-center justify-between">
              <h2 className="text-2xl font-bold">My Cart</h2>

              <button
                onClick={() => setIsCartOpen(false)}
                className="text-2xl text-gray-600 hover:text-red-500"
              >
                ✕
              </button>
            </div>

            {cart.length === 0 ? (
              <p className="text-gray-500">Your cart is empty.</p>
            ) : (
              <>
                {cart.map((item) => (
                  <div
                    key={item.id}
                    className="mb-4 flex items-center gap-4 border-b pb-4"
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                      className="h-20 w-20 rounded-lg object-cover"
                    />

                    <div className="flex-1">
                      <h3 className="font-semibold">{item.name}</h3>
                      <p>${item.price}</p>
                      <div className="mt-2 flex items-center gap-3">
                        <button
                          onClick={() =>
                            setCart((prevCart) =>
                              prevCart.map((product) =>
                                product.id === item.id
                                  ? {
                                      ...product,
                                      quantity: Math.max(
                                        1,
                                        product.quantity - 1,
                                      ),
                                    }
                                  : product,
                              ),
                            )
                          }
                          className="h-8 w-8 rounded bg-gray-200 font-bold hover:bg-gray-300"
                        >
                          -
                        </button>

                        <span className="font-semibold">{item.quantity}</span>

                        <button
                          onClick={() =>
                            setCart((prevCart) =>
                              prevCart.map((product) =>
                                product.id === item.id
                                  ? {
                                      ...product,
                                      quantity: product.quantity + 1,
                                    }
                                  : product,
                              ),
                            )
                          }
                          className="h-8 w-8 rounded bg-purple-600 font-bold text-white hover:bg-purple-700"
                        >
                          +
                        </button>
                      </div>

                      <button
                        onClick={() =>
                          setCart((prevCart) =>
                            prevCart.filter(
                              (product) => product.id !== item.id,
                            ),
                          )
                        }
                        className="mt-3 rounded-lg border border-red-200 bg-red-50 px-4 py-2 text-sm font-semibold text-red-600 transition-all duration-200 hover:border-red-500 hover:bg-red-600 hover:text-white active:scale-95"
                      >
                        🗑 Remove
                      </button>
                    </div>
                  </div>
                ))}

                <div className="mt-6">
                  <h3 className="text-xl font-bold">
                    Total: $
                    {cart.reduce(
                      (total, item) => total + item.price * item.quantity,
                      0,
                    )}
                  </h3>

                  <button
  onClick={() => {
    setIsCartOpen(false);
    setIsCheckoutOpen(true);
    setOrderPlaced(false);
  }}
  className="mt-4 w-full rounded-lg bg-purple-600 py-3 font-semibold text-white transition hover:bg-purple-700"
>
  Proceed to Checkout →
</button>
                </div>
              </>
            )}
          </div>
        </div>
      )}

      {isCheckoutOpen && (
  <div className="fixed inset-0 z-[60] overflow-y-auto bg-gray-100 p-5">
    <div className="mx-auto max-w-3xl rounded-2xl bg-white p-6 shadow-xl">

      <div className="mb-6 flex items-center justify-between">
        <h2 className="text-2xl font-bold text-gray-900">
          Checkout
        </h2>

        <button
          onClick={() => setIsCheckoutOpen(false)}
          className="rounded-lg bg-gray-100 px-4 py-2 text-gray-700 hover:bg-gray-200"
        >
          Back
        </button>
      </div>

      {orderPlaced ? (
  <div className="py-10 text-center">
    <div className="mb-4 text-6xl">✅</div>

    <h2 className="text-2xl font-bold text-green-600">
      Order Placed Successfully!
    </h2>

    <p className="mt-3 text-gray-500">
      Thank you for shopping with ShopEase.
    </p>

    <div className="mx-auto mt-8 max-w-md rounded-xl border border-gray-200 bg-gray-50 p-5 text-left">
      <h3 className="mb-4 text-lg font-bold text-gray-800">
        Order Details
      </h3>

      <p className="mb-3 text-sm text-gray-500">Order ID</p>
      <p className="mb-4 font-bold text-purple-600">
        {orderId}
      </p>

      <p className="mb-2 text-gray-600">
        <strong>Name:</strong> {customerName}
      </p>

      <p className="mb-2 text-gray-600">
        <strong>Email:</strong> {customerEmail}
      </p>

      <p className="text-gray-600">
        <strong>Address:</strong> {customerAddress}
      </p>
    </div>

    <button
      onClick={() => {
        setOrderPlaced(false);
        setIsCheckoutOpen(false);
        setCustomerName("");
        setCustomerEmail("");
        setCustomerAddress("");
        setCheckoutError("");
      }}
      className="mt-6 rounded-lg bg-purple-600 px-6 py-3 font-semibold text-white hover:bg-purple-700"
    >
      Continue Shopping
    </button>
  </div>
) : (
        <>
          <div className="mb-8">
  <h3 className="mb-4 text-lg font-bold text-gray-800">
    Customer Details
  </h3>

  <div className="space-y-4">
    <input
      type="text"
      placeholder="Full Name"
      value={customerName}
      onChange={(e) => setCustomerName(e.target.value)}
      className="w-full rounded-lg border border-gray-300 p-3 text-gray-900 outline-none focus:border-purple-600"
    />

    <input
      type="email"
      placeholder="Email Address"
      value={customerEmail}
      onChange={(e) => setCustomerEmail(e.target.value)}
      className="w-full rounded-lg border border-gray-300 p-3 text-gray-900 outline-none focus:border-purple-600"
    />

    <textarea
      placeholder="Delivery Address"
      value={customerAddress}
      onChange={(e) => setCustomerAddress(e.target.value)}
      rows={3}
      className="w-full rounded-lg border border-gray-300 p-3 text-gray-900 outline-none focus:border-purple-600"
    />
  </div>
</div>
          <h3 className="mb-4 text-lg font-bold text-gray-800">
            Order Summary
          </h3>

          {cart.map((item) => (
            <div
              key={item.id}
              className="mb-4 flex items-center gap-4 border-b pb-4"
            >
              <img
                src={item.image}
                alt={item.name}
                className="h-16 w-16 rounded-lg object-cover"
              />

              <div className="flex-1">
                <h4 className="font-semibold text-gray-800">
                  {item.name}
                </h4>
                <p className="text-sm text-gray-500">
                  Quantity: {item.quantity}
                </p>
              </div>

              <p className="font-bold text-gray-800">
                ${item.price * item.quantity}
              </p>
            </div>
          ))}

          <div className="mt-6 flex justify-between text-xl font-bold text-gray-900">
            <span>Total Amount</span>
            <span>
              ${cart.reduce(
                (total, item) =>
                  total + item.price * item.quantity,
                0
              )}
            </span>
          </div>
          
          {checkoutError && (
  <p className="mb-3 text-center font-semibold text-red-600">
    {checkoutError}
  </p>
)}

          <button
            disabled={cart.length === 0}
            onClick={() => {
              const newOrderId =
  "SE" + Math.floor(100000 + Math.random() * 900000);

setOrderId(newOrderId);
  if (
    !customerName.trim() ||
    !customerEmail.trim() ||
    !customerAddress.trim()
  ) {
    setCheckoutError("Please fill in all customer details.");
    return;
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(customerEmail)) {
    setCheckoutError("Please enter a valid email address.");
    return;
  }

  setCheckoutError("");

const newOrder = {
  orderId: newOrderId,
  customerName: customerName,
  customerEmail: customerEmail,
  customerAddress: customerAddress,
  items: [...cart],
  total: cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  ),
  date: new Date().toLocaleString(),
  status: "Processing",
};

const updatedOrders = [newOrder, ...orders];

setOrders(updatedOrders);

localStorage.setItem(
  "shopease-orders",
  JSON.stringify(updatedOrders)
);

setOrderPlaced(true);
setCart([]);
}}
            className="mt-8 w-full rounded-lg bg-purple-600 py-4 font-bold text-white transition hover:bg-purple-700 disabled:cursor-not-allowed disabled:bg-gray-400"
          >
            Place Demo Order
          </button>

          <p className="mt-3 text-center text-sm text-gray-400">
            Demo checkout — no real payment will be processed.
          </p>
        </>
      )}
    </div>
  </div>
)}

      <section
        id="about"
        style={{
          background: "#172033",
          color: "white",
          padding: "45px 7%",
          textAlign: "center",
        }}
      >
        <h2>Shopping Made Simple.</h2>
        <p style={{ color: "#cbd0dc" }}>
          Quality products. Great experience. Easy shopping.
        </p>
      </section>

      <footer
        style={{
          padding: 22,
          textAlign: "center",
          color: "#777",
        }}
      >
        © 2026 ShopEase. All rights reserved.
      </footer>
    </main>
  );
}
