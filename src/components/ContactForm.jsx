import { useState } from "react";
import API from "../services/api";

const ContactForm = () => {
  const [form, setForm] = useState({
    fullName: "",
    email: "",
    mobile: "",
    city: "",
  });

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    await API.post("/contacts/submit", form);
    alert("Contact form submitted successfully");
    setForm({ fullName: "", email: "", mobile: "", city: "" });
  };

  return (
    <section id="contact" className="py-16 px-10">
      <h2 className="text-3xl font-bold text-center mb-8">Contact Us</h2>

      <form
        onSubmit={handleSubmit}
        className="max-w-xl mx-auto grid gap-4"
      >
        <input
          name="fullName"
          value={form.fullName}
          onChange={handleChange}
          className="border p-2"
          placeholder="Full Name"
          required
        />
        <input
          name="email"
          value={form.email}
          onChange={handleChange}
          className="border p-2"
          placeholder="Email Address"
          required
        />
        <input
          name="mobile"
          value={form.mobile}
          onChange={handleChange}
          className="border p-2"
          placeholder="Mobile Number"
          required
        />
        <input
          name="city"
          value={form.city}
          onChange={handleChange}
          className="border p-2"
          placeholder="City"
          required
        />
        <button className="bg-blue-600 text-white py-2 rounded">
          Submit
        </button>
      </form>
    </section>
  );
};

export default ContactForm;
