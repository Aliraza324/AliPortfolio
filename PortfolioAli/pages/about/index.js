import { useState } from "react";
// icons
import {
  FaHtml5,
  FaCss3,
  FaJs,
  FaReact,
  FaGitAlt,
} from "react-icons/fa";

import {
  SiNextdotjs,
  SiRedux,
  SiTailwindcss,
  SiBootstrap,
  SiFirebase,
  SiVercel,
} from "react-icons/si";


//  data
const aboutData = [
  {
    title: 'skills',
    info: [
      {
        title: 'Languages & Frameworks',
        icons: [
          <FaHtml5 />,
          <FaCss3 />,
          <FaJs />,
          <FaReact />,
          <SiNextdotjs />,
          <SiRedux />,
          <SiTailwindcss />,
          <SiBootstrap />,
        ],
      },
      {
        title: 'Tools & Platforms',
        icons: [<FaGitAlt />, <SiFirebase />, <SiVercel />],
      },
      {
        title: 'Responsive Design, Performance, SEO, UI/UX, REST APIs',
      },
    ],
  },
  {
    title: 'experience',
    info: [
      {
        title: 'Frontend Developer - Codesinc',
        stage: 'Aug 2025 - Present',
      },
      {
        title: 'Freelance Frontend Developer - Fiverr',
        stage: 'Jan 2024 - Present',
      },
      {
        title: 'Intern Frontend Developer - VirtueNetz Limited',
        stage: 'Oct 2023 - Dec 2023',
      },
    ],
  },
  {
    title: 'education',
    info: [
      {
        title: 'B.S. Computer Science (Software Engineering) - The Islamia University of Bahawalpur',
        stage: '2022 - 2026',
      },
    ],
  },
  {
    title: 'certifications',
    info: [
      {
        title: 'Certificate of Internship - VirtueNetz Limited',
      },
      {
        title: 'Effective Leadership Certification',
      },
    ],
  },
];
// components
import Circles from '../../components/Circles'
//framer-motion
import { motion } from "framer-motion";
import { fadeIn } from '../../variants'
// countup
import Countup from 'react-countup'
const About = () => {
  const [index, setIndex] = useState(0)
  return (
    <div className="h-full bg-primary/30 py-32 text-center xl:text-left">
      <Circles />
      {/* avatar-img  */}
      <motion.div className="hidden xl:flex absolute bottom-0 -left-[370px]"
        variants={fadeIn('right', 0.2)}
        initial='hidden'
        animate='show'
        exit='hidden'
      >
        {/* <Avatar /> */}

      </motion.div>
      <div className="container mx-auto h-full flex flex-col items-center justify-center xl:flex-row gap-x-6">
        <div className="flex-1 flex-col justify-center">
          <motion.h2 
          variants={fadeIn('right', 0.2)}
        initial='hidden'
        animate='show'
        exit='hidden'
          className="h2">Captivating <span className="text-accent">stories</span> birth magnificent design.</motion.h2>
          <motion.p 
          variants={fadeIn('right', 0.4)}
        initial='hidden'
        animate='show'
        exit='hidden'
          className="max-w-[500px] mx-auto xl:mx-0 mb-6 xl:mb-12 px-2 xl:px-0">Frontend Developer with 1+ years of hands-on experience building responsive, high-performance web applications with React.js, Next.js and Tailwind CSS. I deliver client projects that improve site performance, SEO and user experience, and I'm open to remote frontend roles and freelance work.</motion.p>
          {/* counter */}
          <motion.div
          variants={fadeIn('right', 0.6)}
        initial='hidden'
        animate='show'
        exit='hidden'
           className="hidden md:flex md:max-w-xl xl:max-w-none mx-auto xl:mx-0 mb-8">
            <div className="flex flex-1 xl:gap-x-6">
              {/* experience */}
              <div className="relative flex-1 after:w-[1px] after:h-full after:bg-white/10 after:absolute after:top-0 after:right-0">
                <div className="text-2xl xl:text-4xl font-extrabold text-accent mb-2">
                  <Countup start={0} end={1} duration={5} /> +
                </div>
                <div className="text-xs uppercase tracking-[1px] leading-[1.4] max-w-[100px]">Years of experience</div>
              </div>
              {/* clients */}
              <div className="relative flex-1 after:w-[1px] after:h-full after:bg-white/10 after:absolute after:top-0 after:right-0">
                <div className="text-2xl xl:text-4xl font-extrabold text-accent mb-2">
                  <Countup start={0} end={5} duration={5} /> +
                </div>
                <div className="text-xs uppercase tracking-[1px] leading-[1.4] max-w-[100px]">Websites delivered</div>
              </div>
              {/* project */}
              <div className="relative flex-1 after:w-[1px] after:h-full after:bg-white/10 after:absolute after:top-0 after:right-0">
                <div className="text-2xl xl:text-4xl font-extrabold text-accent mb-2">
                  <Countup start={0} end={32} duration={5} />%
                </div>
                <div className="text-xs uppercase tracking-[1px] leading-[1.4] max-w-[100px]">Faster load times</div>
              </div>
            </div>
          </motion.div>
        </div>
        <motion.div
        variants={fadeIn('left', 0.4)}
        initial='hidden'
        animate='show'
        exit='hidden'
         className="flex flex-col w-full xl:max-w-[48%] h-[480px] xl:h-[200px]">
          {/* <div className="flex gap-x-4 xl:gap-x-8 mx-auto xl:mx-0 mb-4 ">
              {aboutData.map((item,itemIndex)=>{
                return(
                  <div key={itemIndex} className={`${index === itemIndex && 'text-accent after:w-[100%] after:bg-accent after:transition-all after:duration-300'}   cursor-pointer capitalize xl:text-lg relative after:w-8 after:h-[2px] after:bg-white after:absolute after:-bottom-1 after:left-0 `}
                  onClick={()=>setIndex(itemIndex)}
                  >
                  {item.title}
                  </div>
                )
              })}
            </div> */}
          <div className="flex gap-x-4 xl:gap-x-8 mx-auto xl:mx-0 mb-4">
            {aboutData.map((item, itemIndex) => {
              return (
                <div
                  key={itemIndex}
                  className={`flex-grow flex-shrink cursor-pointer capitalize xl:text-lg relative after:w-8 after:h-[2px] after:bg-white after:absolute after:-bottom-1 after:left-0 ${index === itemIndex
                    ? "text-accent after:w-full after:bg-accent after:transition-all after:duration-300"
                    : ""
                    }`}
                  onClick={() => setIndex(itemIndex)}
                >
                  <span>{item.title}</span>
                </div>
              );
            })}
          </div>
          <div className="py-2 xl:py-6 flex flex-col gap-y-2 xl:gap-y-4 items-center xl:items-start">
            {aboutData[index].info.map((item, itemIndex) => {
              return (
                <div key={itemIndex} className="flex-1 flex flex-col md:flex-row max-w-max gap-x-2 items-center text-white/60">
                  <div>{item.title}</div>
                  {item.stage && <div className="hidden md:flex">-</div>}
                  {item.stage && <div>{item.stage}</div>}
                  <div className=" flex gap-x-4">
                    {item.icons?.map((icon, itemIndex) => {
                      return (
                        <div className="text-2xl text-white" key={itemIndex}>{icon}</div>
                      )
                    })}
                  </div>
                </div>
              )
            })}
          </div>
        </motion.div>
      </div>
    </div>
  )
};

export default About;
