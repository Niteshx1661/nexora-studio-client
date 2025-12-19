import { useEffect, useState } from "react";
import API from "../services/api";

const Projects = () => {
  const [projects, setProjects] = useState([]);

  useEffect(() => {
    API.get("/projects")
      .then((res) => setProjects(res.data))
      .catch((err) => console.error(err));
  }, []);

  return (
    <section id="projects" className="py-16 px-10">
      <h2 className="text-3xl font-bold text-center mb-10">Our Projects</h2>

      <div className="grid md:grid-cols-3 gap-8">
        {projects.map((project) => (
          <div key={project._id} className="shadow rounded overflow-hidden">
            <img
              src={project.image}
              alt={project.name}
              className="h-48 w-full object-cover"
            />
            <div className="p-4">
              <h3 className="font-semibold text-lg">{project.name}</h3>
              <p className="text-sm text-gray-600">
                {project.description}
              </p>
              <button className="mt-3 text-orange-500 font-semibold">
                Read More
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Projects;
