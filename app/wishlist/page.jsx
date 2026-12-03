
"use client";

import { useEffect, useState } from "react";

const products = [
  {
    id: 1,
    name: "Premium Headphones",
    price: 89,
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600",
  },
  {
    id: 2,
    name: "Smart Watch Pro",
    price: 129,
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600",
  },
  {
    id: 3,
    name: "Wireless Speaker",
    price: 59,
    image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=600",
  },
  {
    id: 4,
    name: "Classic Sneakers",
    price: 75,
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600",
  },
];

export default function WishlistPage() {
  const [wishlist, setWishlist] = useState([]);
  const [cart, setCart] = useState([]);
  const [cartMessage, setCartMessage] = useState("");

  useEffect(() => {
  if (!cartMessage) return;

  const timer = setTimeout(() => {
    setCartMessage("");
  }, 2000);

  return () => clearTimeout(timer);
}, [cartMessage]);

  useEffect(() => {
  const savedWishlist = localStorage.getItem("shopease-wishlist");
  const savedCart = localStorage.getItem("shopease-cart");

  if (savedWishlist) {
    setWishlist(JSON.parse(savedWishlist));
  }

  if (savedCart) {
    setCart(JSON.parse(savedCart));
  }
}, []);

  const removeItem = (id) => {
    const updated = wishlist.filter((item) => item !== id);

    setWishlist(updated);
    localStorage.setItem(
      "shopease-wishlist",
      JSON.stringify(updated)
    );
  };

  const addToCart = (product) => {
  const existingProduct = cart.find(
    (item) => item.id === product.id
  );

  let updatedCart;

  if (existingProduct) {
    updatedCart = cart.map((item) =>
      item.id === product.id
        ? { ...item, quantity: item.quantity + 1 }
        : item
    );
  } else {
    updatedCart = [
      ...cart,
      {
        id: product.id,
        name: product.name,
        price: product.price,
        image: product.image,
        quantity: 1,
      },
    ];
  }

  setCart(updatedCart);

  localStorage.setItem(
    "shopease-cart",
    JSON.stringify(updatedCart)
  );

  const updatedWishlist = wishlist.filter(
    (id) => id !== product.id
  );

  setWishlist(updatedWishlist);

  localStorage.setItem(
    "shopease-wishlist",
    JSON.stringify(updatedWishlist)
  );

  setCartMessage(`${product.name} added to cart!`);
};

  const wishlistProducts = products.filter((product) =>
    wishlist.includes(product.id)
  );

  return (
    <main className="min-h-screen bg-gray-50 p-8">
        {cartMessage && (
  <div className="fixed right-5 top-5 z-50 rounded-xl bg-green-600 px-6 py-4 font-semibold text-white shadow-xl">
    ✓ {cartMessage}
    <button
      onClick={() => setCartMessage("")}
      className="ml-4 font-bold"
    >
      ✕
    </button>
  </div>
)}
      <div className="mx-auto max-w-6xl">
        <div className="mb-8 flex items-center justify-between">
          <h1 className="text-3xl font-bold text-gray-900">
            ❤️ My Wishlist ({wishlistProducts.length})
          </h1>

          <a
            href="/"
            className="rounded-lg bg-purple-600 px-5 py-3 text-white"
          >
            Continue Shopping
          </a>
        </div>

        {wishlistProducts.length === 0 ? (
          <p className="py-16 text-center text-gray-500">
            Your wishlist is empty.
          </p>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {wishlistProducts.map((product) => (
              <div
                key={product.id}
                className="rounded-xl bg-white p-4 shadow"
              >
                <img
                  src={product.image}
                  alt={product.name}
                  className="h-48 w-full rounded-lg object-cover"
                />

                <h2 className="mt-4 text-lg font-bold text-gray-900">
                  {product.name}
                </h2>

                <p className="mt-2 font-bold text-purple-600">
                  ${product.price}
                </p>

                <button
                  onClick={() => removeItem(product.id)}
                  className="mt-4 w-full rounded-lg bg-red-500 py-3 text-white hover:bg-red-600"
                >
                  ♥ Remove
                </button>
                <button
  onClick={() => addToCart(product)}
  className="mt-3 w-full rounded-lg bg-purple-600 px-4 py-3 font-semibold text-white transition hover:bg-purple-700 active:scale-95"
>
  Add to Cart +
</button>
              </div>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
