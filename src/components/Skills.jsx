export default function Skills() {
  return (
    <section id="skills" className="py-20 px-8 bg-gray-900 text-white text-center">
      
      <h2 className="text-4xl font-bold mb-10">Skills</h2>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">

        <div className="p-4 bg-gray-800 rounded-xl hover:scale-105 transition">
          React
        </div>

        <div className="p-4 bg-gray-800 rounded-xl hover:scale-105 transition">
          Django
        </div>

        <div className="p-4 bg-gray-800 rounded-xl hover:scale-105 transition">
          FastAPI
        </div>

        <div className="p-4 bg-gray-800 rounded-xl hover:scale-105 transition">
          PostgreSQL
        </div>

        <div className="p-4 bg-gray-800 rounded-xl hover:scale-105 transition">
          JavaScript
        </div>

        <div className="p-4 bg-gray-800 rounded-xl hover:scale-105 transition">
          Python
        </div>

        <div className="p-4 bg-gray-800 rounded-xl hover:scale-105 transition">
          Git & GitHub
        </div>

        <div className="p-4 bg-gray-800 rounded-xl hover:scale-105 transition">
          REST APIs
        </div>

      </div>

    </section>
  );
}

