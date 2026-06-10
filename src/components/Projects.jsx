function Projects() {
  return (
    <div id="projects" className="projects-box">
      <h1>Projects</h1>

      <div className="project-container">
        <div className="card">
          <h3>Brain Fingerprinting</h3>
          <p>
            Recognition-based system for analyzing familiarity
            and response patterns.
          </p>
        </div>

        <div className="card">
          <h3>Smart Inventory</h3>
          <p>
            Inventory management application built using
            React and Firebase.
          </p>
        </div>

        <div className="card">
          <h3>CampusSphere</h3>
          <p>
            Student task and event management platform
            for campus activities.
          </p>
        </div>
      </div>
    </div>
  );
}

export default Projects;