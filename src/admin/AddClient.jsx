import { useState } from "react";
import API from "../services/api";

const AddClient = () => {
  const [form, setForm] = useState({
    name: "",
    designation: "",
    description: "",
    image: null,
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    const data = new FormData();
    Object.keys(form).forEach((key) => data.append(key, form[key]));
    await API.post("/clients/add", data);
    alert("Client added successfully");
  };

  return (
    <>
      <h1 className="text-2xl font-bold mb-4">Add Client</h1>
      <form onSubmit={handleSubmit} className="space-y-4 max-w-lg">
        <input className="border p-2 w-full" placeholder="Name"
          onChange={(e) => setForm({ ...form, name: e.target.value })} />
        <input className="border p-2 w-full" placeholder="Designation"
          onChange={(e) => setForm({ ...form, designation: e.target.value })} />
        <textarea className="border p-2 w-full" placeholder="Description"
          onChange={(e) => setForm({ ...form, description: e.target.value })} />
        <input type="file"
          onChange={(e) => setForm({ ...form, image: e.target.files[0] })} />
        <button className="bg-blue-600 text-white px-4 py-2 rounded">
          Add Client
        </button>
      </form>
    </>
  );
};

export default AddClient;
