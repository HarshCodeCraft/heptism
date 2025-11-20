const FAQ = () => {
  return (
    <>
      <div className="faq-section">
        <div className="faq-heading mb-4">FAQ's</div>
        <div className="accordion" id="faqAccordion">
          <div className="accordion-item">
            <h2 className="accordion-header" id="faq1-header">
              <button
                className="accordion-button collapsed"
                type="button"
                data-bs-toggle="collapse"
                data-bs-target="#faq1"
                aria-expanded="false"
                aria-controls="faq1"
              >
                What happens after I’ve purchased an item on
                ClosetComparator.com?
              </button>
            </h2>
            <div
              id="faq1"
              className="accordion-collapse collapse"
              aria-labelledby="faq1-header"
              data-bs-parent="#faqAccordion"
            >
              <div className="accordion-body">
                Contrary to popular belief, Lorem Ipsum is not simply random
                text. It has roots in a piece of classical Latin literature from
                45 BC, making it over 2000 years old. Richard McClintock, a
                Latin professor at Hampden-Sydney College, is credited for
                discovering its origins.
              </div>
            </div>
          </div>
          <div className="accordion-item">
            <h2 className="accordion-header" id="faq2-header">
              <button
                className="accordion-button collapsed"
                type="button"
                data-bs-toggle="collapse"
                data-bs-target="#faq2"
                aria-expanded="false"
                aria-controls="faq2"
              >
                What happens after I’ve purchased an item on
                ClosetComparator.com?
              </button>
            </h2>
            <div
              id="faq2"
              className="accordion-collapse collapse"
              aria-labelledby="faq2-header"
              data-bs-parent="#faqAccordion"
            >
              <div className="accordion-body">
                Contrary to popular belief, Lorem Ipsum is not simply random
                text. It has roots in a piece of classical Latin literature from
                45 BC, making it over 2000 years old. Richard McClintock, a
                Latin professor at Hampden-Sydney College, is credited for
                discovering its origins.
              </div>
            </div>
          </div>
          <div className="accordion-item">
            <h2 className="accordion-header" id="faq3-header">
              <button
                className="accordion-button collapsed"
                type="button"
                data-bs-toggle="collapse"
                data-bs-target="#faq3"
                aria-expanded="false"
                aria-controls="faq3"
              >
                What happens after I’ve purchased an item on
                ClosetComparator.com?
              </button>
            </h2>
            <div
              id="faq3"
              className="accordion-collapse collapse"
              aria-labelledby="faq3-header"
              data-bs-parent="#faqAccordion"
            >
              <div className="accordion-body">
                Contrary to popular belief, Lorem Ipsum is not simply random
                text. It has roots in a piece of classical Latin literature from
                45 BC, making it over 2000 years old. Richard McClintock, a
                Latin professor at Hampden-Sydney College, is credited for
                discovering its origins.
              </div>
            </div>
          </div>
          <div className="accordion-item">
            <h2 className="accordion-header" id="faq4-header">
              <button
                className="accordion-button collapsed"
                type="button"
                data-bs-toggle="collapse"
                data-bs-target="#faq4"
                aria-expanded="false"
                aria-controls="faq4"
              >
                What happens after I’ve purchased an item on
                ClosetComparator.com?
              </button>
            </h2>
            <div
              id="faq4"
              className="accordion-collapse collapse"
              aria-labelledby="faq4-header"
              data-bs-parent="#faqAccordion"
            >
              <div className="accordion-body">
                Contrary to popular belief, Lorem Ipsum is not simply random
                text. It has roots in a piece of classical Latin literature from
                45 BC, making it over 2000 years old. Richard McClintock, a
                Latin professor at Hampden-Sydney College, is credited for
                discovering its origins.
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};
export default FAQ;
