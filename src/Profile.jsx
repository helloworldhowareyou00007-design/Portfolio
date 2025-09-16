import React from "react";

export default function Profile() {
  return (
    <div className="card profile">
      <div className="profile-content">
        {/* Left side - text */}
        <div className="profile-text">
          <h1>Hi, I'm Lathika Ganesh Adhini</h1>

          <p>
            I’m 19 years old — a passionate, emotional, and friendly person with a
            helping nature. I’m currently pursuing my <b>Bachelor’s in Computer Science</b>.
            My long-term goals are still shaping, but I focus on setting small,
            achievable goals for myself and making sure I accomplish them.
          </p>

          <p>
            I have a strong interest in <b>sports</b> — I enjoy playing and engaging
            in almost any sport. At the same time, I make sure to balance my
            academics with my passion for sports.
          </p>

          <p>
            I have some knowledge of <b>Java, HTML, CSS, and Python</b>, and I’m
            currently learning and improving them step by step as part of my journey.
          </p>

          <h3>My Skills</h3>
          <div className="skills">
            <span>Java</span>
            <span>HTML & CSS</span>
            <span>Python</span>
            
          </div>
        </div>

        {/* Right side - image */}
        <div className="profile-image">
          <img
            src="https://i.ibb.co/fV0Dn9mw/img.png"
            alt="Lathika"
          />
        </div>
      </div>
    </div>
  );
}
