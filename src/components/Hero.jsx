// const Hero = () => {
//   return (
//     <section id="home" className="bg-blue-50 py-20 px-10 grid md:grid-cols-2 gap-10 items-center">
//       <div>
//         <h1 className="text-4xl font-bold text-gray-800 mb-4">
//           Consultation, Design <br /> & Marketing
//         </h1>
//         <p className="text-gray-600">
//           Helping brands grow with innovative digital solutions.
//         </p>
//       </div>

//       <div className="bg-blue-600 p-8 rounded-lg text-white">
//         <h2 className="text-xl font-semibold mb-4">Get a Free Consultation</h2>
//         <input className="w-full p-2 mb-3 rounded text-black" placeholder="Full Name" />
//         <input className="w-full p-2 mb-3 rounded text-black" placeholder="Email Address" />
//         <input className="w-full p-2 mb-3 rounded text-black" placeholder="Mobile Number" />
//         <input className="w-full p-2 mb-4 rounded text-black" placeholder="City" />
//         <button className="bg-orange-500 w-full py-2 rounded font-semibold">
//           Get Quick Quote
//         </button>
//       </div>
//     </section>
//   );
// };

// export default Hero;


import heroBg from "../assets/hero-bg.jpg";

const Hero = () => {
  return (
    <section
      id="home"
      className="relative min-h-[80vh] flex items-center"
      style={{
        backgroundImage: `url(${heroBg})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {/* Dark overlay */}
      <div className="absolute inset-0 bg-black/50"></div>

      {/* Content */}
      <div className="relative z-10 w-full px-10 grid md:grid-cols-2 gap-10 items-center text-white">
        
        {/* Left text */}
        <div>
          <h1 className="text-4xl md:text-5xl font-bold mb-4 leading-tight">
            Consultation, Design <br /> & Marketing
          </h1>
          <p className="text-lg text-gray-200 max-w-md">
            Helping brands grow with innovative digital solutions and
            data-driven strategies.
          </p>
        </div>

        {/* Right form */}
        <div className="bg-brown-600 p-8 rounded-lg shadow-lg max-w-md ml-auto">
          <h2 className="text-xl font-semibold mb-4 text-white">
            Get a Free Consultation
          </h2>

          <input
            className="w-full p-2 mb-3 rounded text-black"
            placeholder="Full Name"
          />
          <input
            className="w-full p-2 mb-3 rounded text-black"
            placeholder="Email Address"
          />
          <input
            className="w-full p-2 mb-3 rounded text-black"
            placeholder="Mobile Number"
          />
          <input
            className="w-full p-2 mb-4 rounded text-black"
            placeholder="City"
          />

          <button className="bg-orange-500 w-full py-2 rounded font-semibold hover:bg-orange-600">
            Get Quick Quote
          </button>
        </div>

      </div>
    </section>
  );
};

export default Hero;
