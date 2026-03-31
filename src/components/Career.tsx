import "./styles/Career.css";

const Career = () => {
  return (
    <div className="career-section section-container">
      <div className="career-container">
        <h2>
          Education <span>&</span>
          <br /> growth
        </h2>
        <div className="career-info">
          <div className="career-timeline">
            <div className="career-dot"></div>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>B.Tech in Computer Science Engineering</h4>
                <h5>Maharishi Markandeshwar University</h5>
              </div>
              <h3>2023</h3>
            </div>
            <p>
              Started my engineering journey with a clear interest in software,
              web development, and building stronger technical fundamentals.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Frontend Projects and Practice</h4>
                <h5>Independent Learning</h5>
              </div>
              <h3>2024</h3>
            </div>
            <p>
              Built practical websites like Amazon Clone, Gaming World, and
              YouTube Clone to improve UI structure, responsiveness, and user
              interaction.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Learning Goals</h4>
                <h5>Frontend Development Path</h5>
              </div>
              <h3>NOW</h3>
            </div>
            <p>
              Currently focused on becoming a skilled frontend developer by
              building advanced real-world projects and improving problem-solving
              and coding skills.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Career;
