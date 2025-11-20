const ServiceInclude = () => {
  return (
    <>
      <div className="service-include container p-5 py-0 mt-5">
        <h2 className="mb-3 fs-5 fw-bold">Services Include</h2>
        <p>
          Contrary to popular belief, Lorem Ipsum is not simply random text. It
          has roots in a piece of classical Latin literature from 45 BC, making
          it over 2000 years old. Richard McClintock, a Latin professor at
          Hampden-Sydney College in Virginia, looked up one of the more obscure
          Latin words.
        </p>
        <br />

        <ul className="services-list list-unstyled mb-5">
          <li>
            <i className="fa-solid fa-check-circle"></i> 1 Shared Project
          </li>
          <li>
            <i className="fa-solid fa-check-circle"></i> 1 Shared Project
          </li>
          <li>
            <i className="fa-solid fa-check-circle"></i> 1 Shared Project
          </li>
          <li>
            <i className="fa-solid fa-check-circle"></i> 1 Shared Project
          </li>
          <li>
            <i className="fa-solid fa-check-circle"></i> 1 Shared Project
          </li>
          <li>
            <i className="fa-solid fa-check-circle"></i> 1 Shared Project
          </li>
        </ul>

        <div className="row g-4 ">
          <div className="col-md-6">
            <div className="sub-image">
              <img
                src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=800&q=80"
                alt="Team Working"
              />
            </div>
          </div>
          <div className="col-md-6">
            <div className="sub-image">
              <img
                src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=800&q=80"
                alt="Team Discussion"
              />
            </div>
          </div>
        </div>
      </div>
    </>
  );
};
export default ServiceInclude;
