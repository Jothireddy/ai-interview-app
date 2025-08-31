import React from "react";

const slides = [
  {
    title: "Welcome to Rigal",
    text: "An AI-powered placement toolkit built to make your journey from college to career seamless.",
  },
  {
    title: "The Problem",
    text: "Students struggle with outdated placement processes, generic resumes, and lack of interview preparation.",
  },
  {
    title: "Our Solution",
    text: "Rigal unifies everything: resume building, mock interviews, and AI tutors — all in one suite.",
  },
  {
    title: "Resume Pro",
    text: "Generate industry-ready resumes tailored to job descriptions in seconds.",
  },
  {
    title: "Smart Resume Score",
    text: "Get instant feedback on your resume with actionable suggestions to improve it.",
  },
  {
    title: "Campus Suite",
    text: "A dashboard for colleges to track student placement readiness and performance.",
  },
  {
    title: "Mock Interview AI",
    text: "Practice interviews with AI that mimics real recruiters and provides feedback.",
  },
  {
    title: "AI Tutor",
    text: "Personalized learning paths to strengthen weak areas and ace technical rounds.",
  },
  {
    title: "Real-Time Feedback",
    text: "From resumes to interviews, receive continuous feedback for improvement.",
  },
  {
    title: "One Unified Platform",
    text: "No more juggling multiple apps — everything you need for placements in one place.",
  },
  {
    title: "Why Rigal?",
    text: "Because getting your dream job shouldn’t be stressful — it should be smart.",
  },
];

// Utility for Cartesia-style gradient text
const GradientText = ({ children }) => (
  <span className="bg-gradient-to-r from-gray-900 via-gray-700 to-black text-transparent bg-clip-text">
    {children}
  </span>
);

export default function RigalLanding() {
  return (
    <div className="bg-white text-gray-900 font-inter">
      
      {/* Hero Section */}
      <section className="min-h-screen flex flex-col items-center justify-center px-8 py-24 border-b border-gray-200">
        <div className="max-w-3xl w-full text-center space-y-6">
          <h1 className="text-7xl font-bold tracking-tight mb-6 leading-none">
            <GradientText>Rigal</GradientText>
          </h1>
          <p className="text-2xl text-gray-700 tracking-wide font-medium">
            The AI-powered placement toolkit for students
          </p>
        </div>
      </section>

      {/* Slides Section */}
      <section className="px-8 py-24 bg-white">
        <div className="max-w-5xl mx-auto space-y-28">
          {slides.map((slide, idx) => (
            <div
              key={idx}
              className={`flex flex-col md:flex-row items-center gap-16 ${
                idx % 2 === 1 ? "md:flex-row-reverse" : ""
              }`}
            >
              <div className="md:w-2/3">
                <h2 className="text-4xl font-semibold tracking-tight mb-5 leading-tight">
                  <GradientText>{slide.title}</GradientText>
                </h2>
                <p className="text-xl text-gray-600 leading-relaxed">
                  {slide.text}
                </p>
              </div>
              <div className="md:w-1/3 h-44 rounded-2xl bg-gray-50 flex items-center justify-center text-gray-400 border border-gray-200 text-lg font-semibold">
                Coming Soon
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="px-8 py-12 border-t border-gray-200 text-center text-sm text-gray-400">
        © {new Date().getFullYear()} Rigal. All rights reserved.
      </footer>
    </div>
  );
}