import React from 'react';
import { FaExternalLinkAlt, FaCode } from 'react-icons/fa';

const ProjectCard = ({ title, tools, description, link, color, isLive }: any) => (
  <div className={`bg-white border-4 border-black rounded-3xl  p-6 shadow-neo hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition-all relative overflow-hidden`}>
    
    <div className={`absolute top-0 left-0 right-0 h-4 ${color} border-b-4 border-black`}></div>
    
    <div className="mt-4 flex justify-between items-start mb-4">
        <div>
            <h3 className="text-2xl font-shrikhand">{title}</h3>
            {isLive && (
              <span className="bg-red-500 text-white text-xs font-bold px-2 py-1 border border-black rounded-md ml-1 animate-pulse">
                  LIVE PROJECT
              </span>
            )}
        </div>
        <a href={link} target="_blank" rel="noreferrer" className="bg-black text-white p-2 rounded-lg hover:bg-gray-800 transition-colors">
            <FaExternalLinkAlt />
        </a>
    </div>

    <div className="flex flex-wrap gap-2 mb-4">
        {tools.map((t: string) => (
            <span key={t} className="bg-gray-100 border border-black px-2 py-1 text-xs font-bold font-mono rounded-md">
                {t}
            </span>
        ))}
    </div>

    <ul className="list-disc list-inside space-y-2 text-sm font-medium border-t-2 border-black pt-4">
        {description.map((point: string, i: number) => (
            <li key={i}>{point}</li>
        ))}
    </ul>
  </div>
);

const Projects = () => {
    const projects = [
      {
        title: "Furrr - PetCare AI",
        color: "bg-custom-purple", 
        tools: ["Flutter", "Dart", "Gemini AI", "OpenStreetMap API", "Secure Storage"],
        link: "https://github.com/gayathrii3/furrr_petcare_app", 
        description: [
          "AI-powered pet care app built with Flutter and Gemini AI, providing Indian pet owners with real-time health and behavioral insights.",
          "Features an interactive sound board, smart symptom checker, behavior analyzer, and custom jumping navigation bar.",
          "Includes a localized real-time vet finder (OpenStreetMap) and secure hardware-backed API key storage."
        ]
      },
      {
        title: "SafeOrbit",
        color: "bg-custom-blue",
        tools: ["HTML5", "Vanilla CSS", "JavaScript", "Python", "Flask", "Leaflet.js", "SQLite"],
        link: "https://github.com/gayathrii3/safeorbit---community-saferoute-system",
        description: [
          "Safety intelligence platform mapping public security using NLP sentiment analysis and glowing heatmaps.",
          "Generates dynamic color-coded routing (Green/Yellow/Red) based on calculated journey safety scores.",
          "Recalculates route safety based on time-of-day and plots nearby emergency points of interest (police, hospitals, etc.)."
        ]
      },
      {
        title: "Binance Futures Bot",
        color: "bg-custom-pink",
        tools: ["Python", "Binance API", "CLI", "Logging"],
        link: "https://github.com/gayathrii3/binance-futures-trading-bot",
        description: [
          "A Python application designed to place automated and interactive orders on the Binance Futures Testnet (USDT-M).",
          "Features standard command-line argument parsing and an interactive step-by-step setup wizard with live validation.",
          "Implements robust error handling (BinanceAPIException) and granular, color-coded logging to both file and console."
        ]
      }
    ];

  return (
    <section id="projects" className="py-10 px-4 mx-auto max-w-7xl  bg-custom-yellow border-2 border-b-4 border-r-4 border-black rounded-3xl shadow-neo">
      <div className="flex items-center gap-4 mb-10">
        <div className="bg-custom-green px-8 py-3 rounded-full border-4 border-black shadow-neo">
            <h2 className="text-3xl font-shrikhand text-white">PROJECTS</h2>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {projects.map((p, i) => (
            <ProjectCard key={i} {...p} />
        ))}
      </div>
    </section>
  );
};

export default Projects;