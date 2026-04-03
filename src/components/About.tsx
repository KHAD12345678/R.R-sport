import Navbar  from "./Navbar";
export default function About() {
  return (
    <>
    <Navbar />
    <div className="bg-black text-white py-20 px-10 flex flex-col md:flex-row items-center gap-10">

      <img src="/p1.jpg" className="w-full md:w-1/2 rounded-lg" />

       <div className="max-w-4xl mx-auto text-gray-300 space-y-6">
              <div className="min-h-screen bg-black text-white px-10 py-20">

        <h1 className="text-4xl text-red-500 font-bold text-center mb-10">
          ABOUT FITNESS
        </h1>
          <p>
            Fitness is not just about building muscles, it's about improving your lifestyle.
            Regular exercise helps you stay healthy, reduce stress and boost your energy.
          </p>

          <p>
            Training includes strength workouts, cardio exercises and flexibility training.
            A balanced routine helps you achieve the best results.
          </p>

          <p>
            Our goal is to help you become stronger, healthier and more confident 💪
          </p>
         </div>
        </div>

    </div>
    </>
  );
}