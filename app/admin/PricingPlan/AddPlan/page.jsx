import React from "react";

function page() {
  return (
    <div>
      <div id="dashboard" class="content-section active fade-in">
        <div class="row g-4">
          <div class="col-12">
            <div class="card">
              <div class="card-header">
                <h2>Subscription Plans Add</h2>
                <div>
                  <a href="/admin/PricingPlan" class="btn btn-primary">
                    <i class="ri-corner-down-left-fill goBack"></i>
                  </a>
                </div>
              </div>
              <div class="card-body">
                <div class="row g-4">
                  {/* <!-- Plan Title --> */}
                  <div class="col-md-4">
                    <label class="form-label">Plan Title (Badge Name)</label>
                    <input
                      type="text"
                      class="form-control"
                      placeholder="Eg: Starter / Pro / Enterprise"
                    />
                  </div>

                  {/* <!-- Short Description --> */}
                  <div class="col-md-8">
                    <label class="form-label">Short Description</label>
                    <input
                      type="text"
                      class="form-control"
                      placeholder="Perfect for getting started..."
                    />
                  </div>

                  {/* <!-- Price --> */}
                  <div class="col-md-4">
                    <label class="form-label">Price (Monthly/Yearly)</label>
                    <input
                      type="number"
                      class="form-control"
                      placeholder="$200"
                    />
                  </div>

                  {/* <!-- Billing Text --> */}
                  <div class="col-md-8">
                    <label class="form-label">Billing Text</label>
                    <input
                      type="text"
                      class="form-control"
                      placeholder="/Month, Billed Annually"
                    />
                  </div>

                  {/* <!-- Feature Number Section --> */}
                  <div class="col-md-6">
                    <label class="form-label">Feature Box - Count 1</label>
                    <input
                      type="text"
                      class="form-control"
                      placeholder="Eg: 2.5K"
                    />
                  </div>

                  <div class="col-md-6">
                    <label class="form-label">
                      Feature Box - Description 1
                    </label>
                    <input
                      type="text"
                      class="form-control"
                      placeholder="Workflow Executions with unlimited steps"
                    />
                  </div>

                  <div class="col-md-6">
                    <label class="form-label">Feature Box - Count 2</label>
                    <input
                      type="text"
                      class="form-control"
                      placeholder="Eg: 2.5K"
                    />
                  </div>

                  <div class="col-md-6">
                    <label class="form-label">
                      Feature Box - Description 2
                    </label>
                    <input
                      type="text"
                      class="form-control"
                      placeholder="Workflow Executions with unlimited steps"
                    />
                  </div>

                  {/* <!-- Hosting Title --> */}
                  <div class="col-md-12">
                    <label class="form-label">Hosted By Title</label>
                    <input
                      type="text"
                      class="form-control"
                      placeholder="Hosted by Mystic Pegas"
                    />
                  </div>

                  {/* <!-- Section: Included Features --> */}
                  <div class="col-12">
                    <label class="form-label">
                      Included Features (one per line)
                    </label>
                    <textarea
                      class="form-control"
                      rows="5"
                      placeholder="1 Shared Project
5 Concurrent Executions
Unlimited Users
Forum Support"
                    ></textarea>
                  </div>

                  {/* <!-- Button --> */}
                  <div class="col-12 text-end">
                    <button type="submit" class="btn btn-login">
                      ADD PLAN
                    </button>
                  </div>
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
