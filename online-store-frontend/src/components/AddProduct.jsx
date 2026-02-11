import { useState } from "react";
import api from "../api/axios";

function AddProduct({ onProductAdded }) {
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [description, setDescription] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault(); // stop page refresh

    await api.post("/products", {
      name,
      price,
      description
    });

    setName("");
    setPrice("");
    setDescription("");
    onProductAdded(); // refresh list
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Add Product</h2>

      <input
        type="text"
        placeholder="Product Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <input
        type="number"
        placeholder="Price"
        value={price}
        onChange={(e) => setPrice(e.target.value)}
      />

      <input
        type="text"
        placeholder="Description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />

      <button type="submit">Add</button>
    </form>
  );
}

export default AddProduct;

// import { useState } from "react";

// function AddProduct({ onProductAdded }) {
//   const [name, setName] = useState("");
//   const [price, setPrice] = useState("");
//   const [description, setDescription] = useState("");

//   const handleSubmit = (e) => {
//     e.preventDefault(); // stop page refresh

//     fetch("http://localhost:5000/api/products", {
//       method: "POST",
//       headers: {
//         "Content-Type": "application/json"
//       },
//       body: JSON.stringify({
//         name,
//         price,
//         description
//       })
//     })
//       .then((res) => res.json())
//       .then(() => {
//         setName("");
//         setPrice("");
//         setDescription("");
//         onProductAdded(); // refresh list
//       });
//   };

//   return (
//     <form onSubmit={handleSubmit}>
//       <h2>Add Product</h2>

//       <input
//         type="text"
//         placeholder="Product Name"
//         value={name}
//         onChange={(e) => setName(e.target.value)}
//       />

//       <input
//         type="number"
//         placeholder="Price"
//         value={price}
//         onChange={(e) => setPrice(e.target.value)}
//       />

//       <input
//         type="text"
//         placeholder="Description"
//         value={description}
//         onChange={(e) => setDescription(e.target.value)}
//       />

//       <button type="submit">Add</button>
//     </form>
//   );
// }

// export default AddProduct;
