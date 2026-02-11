import { useEffect, useState } from "react";
import AddProduct from "./AddProduct";
import EditProduct from "./EditProduct";
import api from "../api/axios";
import { getUserRole } from "../utils/auth";

function ProductList() {
  const [products, setProducts] = useState([]);
  const [editingProduct, setEditingProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const role = getUserRole();
  const isAdmin = role === "admin";

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const res = await api.get("/products");
      setProducts(res.data);
      setError("");
    } catch (err) {
      setError("Failed to load products");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const deleteProduct = async (id) => {
    try {
      await api.delete(`/products/${id}`);
      fetchProducts();
    } catch {
      alert("Delete failed");
    }
  };

  if (loading) return <p>Loading products...</p>;
  if (error) return <p style={{ color: "red" }}>{error}</p>;

  return (
    <div>
      {isAdmin && <AddProduct onProductAdded={fetchProducts} />}

      {editingProduct && (
        <EditProduct
          product={editingProduct}
          onUpdated={() => {
            fetchProducts();
            setEditingProduct(null);
          }}
          onCancel={() => setEditingProduct(null)}
        />
      )}

      <h2>Products</h2>

      <ul>
        {products.map((p) => (
          <li key={p.id}>
            {p.name} - ₹{p.price}

            {isAdmin && (
              <>
                <button
                  style={{ marginLeft: "10px" }}
                  onClick={() => setEditingProduct(p)}
                >
                  Edit
                </button>

                <button onClick={() => deleteProduct(p.id)}>
                  Delete
                </button>
              </>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default ProductList;
