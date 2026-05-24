"use client";

import { useEffect, useState } from "react";

export default function Home() {
  const [products, setProducts] = useState<any[]>([]);
  const [name, setName] = useState("");
  const [quantity, setQuantity] = useState("");
  const [search, setSearch] = useState("");
  const [darkMode, setDarkMode] = useState(true);

  const [editId, setEditId] = useState("");
  const [editName, setEditName] = useState("");

  async function fetchProducts() {
    const res = await fetch("/api/products");
    const data = await res.json();
    setProducts(data);
  }

  useEffect(() => {
    fetchProducts();
  }, []);

  async function addProduct() {
    if (!name || !quantity) return;

    await fetch("/api/products", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        name,
        quantity,
      }),
    });

    setName("");
    setQuantity("");

    fetchProducts();
  }

  async function deleteProduct(id: string) {
    await fetch("/api/products", {
      method: "DELETE",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ id }),
    });

    fetchProducts();
  }

  async function updateProduct(id: string) {
    if (!editName) return;

    await fetch("/api/products", {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        id,
        name: editName,
      }),
    });

    setEditId("");
    setEditName("");

    fetchProducts();
  }

  async function reserveProduct(productId: string) {
    const res = await fetch("/api/reservations", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        productId,
        quantity: 1,
      }),
    });

    const data = await res.json();

    if (res.status === 409) {
      alert("Not enough stock");
      return;
    }

    alert("Reservation created");

    fetchProducts();
  }

  return (
    <div
      style={{
        minHeight: "100vh",
        backgroundColor: darkMode ? "#111827" : "#f3f4f6",
        color: darkMode ? "white" : "black",
        padding: "40px",
        fontFamily: "Arial",
      }}
    >
      <h1
        style={{
          fontSize: "40px",
          marginBottom: "20px",
        }}
      >
        Inventory Products
      </h1>

      <button
        onClick={() => setDarkMode(!darkMode)}
        style={{
          padding: "10px 20px",
          marginBottom: "20px",
          border: "none",
          borderRadius: "8px",
          cursor: "pointer",
          backgroundColor: darkMode ? "#facc15" : "#111827",
          color: darkMode ? "black" : "white",
        }}
      >
        {darkMode ? "Light Mode" : "Dark Mode"}
      </button>

      <div
        style={{
          display: "flex",
          gap: "20px",
          marginBottom: "30px",
          flexWrap: "wrap",
        }}
      >
        <div
          style={{
            backgroundColor: "#2563eb",
            padding: "20px",
            borderRadius: "10px",
            width: "220px",
          }}
        >
          <h3>Total Products</h3>
          <h1>{products.length}</h1>
        </div>

        <div
          style={{
            backgroundColor: "#059669",
            padding: "20px",
            borderRadius: "10px",
            width: "220px",
          }}
        >
          <h3>Total Quantity</h3>
          <h1>
            {products.reduce(
              (total, product) => total + product.quantity,
              0
            )}
          </h1>
        </div>
      </div>

      <div
        style={{
          display: "flex",
          gap: "10px",
          marginBottom: "20px",
          flexWrap: "wrap",
        }}
      >
        <input
          type="text"
          placeholder="Enter product"
          value={name}
          onChange={(e) => setName(e.target.value)}
          style={{
            padding: "12px",
            width: "200px",
            borderRadius: "8px",
            border: "none",
            fontSize: "16px",
          }}
        />

        <input
          type="number"
          placeholder="Quantity"
          value={quantity}
          onChange={(e) => setQuantity(e.target.value)}
          style={{
            padding: "12px",
            width: "120px",
            borderRadius: "8px",
            border: "none",
            fontSize: "16px",
          }}
        />

        <button
          onClick={addProduct}
          style={{
            padding: "12px 20px",
            borderRadius: "8px",
            border: "none",
            backgroundColor: "#2563eb",
            color: "white",
            cursor: "pointer",
            fontSize: "16px",
          }}
        >
          Add Product
        </button>
      </div>

      <div style={{ marginBottom: "20px" }}>
        <input
          type="text"
          placeholder="Search product"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{
            padding: "12px",
            width: "250px",
            borderRadius: "8px",
            border: "none",
            fontSize: "16px",
          }}
        />
      </div>

      <div
        style={{
          display: "grid",
          gap: "15px",
        }}
      >
        {products
          .filter((product) =>
            product.name.toLowerCase().includes(search.toLowerCase())
          )
          .map((product) => (
            <div
              key={product.id}
              style={{
                backgroundColor: darkMode ? "#1f2937" : "white",
                padding: "20px",
                borderRadius: "10px",
              }}
            >
              <h2>{product.name}</h2>

              <p
                style={{
                  color:
                    product.quantity < 5
                      ? "red"
                      : product.quantity <= 10
                      ? "yellow"
                      : "lightgreen",
                  fontWeight: "bold",
                }}
              >
                Quantity: {product.quantity}
              </p>

              {product.quantity < 5 && (
                <p
                  style={{
                    color: "red",
                    fontWeight: "bold",
                  }}
                >
                  Low Stock
                </p>
              )}

              <div
                style={{
                  display: "flex",
                  gap: "10px",
                  marginTop: "10px",
                  flexWrap: "wrap",
                }}
              >
                <input
                  type="text"
                  placeholder="Update product"
                  value={editId === product.id ? editName : ""}
                  onChange={(e) => {
                    setEditId(product.id);
                    setEditName(e.target.value);
                  }}
                  style={{
                    padding: "10px",
                    borderRadius: "8px",
                    border: "none",
                  }}
                />

                <button
                  onClick={() => updateProduct(product.id)}
                  style={{
                    backgroundColor: "green",
                    color: "white",
                    border: "none",
                    padding: "10px",
                    borderRadius: "8px",
                    cursor: "pointer",
                  }}
                >
                  Update
                </button>

                <button
                  onClick={() => deleteProduct(product.id)}
                  style={{
                    backgroundColor: "red",
                    color: "white",
                    border: "none",
                    padding: "10px",
                    borderRadius: "8px",
                    cursor: "pointer",
                  }}
                >
                  Delete
                </button>

                <button
                  onClick={() => reserveProduct(product.id)}
                  style={{
                    backgroundColor: "orange",
                    color: "white",
                    border: "none",
                    padding: "10px",
                    borderRadius: "8px",
                    cursor: "pointer",
                  }}
                >
                  Reserve
                </button>
              </div>
            </div>
          ))}
      </div>
    </div>
  );
}