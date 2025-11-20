// const Testimonial = () => {
//   return (
//     <section className="testimonial wow animate__animated animate__fadeInRight">
//       <div className="container">
//         <strong className="text-white justify-content-center d-flex fs-3 pt-2">
//           Testimonials
//         </strong>
//       </div>
//       <div className="container p-2 mt-4 pb-5 d-flex flex-wrap justify-content-center gap-4">
//         <div className="review-card">
//           <div className="stars">
//             ★★★★★ <span className="rating">5.0</span>
//           </div>

//           <p className="review-text">
//             We're a full-stack digital product agency specializing in design,
//             strategy, and development for web and mobile applications. Startups,
//             nonprofits, and enterprises count on us to launch.
//           </p>

//           <div className="review-footer">
//             <img src="/Ellipse.png" alt="Profile" className="avatar" />
//             <div className="reviewer-info">
//               <h4>Genny 303</h4>
//               <p>Jul 09, 2023</p>
//             </div>
//           </div>
//         </div>
//         <div className="review-card">
//           <div className="stars">
//             ★★★★★ <span className="rating">5.0</span>
//           </div>

//           <p className="review-text">
//             We're a full-stack digital product agency specializing in design,
//             strategy, and development for web and mobile applications. Startups,
//             nonprofits, and enterprises count on us to launch.
//           </p>

//           <div className="review-footer">
//             <img src="/Ellipse.png" alt="Profile" className="avatar" />
//             <div className="reviewer-info">
//               <h4>Genny 303</h4>
//               <p>Jul 09, 2023</p>
//             </div>
//           </div>
//         </div>
//         <div className="review-card">
//           <div className="stars">
//             ★★★★★ <span className="rating">5.0</span>
//           </div>

//           <p className="review-text">
//             We're a full-stack digital product agency specializing in design,
//             strategy, and development for web and mobile applications. Startups,
//             nonprofits, and enterprises count on us to launch.
//           </p>

//           <div className="review-footer">
//             <img src="/Ellipse.png" alt="Profile" className="avatar" />
//             <div className="reviewer-info">
//               <h4>Genny 303</h4>
//               <p>Jul 09, 2023</p>
//             </div>
//           </div>
//         </div>
//         <div className="review-card">
//           <div className="stars">
//             ★★★★★ <span className="rating">5.0</span>
//           </div>

//           <p className="review-text">
//             We're a full-stack digital product agency specializing in design,
//             strategy, and development for web and mobile applications. Startups,
//             nonprofits, and enterprises count on us to launch.
//           </p>

//           <div className="review-footer">
//             <img src="/Ellipse.png" alt="Profile" className="avatar" />
//             <div className="reviewer-info">
//               <h4>Genny 303</h4>
//               <p>Jul 09, 2023</p>
//             </div>
//           </div>
//         </div>
//         <div className="review-card">
//           <div className="stars">
//             ★★★★★ <span className="rating">5.0</span>
//           </div>

//           <p className="review-text">
//             We're a full-stack digital product agency specializing in design,
//             strategy, and development for web and mobile applications. Startups,
//             nonprofits, and enterprises count on us to launch.
//           </p>

//           <div className="review-footer">
//             <img src="/Ellipse.png" alt="Profile" className="avatar" />
//             <div className="reviewer-info">
//               <h4>Genny 303</h4>
//               <p>Jul 09, 2023</p>
//             </div>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default Testimonial;

import React from "react";

const Testimonial = () => {
  const reviews = [
    {
      text: "We're a full-stack digital product agency specializing in design, strategy, and development.",
      name: "Genny 303",
      date: "Jul 09, 2023",
      img: "/Ellipse.png",
    },
    {
      text: "Startups, nonprofits, and enterprises count on us to launch beautiful apps.",
      name: "Genny 303",
      date: "Jul 09, 2023",
      img: "/Ellipse.png",
    },
    {
      text: "We bring ideas to life with strong UI/UX, solid development, and clean execution.",
      name: "Genny 303",
      date: "Jul 09, 2023",
      img: "/Ellipse.png",
    },
    {
      text: "We bring ideas to life with strong UI/UX, solid development, and clean execution.",
      name: "Genny 303",
      date: "Jul 09, 2023",
      img: "/Ellipse.png",
    },
    {
      text: "We bring ideas to life with strong UI/UX, solid development, and clean execution.",
      name: "Genny 303",
      date: "Jul 09, 2023",
      img: "/Ellipse.png",
    },
  ];

  return (
    <section className="testimonial">
      <div className="container mb-5">
        <strong className="text-white justify-content-center d-flex fs-3 pt-2">
          Testimonials
        </strong>
      </div>

      {/* SLIDER WRAPPER */}
      <div className="testimonial-marquee">
        <div className="testimonial-slider">
          {[...reviews, ...reviews].map((review, i) => (
            <div className="review-card" key={i}>
              <div className="stars">
                ★★★★★ <span className="rating">5.0</span>
              </div>

              <p className="review-text">{review.text}</p>

              <div className="review-footer">
                <img src={review.img} alt="Profile" className="avatar" />
                <div className="reviewer-info">
                  <h4>{review.name}</h4>
                  <p>{review.date}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonial;
