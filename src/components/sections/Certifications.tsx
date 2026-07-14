import React from 'react';
import { FaCertificate, FaPlane } from 'react-icons/fa';
import { motion } from 'framer-motion';

interface CertificationProps {
  title: string;
  issuer: string;
  color: string;
}

const CertificationCard = ({ title, issuer, color }: CertificationProps) => (
  <div className="relative bg-white border-4 border-black p-6 rounded-3xl border-b-8 border-r-8 hover:-translate-y-1 hover:border-b-4 hover:border-r-4 transition-all w-full shadow-neo flex items-center gap-4">
    <div className={`p-4 rounded-2xl border-4 border-black flex-shrink-0 ${color} shadow-neo-sm flex items-center justify-center text-black`}>
      <FaCertificate className="text-3xl" />
    </div>
    <div className="flex-grow">
      <h3 className="text-xl md:text-2xl font-shrikhand mb-1 uppercase tracking-wide leading-tight">{title}</h3>
      <p className="font-bold text-sm text-gray-700 bg-gray-100 px-2 py-1 border border-black rounded w-fit">{issuer}</p>
    </div>
  </div>
);

const Certifications = () => {
  const certifications = [
    {
      title: "Mastering Python",
      issuer: "Infosys Springboard",
      color: "bg-custom-yellow"
    },
    {
      title: "MySQL (Basic)",
      issuer: "HackerRank",
      color: "bg-custom-blue"
    },
    {
      title: "Foundations of Coding Back-End",
      issuer: "Microsoft | Coursera",
      color: "bg-custom-pink"
    },
    {
      title: "Javascript",
      issuer: "Infosys",
      color: "bg-custom-green"
    }
  ];

  return (
    <div className="relative w-full py-10">
      <div className="absolute top-1/2 left-0 w-full h-0 z-50 pointer-events-none flex items-center">
        <motion.div
          initial={{ x: "-50vw" }}
          animate={{ x: "150vw" }}
          transition={{
            duration: 8.5,
            repeat: Infinity,
            ease: "linear",
            repeatDelay: 2
          }}
          className="flex items-center absolute -translate-y-1/2"
        >
          <div className="w-[80vw] h-6 bg-white opacity-60 blur-xl rounded-full mr-[-20px]"></div>
          <div className="w-[60vw] h-3 bg-white opacity-80 blur-md rounded-full mr-[-40px] absolute right-[60px]"></div>
          <FaPlane className="text-gray-800 text-6xl drop-shadow-neo z-10" />
        </motion.div>
      </div>

      <section id="certifications" className="py-10 px-6 mx-auto max-w-7xl bg-custom-purple border-2 border-b-4 border-r-4 border-black rounded-3xl shadow-neo relative z-10">
        <div className="flex justify-center mb-10 relative z-10">
          <div className="bg-white px-8 py-3 rounded-full border-4 border-black w-fit shadow-neo">
            <h2 className="text-3xl font-shrikhand text-black tracking-wide">CERTIFICATIONS</h2>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 relative z-10">
          {certifications.map((cert, index) => (
            <CertificationCard key={index} {...cert} />
          ))}
        </div>
      </section>
    </div>
  );
};

export default Certifications;
