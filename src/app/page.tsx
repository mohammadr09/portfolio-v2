import Navbar from "@/lib/components/Navbar";

import {
  KeyboardDoubleArrowDownOutlined as DownArrow,
  AccountCircleOutlined as User,
} from '@mui/icons-material';

import {
  SiNextdotjs,
  SiPython,
  SiTailwindcss,
  SiFirebase,
  SiStripe,
  SiReact,
  SiCplusplus,
  SiTypescript
} from "react-icons/si";
import Image from "next/image";

export default function Home() {
  return (
    <div className="bg-[#FAF9F6]">
      <div className="section-bg">
        <Navbar />
        <div className="flex flex-col text-center items-center justify-center min-h-[80vh] p-4">
          <h2 className="text-2xl sm:text-3xl fira text-sky-400 font-semibold">Hello--</h2>
          <h1 className="text-4xl sm:text-6xl ubuntu">
            I&apos;m <strong><u>Mohammad</u></strong>.
          </h1>
          <p className="fira mt-3 text-base sm:text-lg">Junior Year High School Student @ Stuyvesant</p>
          <p className="fira mt-1.5 text-base sm:text-lg font-bold text-red-400">
            Full-Stack Web Developer (Freelance) | NextJS | Python | Java
          </p>
          <p className="fira mt-1.5 font-light text-gray-400 text-sm sm:text-base">📍 Based in NYC</p>

          <a
            href="#about"
            className="mt-8 sm:mt-10 font-semibold text-lg sm:text-xl fira border-4 rounded-xl p-3 sm:p-4 animated-border"
          >
            <span>About Me</span> <span><DownArrow /></span>
          </a>
        </div>
      </div>

      <div className="pb-20 sm:pb-32" id="about">
        <h2 className="text-sky-400 text-xl sm:text-2xl text-center fira font-semibold pt-20 sm:pt-32">ABOUT ME</h2>
        <h1 className="text-2xl sm:text-4xl text-center ubuntu font-semibold">Allow me to introduce myself.</h1>
        <p className="ubuntu mt-4 text-base sm:text-lg text-center max-w-2xl mx-auto leading-7 sm:leading-8 text-gray-600 px-4">
          I&apos;m a zealous web developer focused on developing user friendly and responsive sites. 
          I have a strong passion for coding front and backend applications, and I am always eager 
          to learn new technologies and frameworks. I strive to build websites that are not only 
          functional but also visually appealing and easy to navigate.
        </p>

        <hr className="animated-gradient-hr mx-6 sm:mx-auto" />

        {/* Tech Icons */}
        <div className="flex flex-wrap justify-center gap-8 sm:gap-8 mt-8 text-4xl sm:text-5xl cursor-default select-none">
          <SiReact className="text-blue-600 hover:scale-110 transition-transform" />
          <SiNextdotjs className="text-gray-900 light:text-white hover:scale-110 transition-transform" />
          <SiTailwindcss className="text-sky-400 hover:scale-110 transition-transform" />
          <SiFirebase className="text-yellow-500 hover:scale-110 transition-transform" />
          <SiStripe className="text-purple-500 hover:scale-110 transition-transform" />
          <SiPython className="text-blue-500 hover:scale-110 transition-transform" />
          <SiTypescript className="text-blue-600 hover:scale-110 transition-transform" />
          <SiCplusplus className="text-blue-700 hover:scale-110 transition-transform" />
        </div>

        {/* Profile & Skills */}
        <div className="mt-12 sm:mt-16 max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-10 px-4">
          {/* Profile Card */}
          <div className="bg-white shadow-lg rounded-xl p-6 sm:p-8 flex flex-col items-center space-y-2">
            <User className="text-gray-700 mb-4 text-5xl sm:text-6xl" />

            <h3 className="text-xl sm:text-2xl ubuntu font-semibold">Mohammad Rahman</h3>
            <p className="fira text-gray-700 mt-1 text-sm sm:text-base">High School Student & Web Developer</p>
            <p className="fira text-gray-500 text-xs sm:text-sm">📍 NYC</p>

            <div className="space-y-2 text-black fira mt-2 text-sm sm:text-base">
              <p><strong>Email:</strong> <a href="mailto:mohammadnyc96@gmail.com" className="underline hover:text-sky-400">mohammadnyc96@gmail.com</a></p>
              <p><strong>High School:</strong> Stuyvesant High School</p>
              <p><strong>Current Grade:</strong> 11</p>

              <hr className="ml-auto mr-auto max-w-20 m-4 sm:m-6" />

              <p><strong>Occupation:</strong> Student, Freelance Web Developer</p>
              <p>
                <strong>Portfolio:</strong>
                <a
                  href="https://mohammadr09-portfolio.vercel.app"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline hover:text-sky-400 ml-1"
                >
                  mohammadr09-portfolio.vercel.app
                </a>
              </p>
            </div>
          </div>

          {/* Skills Card */}
          <div className="bg-white shadow-lg rounded-xl p-6 sm:p-8 flex flex-col gap-6">
            <h3 className="text-xl sm:text-2xl ubuntu font-semibold text-center">Skill Strengths</h3>
            {[
              { name: "Next.js", level: 90 },
              { name: "React", level: 85 },
              { name: "Python", level: 90 },
              { name: "Java", level: 80 },
              { name: "Tailwind CSS", level: 88 },
            ].map((skill) => (
              <div key={skill.name}>
                <div className="flex justify-between mb-1 text-sm sm:text-base">
                  <span className="fira font-medium">{skill.name}</span>
                  <span className="fira font-medium">{skill.level}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2 sm:h-3">
                  <div
                    className="bg-sky-400 h-2 sm:h-3 rounded-full transition-all duration-500"
                    style={{ width: `${skill.level}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Other Tech */}
        <div className="bg-white shadow-lg rounded-xl p-6 sm:p-8 ml-auto mr-auto mt-8 sm:mt-10 max-w-5xl">
          <h3 className="text-xl sm:text-2xl ubuntu font-semibold text-center mb-4 sm:mb-6">Other Stuff I am Familiar With</h3>
          <div className="flex flex-wrap justify-center gap-4 sm:gap-6">
            {[
              { name: "Firebase", desc: "Authentication & Database", icon: <SiFirebase className="text-yellow-500 text-2xl sm:text-3xl" />, level: "Advanced" },
              { name: "Stripe", desc: "Payment Integration", icon: <SiStripe className="text-purple-500 text-2xl sm:text-3xl" />, level: "Proficient" },
              {
                name: "Shippo",
                desc: "Shipping Rate API",
                icon: <Image src="/shippo.png" alt="Shippo" width={40} height={40} className="sm:w-12 sm:h-12" />,
                level: "Intermediate"
              },
            ].map((tech) => (
              <div
                key={tech.name}
                className="flex flex-col items-center bg-gray-50 light:bg-gray-800 shadow-md rounded-2xl p-3 sm:p-4 w-38 sm:w-40 hover:scale-105 transition-transform cursor-default"
              >
                {tech.icon}
                <h4 className="mt-2 ubuntu font-semibold text-center text-sm sm:text-base">{tech.name}</h4>
                <p className="fira text-xs sm:text-sm text-gray-500 text-center mb-2">{tech.desc}</p>
                <span className="mt-auto px-2 sm:px-3 py-1 bg-sky-400 text-white rounded-full text-[10px] sm:text-xs">{tech.level}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
