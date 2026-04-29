export default function Navbar() {
  return (
    <nav className="bg-blue-800 text-white sticky top-0 z-50">

      <div className="max-w-6xl mx-auto flex items-center justify-between p-4">

        {/* Logo */}
        <div className="flex items-center gap-3">
          <img
            src="src/assets/profile.png"
            alt="logo"
            className="h-10 w-10 rounded-full object-cover"
          />
          <h1 className="font-bold text-lg">My Portfolio</h1>
        </div>

        {/* Menu */}
        <ul className="hidden md:flex space-x-8">
          <li><a href="#home" className="hover:text-blue-300 cursor-pointer">Home</a></li>
          <li><a href="#about" className="hover:text-blue-300 cursor-pointer">About</a></li>
          <li><a href="#projects" className="hover:text-blue-300 cursor-pointer">Projects</a></li>
          <li><a href="#skills" className="hover:text-blue-300 cursor-pointer">Skills</a></li>
          <li><a href="#contact" className="hover:text-blue-300 cursor-pointer">Contact</a></li>
        </ul>

      </div>

    </nav>
  );
}