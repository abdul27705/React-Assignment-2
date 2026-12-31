
import React from "react";
import "./index.css";

// Developer information
const developers = [
  {
    id: 1,
    name: "Abdul Rauf",
    profession: "Frontend Developer",
    experience: 2,
    bio: "I love building beautiful and responsive websites.",
    image: "public/profile.png",
    skills: ["HTML", "CSS", "JavaScript", "React"],
  },
  {
    id: 2,
    name: "Ahmed Shah",
    profession: "Backend Developer",
    experience: 3,
    bio: "I enjoy building powerful backend applications.",
    image: "https://i.pravatar.cc/150?img=13",
    skills: ["Node.js", "Express", "MongoDB", "Python"],
  },
  {
    id: 3,
    name: "Ali Khan",
    profession: "Full Stack Developer",
    experience: 4,
    bio: "I build complete web applications.",
    image: "rauf.jpeg",
    skills: ["HTML", "CSS", "React", "Node.js"],
  },
];

// Reusable Profile Card Component
function ProfileCard({ developer }) {
  return (
    <div className="profile-card">

      <img
        src={developer.image}
        alt={developer.name}
        className="profile-image"
      />

      <h2 className="profile-name">
        {developer.name}
      </h2>

      <h3 style={{ color: "blue" }}>
        {developer.profession}
      </h3>

      <p>{developer.bio}</p>

      <p>
        Experience: {developer.experience} years
      </p>

      <h3>Skills</h3>

      <ul className="skills-list">
        {developer.skills.map((skill, index) => (
          <li key={index}>{skill}</li>
        ))}
      </ul>

      <button className="contact-button">
        Contact Me
      </button>

    </div>
  );
}

// Main App Component
function App() {
  return (
    <>
      <header>
        <h1 style={{ color: "darkblue" }}>
          Developer Profiles
        </h1>

        <p>Meet Our Professional Developers</p>
      </header>

      <div className="profile-container">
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
