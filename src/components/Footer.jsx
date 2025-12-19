const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-300 py-10 px-10">
      <div className="grid md:grid-cols-4 gap-8 max-w-6xl mx-auto">
        
        <div>
          <h3 className="text-white font-bold mb-3">Nexora Studio</h3>
          <p className="text-sm">
            A modern digital consultancy platform delivering design,
            development and marketing solutions.
          </p>
        </div>

        <div>
          <h4 className="text-white font-semibold mb-2">Company</h4>
          <ul className="space-y-1 text-sm">
            <li>About Us</li>
            <li>Projects</li>
            <li>Clients</li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-semibold mb-2">Legal</h4>
          <ul className="space-y-1 text-sm">
            <li>Privacy Policy</li>
            <li>Terms & Conditions</li>
            <li>Licenses</li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-semibold mb-2">Author</h4>
          <p className="text-sm">
            Built by <strong>Nitesh Patil</strong><br />
            Full Stack Developer<br />
            Medicaps University, Indore
          </p>
        </div>

      </div>

      <div className="text-center text-xs mt-8 text-gray-500">
        © {new Date().getFullYear()} Nexora Studio. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
