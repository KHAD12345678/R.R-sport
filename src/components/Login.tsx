import { useState } from "react";
import { Link } from "react-router-dom";
import Navbar  from "./Navbar";

export default function Login() {

  const [email, setEmail] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [error, setError] = useState<string>("");

  const handleLogin = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!email || !password) {
      setError("Please fill all fields");
      return;
    }

    // Demo فقط
    if (email === "admin@gmail.com" && password === "123456") {
      alert("Login success ✅");
    } else {
      setError("Invalid email or password");
    }
  };

  return (
    <>
    <Navbar />
    <div className="h-screen flex items-center justify-center bg-black">

      {/* Card */}
      <div className="bg-gray-900 p-8 rounded-2xl shadow-lg w-80 text-white">

        <h2 className="text-3xl font-bold text-center mb-6">
          Welcome Back
        </h2>

        {/* Error */}
        {error && (
          <p className="bg-red-500 text-white text-sm p-2 rounded mb-4 text-center">
            {error}
          </p>
        )}

        <form onSubmit={handleLogin}>

          {/* Email */}
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full mb-4 p-3 rounded-lg bg-gray-800 focus:outline-none focus:ring-2 focus:ring-red-500"
          />

          {/* Password */}
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full mb-6 p-3 rounded-lg bg-gray-800 focus:outline-none focus:ring-2 focus:ring-red-500"
          />

          {/* Button */}
          <button className="w-full bg-red-500 py-3 rounded-lg hover:bg-red-600 transition duration-300">
            Sign In
          </button>

        </form>

        {/* Footer */}
        <p className="text-center text-sm mt-4 text-gray-400">
          Don’t have an account? 
           <Link to="/register" className="text-red-500 ml-1">
    Sign up
  </Link>
        </p>

      </div>
    </div>
    </>
  );
}