import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="fixed w-full top-0 bg-black text-white flex justify-between items-center px-10 py-4 z-50">

      {/* Logo */}
      <Link to="/" className="flex items-center gap-2">
        <img src="/logo1.png" className="w-10" />
        <span className="font-bold">WORK HARD</span>
      </Link>

      {/* Links */}
      <ul className="flex gap-6">
        <Link to="/"><li className="hover:text-red-500">Home</li></Link>
        <Link to="/about"><li className="hover:text-red-500">About</li></Link>
        <Link to="/service"><li className="hover:text-red-500">Service</li></Link>
        <Link to="/contact"><li className="hover:text-red-500">Contact</li></Link>
      </ul>

      {/* Login */}
      <Link to="/login">
        <button className="border px-4 py-1 rounded hover:bg-red-500">
          Sign in
        </button>
      </Link>

    </nav>
  );
}