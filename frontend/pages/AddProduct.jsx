// QUESTION 6: ADD PRODUCT PAGE

import { useState } from "react";

function AddProduct() {
  const [title, setTitle] = useState("");
  const [price, setPrice] = useState("");
  const [image, setImage] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Validation
    if (!title || !price || !image || price <= 0) {
      setMessage("Invalid input");
      return;
    }

    await fetch("/products", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title, price, image })
    });

    setMessage("Product added successfully");

    // Clear form
    setTitle("");
    setPrice("");
    setImage("");
  };

  return (
    <form onSubmit={handleSubmit}>
      <input value={title} onChange={e => setTitle(e.target.value)} />
      <input value={price} onChange={e => setPrice(e.target.value)} />
      <input value={image} onChange={e => setImage(e.target.value)} />
      <button>Add Product</button>
      <p>{message}</p>
    </form>
  );
}

export default AddProduct;
