const RecentProject = () => {
  return (
    <section className="projects-section container p-5">
      <div className="">
        <h1 className="">Have a look at some of our recent projects.</h1>
        <p>
          Select from best plan, ensuring a perfect match. Need more or less?
          Customize your subscription for a seamless fit!
        </p>
      </div>

      <div className="filter-buttons col-md-12 d-flex justify-content-center mb-4">
        <div className="col-md-9 justify-content-center d-flex flex-wrap gap-2 mb-4">
          <button className="btn btn-outline-light active">ALL</button>
          <button className="btn btn-outline-light">UI/UX</button>
          <button className="btn btn-outline-light">Ad Creative</button>
          <button className="btn btn-outline-light">Mobile App</button>
          <button className="btn btn-outline-light">Websites</button>
          <button className="btn btn-outline-light">Packaging</button>
          <button className="btn btn-outline-light">UI/UX</button>
          <button className="btn btn-outline-light">Ad Creative</button>
          <button className="btn btn-outline-light">Mobile App</button>
          <button className="btn btn-outline-light">Websites</button>
          <button className="btn btn-outline-light">UI/UX</button>
          <button className="btn btn-outline-light">Ad Creative</button>
        </div>
      </div>

      <div className="row g-4">
        <div className="col-md-4 col-sm-6 project-item all web">
          <div className="project-card">
            <img src="/Portfolio Image.png" alt="Project" />
            <div className="project-info d-flex justify-content-between align-items-center">
              <h5>Real-E-State – Website Design & Development</h5>
              <a href="#" className="arrow-btn">
                <i className="fas fa-arrow-right"></i>
              </a>
            </div>
          </div>
        </div>

        <div className="col-md-4 col-sm-6 project-item all web">
          <div className="project-card">
            <img src="/Portfolio Image.png" alt="Project" />
            <div className="project-info d-flex justify-content-between align-items-center">
              <h5>Real-E-State – Website Design & Development</h5>
              <a href="#" className="arrow-btn">
                <i className="fas fa-arrow-right"></i>
              </a>
            </div>
          </div>
        </div>

        <div className="col-md-4 col-sm-6 project-item all web">
          <div className="project-card">
            <img src="/Portfolio Image.png" alt="Project" />
            <div className="project-info d-flex justify-content-between align-items-center">
              <h5>Real-E-State – Website Design & Development</h5>
              <a href="#" className="arrow-btn">
                <i className="fas fa-arrow-right"></i>
              </a>
            </div>
          </div>
        </div>

        <div className="col-md-4 col-sm-6 project-item all mobile">
          <div className="project-card">
            <img src="/Portfolio Image.png" alt="Project" />
            <div className="project-info d-flex justify-content-between align-items-center">
              <h5>Mobile App – UIUX & Development</h5>
              <a href="#" className="arrow-btn">
                <i className="fas fa-arrow-right"></i>
              </a>
            </div>
          </div>
        </div>

        <div className="col-md-4 col-sm-6 project-item all ad">
          <div className="project-card">
            <img src="/Portfolio Image.png" alt="Project" />
            <div className="project-info d-flex justify-content-between align-items-center">
              <h5>Ad Creative – Digital Campaign Design</h5>
              <a href="#" className="arrow-btn">
                <i className="fas fa-arrow-right"></i>
              </a>
            </div>
          </div>
        </div>

        <div className="col-md-4 col-sm-6 project-item all uiux">
          <div className="project-card">
            <img src="/Portfolio Image.png" alt="Project" />
            <div className="project-info d-flex justify-content-between align-items-center">
              <h5>UIUX – Landing Page Design</h5>
              <a href="#" className="arrow-btn">
                <i className="fas fa-arrow-right"></i>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
export default RecentProject;
