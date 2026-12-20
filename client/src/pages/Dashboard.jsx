
import { useState, useEffect } from "react";

function Dashboard() {
  const [skills, setSkills] = useState([]);
  const [newSkill, setNewSkill] = useState("");
  const [name, setName] = useState("");
  const [userId, setUserId] = useState("");
const [college, setCollege] = useState("");
const [course, setCourse] = useState("");
const [about, setAbout] = useState("");
  const [projects, setProjects] = useState([]);
  const [projectTitle, setProjectTitle] = useState("");
  const [projectDescription, setProjectDescription] = useState("");
  const [technologies, setTechnologies] = useState("");
  const [githubLink, setGithubLink] = useState("");
  const [certificates, setCertificates] = useState([]);
  const [certificateTitle, setCertificateTitle] = useState("");
  const [issuer, setIssuer] = useState("");
  const [issueDate, setIssueDate] = useState("");
  const [credentialLink, setCredentialLink] = useState("");
  const [message, setMessage] = useState("");

  const token = localStorage.getItem("token");

  const fetchSkills = async () => {
    try {
      const response = await fetch("http://localhost:5000/api/skills", {
        headers: { Authorization: `Bearer ${token}` }
      });
      const data = await response.json();
      if (response.ok) setSkills(data.skills || []);
    } catch (error) {
      setMessage("Unable to load skills.");
    }
  };

  const fetchProjects = async () => {
    try {
      const response = await fetch("http://localhost:5000/api/projects", {
        headers: { Authorization: `Bearer ${token}` }
      });
      const data = await response.json();
      if (response.ok) setProjects(data.projects || []);
    } catch (error) {
      setMessage("Unable to load projects.");
    }
  };

  const fetchCertificates = async () => {
    try {
      const response = await fetch("http://localhost:5000/api/certificates", {
        headers: { Authorization: `Bearer ${token}` }
      });
      const data = await response.json();
      if (response.ok) setCertificates(data.certificates || []);
    } catch (error) {
      setMessage("Unable to load certificates.");
    }
  };
const fetchProfile = async () => {
  try {
    const response = await fetch(
      "http://localhost:5000/api/auth/profile",
      {
        headers: {
          Authorization: `Bearer ${token}`
        }
      }
    );

    const data = await response.json();

    if (response.ok && data.user) {
      setUserId(data.user._id);
      setName(data.user.name || "");
      setCollege(data.user.college || "");
      setCourse(data.user.course || "");
      setAbout(data.user.about || "");
    }
  } catch (error) {
    setMessage("Unable to load profile.");
  }
};
  useEffect(() => {
  fetchProfile();
  fetchSkills();
  fetchProjects();
  fetchCertificates();
}, []);
  const addSkill = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch("http://localhost:5000/api/skills", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({ skill: newSkill })
      });
      const data = await response.json();
      if (response.ok) {
        setNewSkill("");
        setMessage("Skill added successfully!");
        fetchSkills();
      } else {
        setMessage(data.message || "Could not add skill.");
      }
    } catch (error) {
      setMessage("Unable to connect to server.");
    }
  };

  const addProject = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch("http://localhost:5000/api/projects", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({
          title: projectTitle,
          description: projectDescription,
          technologies: technologies.split(",").map(item => item.trim()),
          githubLink
        })
      });
      const data = await response.json();
      if (response.ok) {
        setProjectTitle("");
        setProjectDescription("");
        setTechnologies("");
        setGithubLink("");
        setMessage("Project added successfully!");
        fetchProjects();
      } else {
        setMessage(data.message || "Could not add project.");
      }
    } catch (error) {
      setMessage("Unable to connect to server.");
    }
  };

  const addCertificate = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch("http://localhost:5000/api/certificates", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({
          title: certificateTitle,
          issuer,
          issueDate,
          credentialLink
        })
      });
      const data = await response.json();
      if (response.ok) {
        setCertificateTitle("");
        setIssuer("");
        setIssueDate("");
        setCredentialLink("");
        setMessage("Certificate added successfully!");
        fetchCertificates();
      } else {
        setMessage(data.message || "Could not add certificate.");
      }
    } catch (error) {
      setMessage("Unable to connect to server.");
    }
  };

  const deleteSkill = async (skill) => {
    try {
      const response = await fetch(
        `http://localhost:5000/api/skills/${encodeURIComponent(skill)}`,
        {
          method: "DELETE",
          headers: { Authorization: `Bearer ${token}` }
        }
      );
      if (response.ok) {
        setMessage("Skill deleted successfully!");
        fetchSkills();
      }
    } catch (error) {
      setMessage("Unable to delete skill.");
    }
  };

  const deleteProject = async (id) => {
    try {
      const response = await fetch(`http://localhost:5000/api/projects/${id}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` }
      });
      if (response.ok) {
        setMessage("Project deleted successfully!");
        fetchProjects();
      }
    } catch (error) {
      setMessage("Unable to delete project.");
    }
  };

  const deleteCertificate = async (id) => {
    try {
      const response = await fetch(`http://localhost:5000/api/certificates/${id}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` }
      });
      if (response.ok) {
        setMessage("Certificate deleted successfully!");
        fetchCertificates();
      }
    } catch (error) {
      setMessage("Unable to delete certificate.");
    }
  };
