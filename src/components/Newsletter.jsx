import { useState } from "react";
import API from "../services/api";

const Newsletter = () => {
  const [email, setEmail] = useState("");

  const subscribe = async () => {
    await API.post("/subscribers/subscribe", { email });
    alert("Subscribed successfully");
    setEmail("");
  };

  return (
    <section className="bg-blue-600 py-12 px-10 text-white text-center">
      <h2 className="text-2xl font-bold mb-4">
        Subscribe to our Newsletter
      </h2>
      <div className="flex justify-center gap-3">
        <input
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="p-2 text-black w-64"
          placeholder="Enter your email"
        />
        <button
          onClick={subscribe}
          className="bg-orange-500 px-6 py-2 rounded font-semibold"
        >
          Subscribe
        </button>
      </div>
    </section>
  );
};

export default Newsletter;
