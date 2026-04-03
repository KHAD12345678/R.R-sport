import { useState } from "react";
import Navbar from "../components/Navbar";

export default function Register() {

  const [email, setEmail] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [error, setError] = useState<string>("");

  const handleRegister = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    // validation
    if (!email || !password) {
      setError("Please fill all fields");
      return;
    }

    if (password.length < 6) {
      setError("Password must be at least 6 characters");
      return;
    }

    setError("");

    console.log("Email:", email);
    console.log("Password:", password);

    alert("Account created ✅");
  };

  return (
    <>
      <Navbar />

      <div className="min-h-screen flex items-center justify-center bg-black text-white">

        <form
          onSubmit={handleRegister}
          className="bg-gray-900 p-8 rounded-xl w-80 shadow-lg"
        >

          <h2 className="text-2xl mb-6 text-center">
            Register
          </h2>

          {/* Error */}
          {error && (
            <p className="bg-red-500 p-2 rounded mb-4 text-sm text-center">
              {error}
            </p>
          )}

          {/* Email */}
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full mb-4 p-3 rounded bg-gray-800 focus:outline-none focus:ring-2 focus:ring-red-500"
          />

          {/* Password */}
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full mb-6 p-3 rounded bg-gray-800 focus:outline-none focus:ring-2 focus:ring-red-500"
          />

          {/* Button */}
          <button className="w-full bg-red-500 py-3 rounded hover:bg-red-600">
            Sign Up
          </button>

        </form>

      </div>
    </>
  );
}