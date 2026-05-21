import React from "react";
import {
  FaBullseye,
  FaEye,
  FaShieldAlt,
  FaUsers,
  FaRegNewspaper,
  FaGlobeAsia,
} from "react-icons/fa";

export const metadata = {
  title: "About Dragon News",
  description:
    "Learn more about Dragon News and our mission to provide the latest news from around the world.",
};

const stats = [
  { label: "Articles Published", value: "50K+" },
  { label: "Monthly Readers", value: "2M+" },
  { label: "Countries Covered", value: "120+" },
  { label: "Team Members", value: "80+" },
];

const values = [
  {
    icon: <FaBullseye size={28} className="text-orange-500" />,
    title: "Our Mission",
    desc: "To deliver accurate, timely, and unbiased news that empowers readers to understand and engage with the world around them.",
  },
  {
    icon: <FaEye size={28} className="text-orange-500" />,
    title: "Our Vision",
    desc: "A world where every person has free access to reliable information and can make informed decisions about their lives and society.",
  },
  {
    icon: <FaShieldAlt size={28} className="text-orange-500" />,
    title: "Integrity",
    desc: "We uphold the highest journalistic standards. Every story is fact-checked, sourced, and reviewed before publication.",
  },
  {
    icon: <FaUsers size={28} className="text-orange-500" />,
    title: "Community",
    desc: "Our readers are at the heart of everything we do. We listen, engage, and serve communities both local and global.",
  },
  {
    icon: <FaRegNewspaper size={28} className="text-orange-500" />,
    title: "Innovation",
    desc: "We embrace new technologies to deliver news in formats that are engaging, accessible, and easy to understand.",
  },
  {
    icon: <FaGlobeAsia size={28} className="text-orange-500" />,
    title: "Global Reach",
    desc: "With correspondents across 120+ countries, we bring stories from every corner of the globe directly to you.",
  },
];

const team = [
  {
    name: "Anika Rahman",
    role: "Editor-in-Chief",
    img: "https://i.pravatar.cc/150?img=47",
  },
  {
    name: "James Ortega",
    role: "Head of Investigations",
    img: "https://i.pravatar.cc/150?img=12",
  },
  {
    name: "Priya Nair",
    role: "Senior Reporter",
    img: "https://i.pravatar.cc/150?img=45",
  },
  {
    name: "Chen Wei",
    role: "Technology Correspondent",
    img: "https://i.pravatar.cc/150?img=33",
  },
];

const AboutPage = () => {
  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      {/* Hero */}
      <section className="text-center mb-14">
        <span className="inline-block bg-orange-100 text-orange-600 text-xs font-semibold px-3 py-1 rounded-full mb-4 uppercase tracking-widest">
          About Us
        </span>
        <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 leading-tight mb-4">
          The Story Behind{" "}
          <span className="text-orange-500">Dragon News</span>
        </h1>
        <p className="text-gray-500 max-w-2xl mx-auto text-lg leading-relaxed">
          Founded in 2010, Dragon News has grown from a small local bulletin
          into one of the most trusted digital news platforms across Asia and
          beyond. We believe great journalism changes the world.
        </p>
      </section>

      {/* Stats */}
      <section className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
        {stats.map((s) => (
          <div
            key={s.label}
            className="bg-white border border-gray-100 rounded-xl shadow-sm p-6 text-center hover:shadow-md transition-shadow"
          >
            <p className="text-3xl font-extrabold text-orange-500">{s.value}</p>
            <p className="text-gray-500 text-sm mt-1 font-medium">{s.label}</p>
          </div>
        ))}
      </section>

      {/* Values */}
      <section className="mb-16">
        <h2 className="text-2xl font-bold text-gray-800 mb-8 text-center">
          What We Stand For
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {values.map((v) => (
            <div
              key={v.title}
              className="bg-white border border-gray-100 rounded-xl p-6 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-200"
            >
              <div className="mb-3">{v.icon}</div>
              <h3 className="text-lg font-bold text-gray-800 mb-2">{v.title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed">{v.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Team */}
      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-800 mb-8 text-center">
          Meet Our Team
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {team.map((member) => (
            <div
              key={member.name}
              className="bg-white border border-gray-100 rounded-xl shadow-sm p-5 text-center hover:shadow-md transition-shadow"
            >
              <img
                src={member.img}
                alt={member.name}
                className="w-20 h-20 rounded-full mx-auto mb-3 object-cover border-4 border-orange-100"
              />
              <p className="font-bold text-gray-800">{member.name}</p>
              <p className="text-orange-500 text-xs font-medium mt-0.5">
                {member.role}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default AboutPage;