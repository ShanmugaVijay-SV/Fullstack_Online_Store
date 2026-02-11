import { useState, useEffect } from "react";
import api from "../api/axios"; 

function EditProduct({ product, onUpdated, onCancel }) {
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");

  // Load selected product into form
  useEffect(() => {
    if (product) {
      setName(product.name);
      setPrice(product.price);
    }
  }, [product]);

  // const handleUpdate = () => {
  //   fetch(`http://localhost:5000/api/products/${product.id}`, {
  //     method: "PUT",
  //     headers: {
  //       "Content-Type": "application/json"
  //     },
  //     body: JSON.stringify({ name, price })
  //   }).then(() => {
  //     onUpdated();
  //   });
  // };
  const handleUpdate = async () => {
    await api.put(`/products/${product.id}`, {
      name,
      price
    });

    onUpdated();
  };

  return (
    <div>
      <h3>Edit Product</h3>

      <input
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Name"
      />

      <input
        value={price}
        onChange={(e) => setPrice(e.target.value)}
        placeholder="Price"
      />

      <button onClick={handleUpdate}>Update</button>
      <button onClick={onCancel} style={{ marginLeft: "10px" }}>
        Cancel
      </button>
    </div>
  );
}

export default EditProduct;
