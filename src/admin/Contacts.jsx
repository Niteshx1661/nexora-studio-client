import { useEffect, useState } from "react";
import API from "../services/api";

const Contacts = () => {
  const [contacts, setContacts] = useState([]);

  useEffect(() => {
    API.get("/contacts").then((res) => setContacts(res.data));
  }, []);

  return (
    <>
      <h1 className="text-2xl font-bold mb-4">Contact Submissions</h1>
        <table className="w-full bg-white rounded-lg shadow overflow-hidden">
          <thead className="bg-gray-200 text-left">
            <tr>
              <th className="p-3">Name</th>
              <th className="p-3">Email</th>
              <th className="p-3">Mobile</th>
              <th className="p-3">City</th>
            </tr>
          </thead>
          <tbody>
            {contacts.map((c, i) => (
              <tr
                key={c._id}
                className={i % 2 === 0 ? "bg-gray-50" : "bg-white"}
              >
                <td className="p-3">{c.fullName}</td>
                <td className="p-3">{c.email}</td>
                <td className="p-3">{c.mobile}</td>
                <td className="p-3">{c.city}</td>
              </tr>
            ))}
          </tbody>
        </table>
    </>
  );
};

export default Contacts;
