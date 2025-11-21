import React from "react";

function page() {
  return (
    <div id="dashboard" className="active fade-in">
      <div className="card">
        <div className="card-header">
          <h2>Edit Team Member</h2>
          <div>
            <a href="/admin/Team" className="btn btn-primary">
              <i className="ri-corner-down-left-fill goBack"></i>
            </a>
          </div>
        </div>
        <div className="card-body">
          <div className="row g-4">
            <div className="col-md-6">
              <label className="form-label">Full Name</label>
              <input
                type="text"
                className="form-control"
                defaultValue="Jenny Alexandra"
              />
            </div>

            <div className="col-md-6">
              <label className="form-label">Designation</label>
              <input
                type="text"
                className="form-control"
                defaultValue="Web Designer"
              />
            </div>

            <div className="col-md-12">
              <label className="form-label">Short Bio</label>
              <textarea className="form-control" rows="3">
                Experienced creative designer...
              </textarea>
            </div>

            <div className="col-md-6">
              <label className="form-label">Update Image</label>
              <input type="file" className="form-control" />
            </div>

            <div className="col-12">
              <button className="btn btn-primary mt-3 px-5">
                Save Changes
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default page;
