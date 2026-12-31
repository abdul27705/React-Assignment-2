
import React from "react";
import "./style.css";

// Developer data
const developers = [
  {
    id: 1,
    name: "Rauf",
    profession: "Frontend Developer",
    experience: 2,
    bio: "I love creating modern and responsive websites.",
    skills: ["HTML", "CSS", "JavaScript", "React"],
    image: "https://i.pravatar.cc/150?img=12"
  },
  {
    id: 2,
    name: "Ali",
    profession: "Web Developer",
    experience: 1,
    bio: "Passionate about learning web development.",
    skills: ["HTML", "CSS", "Bootstrap", "JavaScript"],
    image: "https://i.pravatar.cc/150?img=11"
  },
  {
    id: 3,
    name: "Ahmed",
    profession: "React Developer",
    experience: 3,
    bio: "Building interactive user interfaces.",
    skills: ["React", "JavaScript", "Git", "CSS"],
    image: "https://i.pravatar.cc/150?img=13"
  }
];

// Functional Component
function ProfileCard({ developer }) {
  return (
    <div className="profile-card">

      <img
        src={developer.image}
        alt={developer.name}
        className="profile-image"
      />

      <h2
        className="profile-name"
        style={{ color: "#2563eb" }}
      >
        {developer.name}
      </h2>

      <h3>{developer.profession}</h3>

      <p>{developer.bio}</p>

      <p>
        Experience: {developer.experience} years
      </p>

      <h4>My Skills</h4>

      <ul className="skills-list">
        {developer.skills.map((skill, index) => (
          <li key={index}>{skill}</li>
        ))}
      </ul>

      <button
        className="contact-button"
        onClick={() => alert(`Contact ${developer.name}`)}
      >
        Contact Me
      </button>

    </div>
  );
}

// Main Component
function App() {
  return (
    <>
      <h1 className="main-heading">
        Developer Profiles
      </h1>

      <div className="profiles-container">
        {developers.map((developer) => (
          <ProfileCard
            key={developer.id}
            developer={developer}
          />
        ))}
      </div>
    </>
  );
}

export default App;
