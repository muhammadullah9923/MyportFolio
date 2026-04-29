export default function Hero() {
  return (
    <section id="home" className="min-h-screen flex items-center justify-center bg-black text-white px-6">

      <article className="max-w-3xl text-center flex flex-col gap-6">

        {/* Small intro text */}
        <p className="text-gray-400 text-sm tracking-widest uppercase">
          Full-Stack Developer
        </p>

        {/* Main heading */}
        <h1 className="text-5xl md:text-6xl font-bold leading-tight">
          Hi, I'm <span className="text-blue-500">Muhammad</span>
        </h1>

        {/* Description */}
        <p className="text-gray-400 text-lg leading-relaxed max-w-2xl mx-auto">
          I build scalable web applications using React, Django, and FastAPI.
          I focus on clean architecture, performance, and user-friendly design.
        </p>

        {/* Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center mt-4">

          <button className="px-6 py-3 bg-blue-600 hover:bg-blue-700 rounded-xl transition font-medium">
           <a href="#projects">View Projects</a>
          </button>

          <button className="px-6 py-3 border border-gray-600 hover:border-white rounded-xl transition font-medium">
            <a href="#contact">Contact Me</a>
          </button>

        </div>

      </article>

    </section>
  );
}