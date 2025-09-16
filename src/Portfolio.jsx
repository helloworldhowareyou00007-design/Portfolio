import React, { useState } from "react";

const projects = [
  {
    title: "ATM Transaction System",
    description:
      "Secure ATM software for handling withdrawal, deposit, and balance inquiry with PIN authentication.",
    type: "Course Project",
    domain: "DBMS / Java",
    tech: ["Java", "MySQL", "HTML", "CSS"],
    github: "#",
    demo: "#",
  },
  {
    title: "Online Food Delivery System",
    description:
      "Python Tkinter-based GUI project for order management, billing, and live order tracking.",
    type: "Course Project",
    domain: "Data Structures (Python)",
    tech: ["Python", "Tkinter", "CSV"],
    github: "https://github.com/helloworldhowareyou00007-design/python-project.git",
    demo: "#",
  },
  {
    title: "FitnessPoint Website",
    description:
      "Responsive web platform promoting health and fitness services with programs and trainer info.",
    type: "Personal Project",
    domain: "Frontend Web Development",
    tech: ["HTML", "CSS", "JavaScript"],
    github: "https://helloworldhowareyou00007-design.github.io/html-website2/",
    demo: "#",
  },
  {
    title: "Courier & Delivery Tracking System",
    description:
      "Java console app to add, track, update, and manage courier deliveries with status updates.",
    type: "Course Project",
    domain: "Core Java / OOP",
    tech: ["Java", "Collections Framework"],
    github: "#",
    demo: "#",
  },
];

function Portfolio() {
  const [filters, setFilters] = useState({ type: [], domain: [] });

  const handleFilterChange = (category, value) => {
    setFilters((prev) => {
      const newCategory = prev[category].includes(value)
        ? prev[category].filter((item) => item !== value)
        : [...prev[category], value];
      return { ...prev, [category]: newCategory };
    });
  };

  const filteredProjects = projects.filter((proj) => {
    const typeMatch =
      filters.type.length === 0 || filters.type.includes(proj.type);
    const domainMatch =
      filters.domain.length === 0 ||
      filters.domain.some((d) => proj.domain.includes(d));
    return typeMatch && domainMatch;
  });

  return (
    <div>
      <h1>My Portfolio</h1>

      {/* Filters */}
      <div className="filters">
        <div>
          <h3>Filter by Type</h3>
          <label>
            <input
              type="checkbox"
              onChange={() => handleFilterChange("type", "Course Project")}
              checked={filters.type.includes("Course Project")}
            />
            Course Project
          </label>
          <label>
            <input
              type="checkbox"
              onChange={() => handleFilterChange("type", "Personal Project")}
              checked={filters.type.includes("Personal Project")}
            />
            Personal Project
          </label>
        </div>

        <div>
          <h3>Filter by Domain</h3>
          <label>
            <input
              type="checkbox"
              onChange={() => handleFilterChange("domain", "DBMS")}
              checked={filters.domain.includes("DBMS")}
            />
            DBMS
          </label>
          <label>
            <input
              type="checkbox"
              onChange={() => handleFilterChange("domain", "Frontend")}
              checked={filters.domain.includes("Frontend")}
            />
            Frontend
          </label>
          <label>
            <input
              type="checkbox"
              onChange={() => handleFilterChange("domain", "Java")}
              checked={filters.domain.includes("Java")}
            />
            Java
          </label>
          <label>
            <input
              type="checkbox"
              onChange={() => handleFilterChange("domain", "Python")}
              checked={filters.domain.includes("Python")}
            />
            Python
          </label>
        </div>
      </div>

      {/* Projects */}
      <div className="grid">
        {filteredProjects.map((proj, i) => (
          <div key={i} className="card portfolio-card">
            <h3>{proj.title}</h3>
            <p>{proj.description}</p>
            <p>
              <b>Type:</b> {proj.type}
            </p>
            <p>
              <b>Domain:</b> {proj.domain}
            </p>

            <div className="skills">
              {proj.tech.map((t, idx) => (
                <span key={idx}>{t}</span>
              ))}
            </div>

            <div className="buttons">
              {proj.github && proj.github !== "#" && (
                <a href={proj.github} target="_blank" rel="noreferrer">
                  GitHub
                </a>
              )}
              {proj.demo && proj.demo !== "#" && (
                <a href={proj.demo} target="_blank" rel="noreferrer">
                  Live Demo
                </a>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Portfolio;

