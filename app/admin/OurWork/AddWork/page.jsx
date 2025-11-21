import React from "react";

function page() {
  return (
    <div id="dashboard" className="active fade-in">
      <div className="row g-4">
        <div className="col-12">
          <div className="card">
            <div className="card-header">
              <h2>Add New Work</h2>
              <div>
                <a href="/admin/OurWork" className="btn btn-primary">
                  <i className="ri-corner-down-left-fill"></i>
                </a>
              </div>
            </div>

            <div className="card-body">
              <div className="row g-4">
                <div className="col-md-6">
                  <label className="form-label">Upload Image</label>
                  <input type="file" className="form-control" />
                </div>

                <div className="col-md-6">
                  <label className="form-label">Work Title</label>
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Real-E-State Website"
                  />
                </div>

                <div className="col-md-12">
                  <label className="form-label">Category</label>
                  <select className="form-select">
                    <option value="">Select Category</option>
                    <option>UIUX</option>
                    <option>Websites</option>
                    <option>Mobile App</option>
                    <option>Ad Creative</option>
                    <option>Packaging</option>
                    <option>Ebook</option>
                  </select>
                </div>

                <div className="col-md-12">
                  <label className="form-label">Short Description</label>
                  <textarea
                    className="form-control"
                    rows="4"
                    placeholder="Eg: Website design & development project..."
                  ></textarea>
                </div>

                <div className="col-md-12">
                  <button className="btn btn-primary w-100">SAVE WORK</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default page;
