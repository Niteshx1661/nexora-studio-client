import { useEffect, useState } from "react";
import API from "../services/api";

const Subscribers = () => {
  const [subs, setSubs] = useState([]);

  useEffect(() => {
    API.get("/subscribers").then((res) => setSubs(res.data));
  }, []);

  return (
    <>
      <h1 className="text-2xl font-bold mb-4">Newsletter Subscribers</h1>
      <ul className="list-disc pl-6">
        {subs.map((s) => (
          <li key={s._id}>{s.email}</li>
        ))}
      </ul>
    </>
  );
};

export default Subscribers;
