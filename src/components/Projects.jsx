 export default function Projects() {
  return (
    <section id="projects" className="py-20 px-8 bg-black text-white">
      <h2 className="text-4xl font-bold text-center mb-10">
        Projects
      </h2>

        <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">

            <div className="p-6 bg-gray-800 rounded-xl">
            <h3 className="text-2xl font-bold">SmartCart</h3>
            <p className="text-gray-300 mt-2">
            
                AI-powered e-commerce platform for clothing recommendations.
                <a href="https://github.com/yourusername/smartcart" target="_blank" rel="noopener noreferrer" className="text-blue-400 hover:underline">
                view on GitHub
            </a>
            </p>
            </div>

            <div className="p-6 bg-gray-800 rounded-xl">
            <h3 className="text-2xl font-bold">Facebook Clone</h3>
            <p className="text-gray-300 mt-2">
                A social media platform clone with user authentication and feed functionality.
                <a href="https://github.com/muhammadullah9923/facebook" target="_blank" rel="noopener noreferrer" className="text-blue-400 hover:underline">
                view on GitHub
                </a>
            </p>
            </div>
            <div className="p-6 bg-gray-800 rounded-xl">
                <h3 className="text-2xl font-bold">Random Password Generator</h3>
                    <p className="text-gray-300 mt-2">
                        A simple tool to generate secure random passwords.
                        <a href="https://github.com/muhammadullah9923/Random-password-generator" target="_blank" rel="noopener noreferrer" className="text-blue-400 hover:underline">
                            view on GitHub
                        </a>
                    </p>
            </div>
            <div className="p-6 bg-gray-800 rounded-xl">
                <h3 className="text-2xl font-bold">VitalTaste</h3>
                    <p className="text-gray-300 mt-2">
                       Ai integrated reciepe recommendation system that suggests dishes based on user preferences and dietary restrictions.
                        <a href="https://github.com/muhammadullah9923/vitalTaste" target="_blank" rel="noopener noreferrer" className="text-blue-400 hover:underline">
                            view on GitHub
                        </a>
                    </p>
            </div>

      </div>
    </section>
  );
}

