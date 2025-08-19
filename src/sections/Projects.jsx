// import React from 'react'


// import coffee from '../assets/image/coffee.png'
// import riot from '../assets/image/riot.png'
// import burmer from '../assets/image/bumer.png'
// import cap from '../assets/image/cap.png'
// import bum from '../assets/image/bum.png'
// import toy from '../assets/image/toy.png'
// import './projects.css'


// const Projects = () => {
  
  
//   let slides=[
//   coffee,
//   riot,
//   burmer

// ]



//   return (
//     <>
   
      
   
   
//     <h1 className='project'>My Project</h1>
//     <hr />
//    <div className="container">


//      <div className="glasscontainer">
//         <div className="content">

//           <h2>Coffee Shop</h2>
//           <p>Explore our coffee shop website with a modern design and user-friendly interface.</p>

//      <div className="carousel">
     
//           {/* <img src={coffee} alt="Coffee Shop" ref={slide1}/>
//           <img src={riot} alt="Coffee Shop" ref={slide2} className='riot'/>
//           <img src={burmer} alt="Coffee Shop" ref={slide3} className='burmre'/> */}

//           {
//             slides.map((slide)=>{
//               return <img src={slide}/>
//             })
//           }
//         </div>
       


      
         
//      </div>
//      </div>
//      <div className="secimg">

//     <img src={cap} className='cap' alt="" />
//     <img src={toy} className='toy' alt="" srcset="" />
//     <img src={bum} className='bum' alt="" />
//      </div>
   
//        </div>
       
     
     
//     </>
//   )
// }

// export default Projects
{/* <div className="carousel-item">
          <img src={riot} alt="Riot Games" /> */}
          {/* <h2>Riot Games</h2> */}
         
        // </div>
        // <div className="carousel-item">
        //   <img src={burmer} alt="Burmer" />
          {/* <h2>Burmer</h2>
          <p>Experience the Burmer project, showcasing innovative web design and functionality.</p> */}
        // </div>
        // <div className="carousel-item">
        //   <img src={cap} alt="Cap" />
          {/* <h2>Cap</h2>
          <p>Check out Cap, a project that highlights creativity and modern web technologies.</p> */}
        // </div>
// import React, { useState } from 'react';

// import coffee from '../assets/image/coffee.png';
// import riot from '../assets/image/riot.png';
// import burmer from '../assets/image/bumer.png';
// import cap from '../assets/image/cap.png';
// import bum from '../assets/image/bum.png';
// import toy from '../assets/image/toy.png';
// import './projects.css';

// const Projects = () => {
//   const [activeIndex, setActiveIndex] = useState(0);

//   const slides = [coffee, riot, burmer, cap, bum, toy];

//   const nextSlide = () => {
//     setActiveIndex((prevIndex) => (prevIndex + 1) % slides.length);
//   };

//   const prevSlide = () => {
//     setActiveIndex((prevIndex) => (prevIndex - 1 + slides.length) % slides.length);
//   };

//   return (
//     <>
//       <h1 className="project">My Project</h1>
//       <hr />
//       <div className="container">
//         <div className="glasscontainer">
//           <div className="content">
//             <h2>Coffee Shop</h2>
//             <p>Explore our coffee shop website with a modern design and user-friendly interface.</p>
//             <div className="carousel">
//               <div
//                 className="carousel-inner"
//                 style={{ transform: `translateY(-${activeIndex * 100}%)` }}
//               >
//                 {slides.map((slide, index) => (
//                   <div className="carousel-item" key={index}>
//                     <img src={slide} alt={`Project ${index + 1}`} />
//                   </div>
//                 ))}
//               </div>
//             </div>
//             <div className="carousel-controls">
//               <button onClick={prevSlide}>Previous</button>
//               <button onClick={nextSlide}>Next</button>
//             </div>
//           </div>
//         </div>
//       </div>
//     </>
//   );
// };

// export default Projects;

// import React, { useState, useEffect } from 'react';

// import coffee from '../assets/image/coffee.png';
// import riot from '../assets/image/riot.png';
// import burmer from '../assets/image/bumer.png';
// import cap from '../assets/image/cap.png';
// import bum from '../assets/image/bum.png';
// import toy from '../assets/image/toy.png';
// import './projects.css';

// const Projects = () => {
//   const [activeIndex, setActiveIndex] = useState(0);

//   // Slides array with the carousel images
//   const slides = [
//     { title: 'Coffee Shop', image: coffee, description: 'Explore our coffee shop website with a modern design and user-friendly interface.' },
//     { title: 'Riot Games', image: riot, description: 'A project inspired by Riot Games, showcasing a dynamic and engaging design.' },
//     { title: 'Burmer', image: burmer, description: 'Experience the Burmer project, highlighting innovative web design and functionality.' },
//   ];