const saveProfile = async (e) => {
  e.preventDefault();

  try {
    const response = await fetch(
      "http://localhost:5000/api/auth/profile",
      {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({
          name,
          college,
          course,
          about
        })
      }
    );

    const data = await response.json();

    if (response.ok) {
      setMessage("Profile saved successfully!");
    } else {
      setMessage(data.message || "Unable to save profile.");
    }
  } catch (error) {
    setMessage("Unable to connect to server.");
  }
};
 const handleLogout = () => {
  localStorage.removeItem("token");
  window.location.href = "/";
};
 return (
  <div className="dashboard">
    <nav className="dashboard-nav">
      <h2>SkillProof</h2>
      <div>
       <a href="#profile">Profile</a>
        <a href="#skills">Skills</a>
        <a href="#projects">Projects</a>
        <a href="#certificates">Certificates</a>
      </div>
      <button onClick={handleLogout}>
  Logout
</button>
    </nav>
      <h1>Welcome to SkillProof!</h1>
      <p>Your personal skill development space.</p>
      <p>{message}</p>

      <div className="dashboard-cards">
        <div className="dashboard-card" id="profile">
  <h2>My Profile</h2>
  <p>Tell others about yourself.</p>
<form onSubmit={saveProfile}>
  <input
    type="text"
    placeholder="Full Name"
    value={name}
    onChange={(e) => setName(e.target.value)}
  />

  <input
    type="text"
    placeholder="College Name"
    value={college}
    onChange={(e) => setCollege(e.target.value)}
  />

  <input
    type="text"
    placeholder="Course"
    value={course}
    onChange={(e) => setCourse(e.target.value)}
  />

  <textarea
    placeholder="About Me"
    value={about}
    onChange={(e) => setAbout(e.target.value)}
  />
  <button type="submit">Save Profile</button>
</form>
</div>
<div className="dashboard-card">
  <h2>My Public Portfolio</h2>
  <p>Share your skills, projects and certificates with others.</p>

  {userId && (
    <a href={`/portfolio/${userId}`} target="_blank">
      View My Portfolio
    </a>
  )}
  <button
  onClick={() =>
    navigator.clipboard.writeText(
      `${window.location.origin}/portfolio/${userId}`
    )
  }
>
  Copy Portfolio Link
</button>
</div>
        <div className="dashboard-card" id="skills">
          <h2>My Skills</h2>
          <p>Add and manage your skills.</p>
          <form onSubmit={addSkill}>
            <input
              type="text"
              placeholder="Enter a skill"
              value={newSkill}
              onChange={(e) => setNewSkill(e.target.value)}
              required
            />
            <button type="submit">Add Skill</button>
          </form>
          <ul>
            {skills.map((skill, index) => (
              <li key={index}>
                {skill}
                <button onClick={() => deleteSkill(skill)}>Delete</button>
              </li>
            ))}
          </ul>
        </div>

        <div className="dashboard-card" id="projects">
          <h2>My Projects</h2>
          <p>Add and manage your projects.</p>
          <form onSubmit={addProject}>
            <input
              type="text"
              placeholder="Project Title"
              value={projectTitle}
              onChange={(e) => setProjectTitle(e.target.value)}
              required
            />
            <textarea
              placeholder="Project Description"
              value={projectDescription}
              onChange={(e) => setProjectDescription(e.target.value)}
              required
            />
            <input
              type="text"
              placeholder="Technologies (e.g. Java, React)"
              value={technologies}
              onChange={(e) => setTechnologies(e.target.value)}
            />
            <input
              type="url"
              placeholder="GitHub Link"
              value={githubLink}
              onChange={(e) => setGithubLink(e.target.value)}
            />
            <button type="submit">Add Project</button>
          </form>
          {projects.map((project) => (
            <div key={project._id}>
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <p>{project.technologies?.join(", ")}</p>
              {project.githubLink && (
                <a href={project.githubLink} target="_blank" rel="noreferrer">
                  View on GitHub
                </a>
              )}
              <button onClick={() => deleteProject(project._id)}>
                Delete Project
              </button>
            </div>
          ))}
        </div>

        <div className="dashboard-card" id="certificates">
          <h2>My Certificates</h2>
          <p>Add and manage your certificates.</p>
          <form onSubmit={addCertificate}>
            <input
              type="text"
              placeholder="Certificate Title"
              value={certificateTitle}
              onChange={(e) => setCertificateTitle(e.target.value)}
              required
            />
            <input
              type="text"
              placeholder="Issuing Organization"
              value={issuer}
              onChange={(e) => setIssuer(e.target.value)}
              required
            />
            <input
              type="date"
              value={issueDate}
              onChange={(e) => setIssueDate(e.target.value)}
            />
            <input
              type="url"
              placeholder="Credential Link"
              value={credentialLink}
              onChange={(e) => setCredentialLink(e.target.value)}
            />
            <button type="submit">Add Certificate</button>
          </form>
          {certificates.map((certificate) => (
            <div key={certificate._id}>
              <h3>{certificate.title}</h3>
              <p>Issued by: {certificate.issuer}</p>
              <p>
                Date: {certificate.issueDate
                  ? new Date(certificate.issueDate).toLocaleDateString()
                  : "Not provided"}
              </p>
              {certificate.credentialLink && (
                <a href={certificate.credentialLink} target="_blank" rel="noreferrer">
                  View Certificate
                </a>
              )}
              <button onClick={() => deleteCertificate(certificate._id)}>
                Delete Certificate
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
