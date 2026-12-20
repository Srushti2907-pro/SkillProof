import { useEffect, useState } from "react";

function PublicPortfolio() {
  const [portfolio, setPortfolio] = useState(null);
  const [error, setError] = useState("");

  const studentId = window.location.pathname.split("/").pop();

  useEffect(() => {
    const fetchPortfolio = async () => {
      try {
        const response = await fetch(
          `http://localhost:5000/api/public/${studentId}`
        );

        const data = await response.json();

        if (response.ok) {
          setPortfolio(data);
        } else {
          setError(data.message || "Portfolio not found.");
        }
      } catch (error) {
        setError("Unable to load portfolio.");
      }
    };

    fetchPortfolio();
  }, [studentId]);

  if (error) return <p>{error}</p>;
  if (!portfolio) return <p>Loading portfolio...</p>;

  const { user, projects, certificates } = portfolio;

  return (
    <div className="dashboard">
      <h1>{user.name}'s Portfolio</h1>
      <p>{user.course}</p>

      <div className="dashboard-cards">
        <div className="dashboard-card">
          <h2>About Me</h2>
          <p>{user.about || "No description added yet."}</p>
          <p>{user.college}</p>
        </div>

        <div className="dashboard-card">
          <h2>Skills</h2>
          {user.skills?.length ? (
            user.skills.map((skill, index) => (
              <p key={index}>{skill}</p>
            ))
          ) : (
            <p>No skills added yet.</p>
          )}
        </div>

        <div className="dashboard-card">
          <h2>Projects</h2>
          {projects.length ? (
            projects.map((project) => (
              <div key={project._id}>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                {project.githubLink && (
                  <a href={project.githubLink} target="_blank" rel="noreferrer">
                    View Project
                  </a>
                )}
              </div>
            ))
          ) : (
            <p>No projects added yet.</p>
          )}
        </div>

        <div className="dashboard-card">
          <h2>Certificates</h2>
          {certificates.length ? (
            certificates.map((certificate) => (
              <div key={certificate._id}>
                <h3>{certificate.title}</h3>
                <p>{certificate.issuer}</p>
                {certificate.credentialLink && (
                  <a href={certificate.credentialLink} target="_blank" rel="noreferrer">
                    View Certificate
                  </a>
                )}
              </div>
            ))
          ) : (
            <p>No certificates added yet.</p>
          )}
        </div>
      </div>

      <p>Show Your Skills. Prove Your Growth.</p>
    </div>
  );
}

export default PublicPortfolio;