//   // Right-side images array, synced with the slides array
//   const rightImages = [cap, toy, bum];

//   const nextSlide = () => {
//     setActiveIndex((prevIndex) => (prevIndex + 1) % slides.length);
//   };

//   const prevSlide = () => {
//     setActiveIndex((prevIndex) => (prevIndex - 1 + slides.length) % slides.length);
//   };

//   return (
//     <>
//       <h1 className='project'>My Project</h1>
//       <hr />
//       <div className="container">
//         <div className="glasscontainer">
//           <div className="content">
//             <h2>{slides[activeIndex].title}</h2>
//             <p>{slides[activeIndex].description}</p>
//             <div className="carousel">
//               <div
//                 className="carousel-inner"
//                 style={{ transform: `translateY(-${activeIndex * 100}%)` }}
//               >
//                 {slides.map((slide, index) => (
//                   <div className="carousel-item" key={index}>
//                     <img src={slide.image} alt={`Project ${index + 1}`} />
//                   </div>
//                 ))}
//               </div>
//             </div>
//             <div className="carousel-controls">
//               {/* Only show "down" button initially */}
//               {activeIndex === 0 ? (
//                 <button onClick={nextSlide} className="bounce-button">
//                   &#8595; {/* Down Arrow */}
//                 </button>
//               ) : (
//                 <>
//                   <button onClick={prevSlide} className="bounce-button">
//                     &#8593; {/* Up Arrow */}
//                   </button>
//                   <button onClick={nextSlide} className="bounce-button">
//                     &#8595; {/* Down Arrow */}
//                   </button>
//                 </>
//               )}
//             </div>
//           </div>
//         </div>
//         <div className="secimg">
//           {/* Dynamically show the right-side image */}
//           <img src={rightImages[activeIndex]} className='right-image' alt="Right side visual" />
//         </div>
//       </div>
//     </>
//   );
// };

// export default Projects;
import React, { useState } from 'react';

import coffee from '../assets/image/coffee.png';
import riot from '../assets/image/riot.png';
import burmer from '../assets/image/bumer.png';
import cap from '../assets/image/cap.png';
import bum from '../assets/image/bum.png';
import toy from '../assets/image/toy.png';
import './projects.css';

const Projects = () => {
  const [activeIndex, setActiveIndex] = useState(0);

   const slides = [
    { title: 'Coffee Shop', image: coffee, description: 'Explore our coffee shop website with a modern design and user-friendly interface.' },
    { title: 'Riot Games', image: riot, description: 'A project inspired by Riot Games, showcasing a dynamic and engaging design.' },
    { title: 'Burmer', image: burmer, description: 'Experience the Burmer project, highlighting innovative web design and functionality.' },
  ];
    const rightImages = [cap, toy, bum];

  const nextSlide = () => {
    setActiveIndex((prevIndex) => (prevIndex + 1) % slides.length);
  };

  const prevSlide = () => {
    setActiveIndex((prevIndex) => (prevIndex - 1 + slides.length) % slides.length);
  };

  return (
    <>
      <h1 className="project">My Project</h1>
      <hr />
      <div className="container">
        <div className="glasscontainer">
          <div className="content">
             <h2>{slides[activeIndex].title}</h2>
            <p>{slides[activeIndex].description}</p>
            <div className="carousel">
              <div
                className="carousel-inner"
                style={{ transform: `translateY(-${activeIndex * 100}%)` }}
              >
                {slides.map((slide, index) => (
                  <div className="carousel-item" key={index}>
                    <img src={slide.image} alt={`Project ${index + 1}`} />
                  </div>
                ))}
              </div>
            </div>
            <div className="carousel-controls">
              {/* Only show "down" button initially */}
              {activeIndex === 0 ? (
                <button onClick={nextSlide} className="bounce-button">
                  &#8595; {/* Down Arrow */}
                </button>
              ) : (
                <>
                  <button onClick={prevSlide} className="bounce-button">
                    &#8593; {/* Up Arrow */}
                  </button>
                  <button onClick={nextSlide} className="bounce-button">
                    &#8595; {/* Down Arrow */}
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
        <div className="secimg"               style={{ transform: `translateY(-${activeIndex * 10}%)` }}  >
          {/* Dynamically show the right-side image */}
          <img src={rightImages[activeIndex]} className='right-image' alt="Right side visual" />
        </div>
      </div>
    </>
  );
};

export default Projects;