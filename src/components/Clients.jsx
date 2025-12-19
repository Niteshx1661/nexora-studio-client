import { useEffect, useState } from "react";
import API from "../services/api";

const Clients = () => {
  const [clients, setClients] = useState([]);

  useEffect(() => {
    API.get("/clients")
      .then((res) => setClients(res.data))
      .catch((err) => console.error(err));
  }, []);

  return (
    <section id="clients" className="bg-gray-50 py-16 px-10">
      <h2 className="text-3xl font-bold text-center mb-10">Happy Clients</h2>

      <div className="grid md:grid-cols-4 gap-6">
        {clients.map((client) => (
          <div key={client._id} className="bg-white p-6 rounded shadow text-center">
            <img
              src={client.image}
              alt={client.name}
              className="w-16 h-16 rounded-full mx-auto mb-4 object-cover"
            />
            <p className="text-sm text-gray-600">
              {client.description}
            </p>
            <h4 className="mt-3 font-semibold">{client.name}</h4>
            <span className="text-xs text-gray-500">
              {client.designation}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Clients;
