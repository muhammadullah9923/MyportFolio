export default function Contact() {
  return (
    <section id="contact" className="py-20 px-6 bg-black text-white">

      <div className="max-w-5xl mx-auto text-center">

        <h2 className="text-4xl font-bold mb-4">Get In Touch</h2>

        <p className="text-gray-400 mb-12 max-w-2xl mx-auto">
          I'm open to freelance work, internships, and full-time opportunities.
          Feel free to contact me anytime.
        </p>

        {/* Contact Cards */}
        <div className="grid md:grid-cols-3 gap-6">

          {/* Email */}
          <div className="bg-gray-900 p-6 rounded-xl hover:scale-105 transition">
            <h3 className="text-xl font-semibold mb-2">Email</h3>
            <p className="text-gray-400">muhammadullah9923@gmail.com</p>
          </div>

          {/* Phone */}
          <div className="bg-gray-900 p-6 rounded-xl hover:scale-105 transition">
            <h3 className="text-xl font-semibold mb-2">WhatsApp</h3>
            <p className="text-gray-400">+92 3329923816</p>
          </div>

          {/* Location */}
          <div className="bg-gray-900 p-6 rounded-xl hover:scale-105 transition">
            <h3 className="text-xl font-semibold mb-2">Location</h3>
            <p className="text-gray-400"> Peshawar, Pakistan 🇵🇰</p>
          </div>

        </div>

        {/* Social Links */}
        <div className="mt-10 flex justify-center gap-6 text-gray-400">

          <a href="https://github.com/muhammadullah9923" className="hover:text-white">GitHub</a>
          <a href="https://www.linkedin.com/in/muhammad-ullah-9923/" className="hover:text-white">LinkedIn</a>
         

        </div>

      </div>

    </section>
  );
}