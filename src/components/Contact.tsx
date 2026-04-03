import Navbar from "../components/Navbar";

export default function Contact() {
  return (
    <>
      <Navbar />

      <div className="min-h-screen bg-black text-white flex items-center justify-center">

        <form className="bg-gray-900 p-8 rounded-xl w-full max-w-md">

          <h2 className="text-3xl text-center mb-6">Contact Us</h2>

          <input className="w-full mb-4 p-3 rounded bg-gray-800" placeholder="Full Name" />
          <input className="w-full mb-4 p-3 rounded bg-gray-800" placeholder="Email" />
          <textarea className="w-full mb-4 p-3 rounded bg-gray-800" placeholder="Message" />

          <button className="w-full bg-red-500 py-3 rounded hover:bg-red-600">
            Send Message
          </button>

        </form>

      </div>
    </>
  );
}