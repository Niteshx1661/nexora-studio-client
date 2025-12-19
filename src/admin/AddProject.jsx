// import { useState } from "react";
// import API from "../services/api";

// const AddProject = () => {
//   const [form, setForm] = useState({
//     name: "",
//     description: "",
//     image: null,
//   });

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     const data = new FormData();
//     data.append("name", form.name);
//     data.append("description", form.description);
//     data.append("image", form.image);

//     await API.post("/projects/add", data);
//     alert("Project added successfully");
//   };

//   return (
//     <>
//       <h1 className="text-2xl font-bold mb-4">Add Project</h1>
//       <form onSubmit={handleSubmit} className="space-y-4 max-w-lg">
//         <input
//           className="border p-2 w-full"
//           placeholder="Project Name"
//           onChange={(e) => setForm({ ...form, name: e.target.value })}
//         />
//         <textarea
//           className="border p-2 w-full"
//           placeholder="Description"
//           onChange={(e) => setForm({ ...form, description: e.target.value })}
//         />
//         <input
//           type="file"
//           onChange={(e) => setForm({ ...form, image: e.target.files[0] })}
//         />
//         <button className="bg-blue-600 text-white px-4 py-2 rounded">
//           Add Project
//         </button>
//       </form>
//     </>
//   );
// };

// export default AddProject;


import { useState } from "react";
import API from "../services/api";

const AddProject = () => {
  const [form, setForm] = useState({
    name: "",
    description: "",
    image: null,
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    const data = new FormData();
    data.append("name", form.name);
    data.append("description", form.description);
    data.append("image", form.image);

    await API.post("/projects/add", data);
    alert("Project added successfully");
    setForm({ name: "", description: "", image: null });
  };

  return (
    <div className="max-w-xl bg-white p-8 rounded-lg shadow">
      <h1 className="text-2xl font-bold mb-6">Add Project</h1>

      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          className="w-full border rounded px-4 py-2"
          placeholder="Project Name"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          required
        />

        <textarea
          className="w-full border rounded px-4 py-2"
          placeholder="Project Description"
          rows="4"
          value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
          required
        />

        <input
          type="file"
          onChange={(e) => setForm({ ...form, image: e.target.files[0] })}
          required
        />

        <button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded">
          ➕ Add Project
        </button>
      </form>
    </div>
  );
};

export default AddProject;
