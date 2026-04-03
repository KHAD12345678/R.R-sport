import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const images = ["/p2.jpg", "/p1.jpg", "/P4.webp"];

export default function Hero() {
  const [index, setIndex] = useState<number>(0);
  const navigate = useNavigate(); // 👈 مهم

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % images.length);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="h-screen w-full relative overflow-hidden">

      {/* Image */}
      <img
        src={images[index]}
        className="w-full h-full object-cover"
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/50 flex items-center justify-center">

        <div className="text-center text-white px-4">

          <h1 className="text-4xl md:text-6xl font-bold">
            STEP UP YOUR
          </h1>

          <h2 className="text-5xl md:text-7xl text-red-500 font-bold">
            FITNESS WITH US
          </h2>

          <p className="mt-4 text-gray-300">
            Build your body with professional touch
          </p>

          {/* 👇 هنا التعديل */}
          <button
            onClick={() => navigate("/login")}
            className="mt-6 bg-red-500 px-6 py-3 rounded-lg hover:bg-red-600 transition"
          >
            JOIN US
          </button>

        </div>
      </div>
    </div>
  );
}