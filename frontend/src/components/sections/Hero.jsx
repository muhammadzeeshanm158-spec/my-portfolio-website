import React, { useState } from "react";
import { motion } from "framer-motion";
import { Typewriter } from "react-simple-typewriter";
import { heroData } from "../../data.js";

const Hero = () => {
  const [imageError, setImageError] = useState(false);

  const hero = heroData;

  if (!hero) {
    return null;
  }

  const title = hero.title?.trim() || "";
  const shortBio = hero.short_bio?.trim() || "";

  // ✅ FIXED - | se split karo! , se nahi!
  const roles = (hero.subtitle || "")
    .split("|")
    .map((role) => role.trim())
    .filter(Boolean);

  const longestRole = roles.reduce((a, b) => (b.length > a.length ? b : a), "");

  const profileImage = hero.profile_image_url?.trim() || "";
  const resumeUrl = hero.resume_url?.trim() || "";

  const hasContent =
    title || shortBio || roles.length > 0 || profileImage || resumeUrl;

  if (!hasContent) {
    return null;
  }

  return (
    <section
      id="home"
      className="min-h-screen flex items-center bg-[#f8fafc] dark:bg-[#0a0a0a] px-5 sm:px-8 lg:px-20 py-20 transition-colors duration-300"
    >
      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">

        {/* Real Hero Content */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className={`text-center lg:text-left ${
            profileImage ? "order-2 lg:order-1" : "order-1"
          }`}
        >
          {title && (
            <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-black leading-tight tracking-tight text-slate-900 dark:text-white wrap-break-word">
              {title}
            </h1>
          )}

          {/* ✅ Typewriter - Pehle jaisa! */}
          {roles.length > 0 && (
            <h2 className="mt-4 relative text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-black leading-tight">
              {/* Invisible placeholder: height fix rakhta hai */}
              <span className="invisible block" aria-hidden="true">
                {longestRole}
              </span>

              {/* Real typewriter: placeholder ke upar */}
              <span className="absolute inset-0 bg-linear-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                <Typewriter
                  words={roles}
                  loop
                  cursor
                  cursorStyle="|"
                  typeSpeed={80}
                  deleteSpeed={50}
                  delaySpeed={1500}
                />
              </span>
            </h2>
          )}

          {shortBio && (
            <p className="text-slate-600 dark:text-gray-300 text-sm sm:text-base mt-6 leading-relaxed max-w-xl mx-auto lg:mx-0">
              {shortBio}
            </p>
          )}

          {(title || shortBio || roles.length > 0) && (
            <div className="flex flex-wrap justify-center lg:justify-start gap-3 mt-8">
              <a
                href="#projects"
                className="px-6 py-3 rounded-full bg-black dark:bg-white text-white dark:text-black text-sm font-bold hover:bg-slate-800 dark:hover:bg-gray-200 hover:scale-105 hover:shadow-lg active:scale-95 transition-all duration-300"
              >
                View Projects
              </a>

              {resumeUrl && (
                <a
                  href={resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  download="Zeeshan-CV.pdf"
                  className="group px-6 py-3 rounded-full bg-white dark:bg-transparent border-2 border-gray-900 dark:border-white text-gray-900 dark:text-white text-sm font-bold flex items-center gap-2 hover:bg-gray-900 hover:text-white dark:hover:bg-white dark:hover:text-black hover:scale-105 hover:shadow-lg active:scale-95 transition-all duration-300"
                >
                  <svg className="w-4 h-4 transition-transform duration-300 group-hover:translate-y-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                  </svg>
                  Download CV
                </a>
              )}
            </div>
          )}
        </motion.div>

        {/* Profile Image */}
        {profileImage && !imageError && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="order-1 lg:order-2 flex justify-center"
          >
            <div className="w-60 sm:w-72 lg:w-80 aspect-[4/5] rounded-3xl bg-linear-to-br from-blue-500 to-purple-500 p-1.5 shadow-2xl">
              <img
                src={profileImage}
                alt={title || "Profile"}
                onError={() => setImageError(true)}
                className="block w-full h-full rounded-[1.25rem] object-cover object-top"
              />
            </div>
          </motion.div>
        )}

      </div>
    </section>
  );
};

export default Hero;