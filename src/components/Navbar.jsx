// const Navbar = () => {
//   return (
//     <nav className="flex justify-between items-center px-10 py-4 shadow">
//       <h1 className="text-xl font-bold text-blue-600">Nexora Studio</h1>
//       <ul className="flex gap-6 text-gray-600">
//         <li>Home</li>
//         <li>Projects</li>
//         <li>Clients</li>
//         <li>Contact</li>
//       </ul>
//     </nav>
//   );
// };

// export default Navbar;

import logo from "../assets/logo.png";
const Navbar = () => {
  return (
    <nav className="flex justify-between items-center px-10 py-4 shadow bg-white sticky top-0 z-50">
      <a href="#home" className="flex items-center gap-2 select-none">
        <img src={logo} alt="Nexora Studio" className="w-8 h-8" />
        <span className="text-xl font-bold text-blue-600">
          Nexora Studio
        </span>
      </a>

      <ul className="flex gap-6 text-gray-600 font-medium">
        <li><a href="#home" className="hover:text-blue-600">Home</a></li>
        <li><a href="#projects" className="hover:text-blue-600">Projects</a></li>
        <li><a href="#clients" className="hover:text-blue-600">Clients</a></li>
        <li><a href="#contact" className="hover:text-blue-600">Contact</a></li>
      </ul>
    </nav>
  );
};

export default Navbar;
