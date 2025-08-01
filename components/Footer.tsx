export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-xl font-bold mb-4">Portfolio</h3>
            <p className="text-gray-400">
              Creating beautiful and functional web applications with modern technologies.
            </p>
          </div>
          <div>
            <h3 className="text-xl font-bold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li><a href="#about" className="text-gray-400 hover:text-white">About</a></li>
              <li><a href="#services" className="text-gray-400 hover:text-white">Services</a></li>
              <li><a href="#contact" className="text-gray-400 hover:text-white">Contact</a></li>
            </ul>
          </div>
          <div>
            <h3 className="text-xl font-bold mb-4">Connect</h3>
            <ul className="space-y-2">
              <li><a href="https://github.com/Hassen-Mosbeh" className="text-gray-400 hover:text-white">GitHub</a></li>
              <li><a href="https://www.linkedin.com/in/mosbeh-hassen-433142267" className="text-gray-400 hover:text-white">LinkedIn</a></li>
              <li><a href="https://x.com/HMosbeh2335" className="text-gray-400 hover:text-white">Twitter</a></li>
            </ul>
          </div>
        </div>
        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
          <p>&copy; {new Date().getFullYear()} Hassen Portfolio. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}