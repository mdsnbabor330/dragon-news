import React from "react";
import {
  FaBriefcase,
  FaMapMarkerAlt,
  FaClock,
  FaHeart,
  FaLaptop,
  FaGraduationCap,
  FaPlane,
  FaDollarSign,
} from "react-icons/fa";

export const metadata = {
  title: "Career at Dragon News",
  description:
    "Explore career opportunities at Dragon News and grow your journalism career.",
};

const jobs = [
  {
    title: "Senior Reporter – Politics",
    department: "Editorial",
    location: "Dhaka, Bangladesh",
    type: "Full-time",
    desc: "Cover national and international political events, conduct interviews, and deliver breaking news with accuracy and speed.",
  },
  {
    title: "Frontend Developer",
    department: "Technology",
    location: "Remote",
    type: "Full-time",
    desc: "Build and maintain our reader-facing web platform using React and Next.js. Work closely with design and editorial teams.",
  },
  {
    title: "Data Journalist",
    department: "Editorial",
    location: "Hybrid – Dhaka",
    type: "Full-time",
    desc: "Transform complex datasets into compelling visual stories. Experience with D3.js or Flourish is a plus.",
  },
  {
    title: "Social Media Manager",
    department: "Marketing",
    location: "Dhaka, Bangladesh",
    type: "Full-time",
    desc: "Grow our audience across platforms, craft engaging content, and analyze performance metrics to refine our strategy.",
  },
  {
    title: "Video Producer",
    department: "Multimedia",
    location: "Dhaka, Bangladesh",
    type: "Contract",
    desc: "Produce, shoot, and edit short-form video content for our digital channels including YouTube and social media.",
  },
  {
    title: "Investigative Journalist – Intern",
    department: "Editorial",
    location: "Dhaka, Bangladesh",
    type: "Internship",
    desc: "Support senior investigative reporters, assist with research, source verification, and writing under mentorship.",
  },
];

const benefits = [
  {
    icon: <FaDollarSign size={22} className="text-orange-500" />,
    title: "Competitive Pay",
    desc: "Market-rate salaries with annual performance reviews and bonuses.",
  },
  {
    icon: <FaHeart size={22} className="text-orange-500" />,
    title: "Health & Wellness",
    desc: "Comprehensive medical, dental, and mental health coverage for you and your family.",
  },
  {
    icon: <FaLaptop size={22} className="text-orange-500" />,
    title: "Remote Friendly",
    desc: "Flexible remote and hybrid work policies for most technology roles.",
  },
  {
    icon: <FaGraduationCap size={22} className="text-orange-500" />,
    title: "Learning Budget",
    desc: "Annual learning stipend for courses, conferences, and certifications.",
  },
  {
    icon: <FaPlane size={22} className="text-orange-500" />,
    title: "Paid Time Off",
    desc: "Generous PTO, national holidays, and parental leave policies.",
  },
  {
    icon: <FaBriefcase size={22} className="text-orange-500" />,
    title: "Growth Opportunities",
    desc: "Clear career paths and internal mobility across teams and countries.",
  },
];

const typeColors = {
  "Full-time": "bg-green-100 text-green-700",
  Contract: "bg-blue-100 text-blue-700",
  Internship: "bg-purple-100 text-purple-700",
};

const CareerPage = () => {
  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      {/* Hero */}
      <section className="text-center mb-14">
        <span className="inline-block bg-orange-100 text-orange-600 text-xs font-semibold px-3 py-1 rounded-full mb-4 uppercase tracking-widest">
          Careers
        </span>
        <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 leading-tight mb-4">
          Build the Future of{" "}
          <span className="text-orange-500">Journalism</span>
        </h1>
        <p className="text-gray-500 max-w-2xl mx-auto text-lg leading-relaxed">
          Join a passionate team of journalists, developers, and creatives
          who believe in the power of information. We are always looking for
          outstanding talent to help tell the stories that matter.
        </p>
      </section>

      {/* Benefits */}
      <section className="mb-16">
        <h2 className="text-2xl font-bold text-gray-800 mb-8 text-center">
          Why Work With Us?
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {benefits.map((b) => (
            <div
              key={b.title}
              className="bg-white border border-gray-100 rounded-xl p-5 shadow-sm flex gap-4 hover:shadow-md hover:-translate-y-1 transition-all duration-200"
            >
              <div className="mt-0.5 shrink-0">{b.icon}</div>
              <div>
                <h3 className="font-bold text-gray-800 mb-1">{b.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{b.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Open Positions */}
      <section className="mb-14">
        <h2 className="text-2xl font-bold text-gray-800 mb-8 text-center">
          Open Positions
        </h2>
        <div className="space-y-4">
          {jobs.map((job) => (
            <div
              key={job.title}
              className="bg-white border border-gray-100 rounded-xl shadow-sm p-6 hover:shadow-md hover:border-orange-200 transition-all duration-200 flex flex-col md:flex-row md:items-center md:justify-between gap-4"
            >
              <div className="flex-1">
                <div className="flex flex-wrap items-center gap-2 mb-2">
                  <h3 className="text-lg font-bold text-gray-800">
                    {job.title}
                  </h3>
                  <span
                    className={`text-xs font-semibold px-2.5 py-0.5 rounded-full ${
                      typeColors[job.type]
                    }`}
                  >
                    {job.type}
                  </span>
                </div>
                <p className="text-gray-500 text-sm mb-3 leading-relaxed">
                  {job.desc}
                </p>
                <div className="flex flex-wrap gap-4 text-xs text-gray-400 font-medium">
                  <span className="flex items-center gap-1">
                    <FaBriefcase size={11} /> {job.department}
                  </span>
                  <span className="flex items-center gap-1">
                    <FaMapMarkerAlt size={11} /> {job.location}
                  </span>
                  <span className="flex items-center gap-1">
                    <FaClock size={11} /> {job.type}
                  </span>
                </div>
              </div>
              <a
                href={`mailto:careers@dragonnews.com?subject=Application for ${job.title}`}
                className="shrink-0 bg-orange-500 hover:bg-orange-600 text-white text-sm font-semibold px-5 py-2.5 rounded-lg transition-colors"
              >
                Apply Now
              </a>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="bg-orange-50 border border-orange-100 rounded-2xl p-10 text-center">
        <h2 className="text-2xl font-bold text-gray-800 mb-3">
          Don&apos;t see a role that fits?
        </h2>
        <p className="text-gray-500 mb-6 max-w-xl mx-auto">
          We are always interested in hearing from talented people. Send us your
          resume and a brief note about what you&apos;d like to contribute.
        </p>
        <a
          href="mailto:careers@dragonnews.com"
          className="inline-block bg-orange-500 hover:bg-orange-600 text-white font-semibold px-8 py-3 rounded-lg transition-colors"
        >
          Get In Touch
        </a>
      </section>
    </div>
  );
};

export default CareerPage;