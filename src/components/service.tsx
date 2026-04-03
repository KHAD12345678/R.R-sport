import Navbar from "../components/Navbar";

export default function Service() {
  return (
    <>
      <Navbar />

      <div className="min-h-screen bg-black text-white px-10 py-20">

        <h1 className="text-4xl text-red-500 text-center mb-10">
          FAQ / SERVICES
        </h1>

        <div className="max-w-3xl mx-auto space-y-6">

          <div className="bg-gray-900 p-5 rounded-lg">
            <h2 className="font-bold">What services do we offer?</h2>
            <p className="text-gray-400">Personal training, group classes and diet plans.</p>
          </div>

          <div className="bg-gray-900 p-5 rounded-lg">
            <h2 className="font-bold">Do I need experience?</h2>
            <p className="text-gray-400">No, we help beginners and professionals.</p>
          </div>

          <div className="bg-gray-900 p-5 rounded-lg">
            <h2 className="font-bold">How can I join?</h2>
            <p className="text-gray-400">Just create an account and contact us.</p>
          </div>

        </div>

      </div>
    </>
  );
}