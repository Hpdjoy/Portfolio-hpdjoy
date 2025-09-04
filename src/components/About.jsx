import React from 'react';
import { motion } from 'framer-motion';
import {
  FaJs,
  FaReact,
  FaNodeJs,
  FaJava,
  FaStar,
  FaTrophy,
  FaBriefcase,
  FaCode,
  FaAward,
  FaGithub,
  FaDocker,
  FaAws,
  FaGraduationCap,
  FaMedal
} from 'react-icons/fa';
import { SiMongodb, SiTailwindcss, SiTypescript } from 'react-icons/si';
import {
  RiGitBranchLine,
  RiReactjsLine,
  RiNodejsLine
} from 'react-icons/ri';

const About = () => {
  const skills = [
    {
      name: 'JavaScript',
      level: 98,
      color: 'from-yellow-400 to-yellow-600',
      icon: <FaJs className='w-4 h-4 text-yellow-500' />,
    },
    {
      name: 'React',
      level: 95,
      color: 'from-blue-400 to-blue-600',
      icon: <FaReact className='w-4 h-4 text-blue-400' />,
    },
    {
      name: 'TypeScript',
      level: 92,
      color: 'from-blue-600 to-blue-800',
      icon: <SiTypescript className='w-4 h-4 text-blue-500' />,
    },
    {
      name: 'Node.js',
      level: 90,
      color: 'from-green-400 to-green-600',
      icon: <FaNodeJs className='w-4 h-4 text-green-500' />,
    },
    {
      name: 'Tailwind CSS',
      level: 95,
      color: 'from-teal-400 to-teal-600',
      icon: <SiTailwindcss className='w-4 h-4 text-cyan-400' />,
    },
    {
      name: 'MongoDB',
      level: 88,
      color: 'from-green-500 to-green-700',
      icon: <SiMongodb className='w-4 h-4 text-green-500' />,
    },
    {
      name: 'Docker',
      level: 85,
      color: 'from-blue-400 to-blue-500',
      icon: <FaDocker className='w-4 h-4 text-blue-400' />,
    },
    {
      name: 'AWS',
      level: 80,
      color: 'from-orange-400 to-orange-600',
      icon: <FaAws className='w-4 h-4 text-orange-500' />,
    },
    {
      name: 'Java',
      level: 75,
      color: 'from-red-500 to-red-700',
      icon: <FaJava className='w-4 h-4 text-red-600' />,
    },
  ];

  const achievements = [
    {
      icon: <FaTrophy className='w-8 h-8 text-yellow-500' />,
      number: '75+',
      label: 'Projects Completed',
      color: 'from-purple-500 to-purple-700',
    },
    {
      icon: <FaGithub className='w-8 h-8 text-gray-800 dark:text-gray-200' />,
      number: '200+',
      label: 'GitHub Stars',
      color: 'from-yellow-500 to-orange-500',
    },
    {
      icon: <FaBriefcase className='w-8 h-8 text-blue-500' />,
      number: '5+',
      label: 'Years Experience',
      color: 'from-blue-500 to-indigo-600',
    },
    {
      icon: <FaAward className='w-8 h-8 text-green-500' />,
      number: '50+',
      label: 'Certifications',
      color: 'from-green-500 to-emerald-600',
    },
  ];

  const experiences = [
    {
      title: 'Summer Intern – IngeneousTech World',
      company: 'IngeneousTech World',
      period: 'June 2025 – July 2025',
      description:
        'Deployed containerized applications using Docker and configured Traefik reverse proxies. Automated infrastructure with Terraform and enforced GitOps using ArgoCD in Amazon EKS. Created and optimized CI/CD pipelines with GitHub Actions and AWS CodeDeploy, reducing deployment time by 30%. Monitored and maintained applications using Grafana and Prometheus, ensuring high availability.',
    },
    {
      title: 'Summer Intern – Syllogitek Systems Pvt. Ltd.',
      company: 'Syllogitek Systems Pvt. Ltd.',
      period: 'June 2024 – July 2024',
      description:
        'Developed a feature-rich React Native e-commerce mobile application with authentication, product catalog, shopping cart, and settings. Executed secure login/signup flows, navigation optimization, and responsive UI components. Delivered a production-ready mobile application, gaining end-to-end mobile development experience.',
    },
  ];

  const education = [
    {
      institution: 'Silicon University, Bhubaneswar',
      degree: 'B.Tech – Electronics and Communication Engineering',
      period: '2022 - 2026',
      details: 'CGPA: 8.08 (Current)',
    },
    {
      institution: 'Holy Mission Sr. Sec. School, Patna',
      degree: 'XII – CBSE',
      period: '2021',
      details: 'Percentage: 82%',
    },
    {
      institution: 'The Divine Public School, Rohtas',
      degree: 'X – CBSE',
      period: '2019',
      details: 'Percentage: 85.16%',
    },
  ];

  const projects = [
    {
      title: 'AgriOn Framer – Smart Agriculture Monitoring & Control App',
      description:
        'Designed a real-time IoT dashboard using React.js and Firebase to monitor farm conditions and control actuators. Integrated Gemini LLM for AI-driven crop health insights, improving agricultural decision-making and efficiency.',
      link: '#', // Replace with actual project link
    },
    {
      title: 'Perp-AI – AI Interview Platform',
      description:
        'Developed an AI-powered interview preparation platform. Integrated DI-D API and ElevenLabs API for real-time avatar animation and voice synthesis. Provided personalized AI feedback, reducing interview preparation time by 40%.',
      link: '#', // Replace with actual project link
    },
    {
      title: 'GCraft – E-commerce Platform',
      description:
        'Built a secure and scalable e-commerce platform with user authentication, product management, and shopping cart functionality. Applied Firebase Realtime Database for real-time updates, increasing product update efficiency by 25%.',
      link: '#', // Replace with actual project link
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.5,
        ease: [0.4, 0, 0.2, 1],
      },
    },
  };

  return (
    <section
      id='about'
      className='relative py-20 overflow-hidden bg-gradient-to-br from-gray-50 via-white to-blue-50/30 dark:from-gray-900 dark:via-gray-800 dark:to-blue-900/20'
    >
      {/* Animated Background */}
      <div className='absolute inset-0 overflow-hidden'>
        <motion.div
          className='absolute -top-40 -right-40 w-80 h-80 bg-gradient-to-br from-blue-200/20 to-purple-200/20 rounded-full blur-3xl'
          animate={{
            x: [0, 10, 0],
            y: [0, -10, 0],
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
        <motion.div
          className='absolute -bottom-40 -left-40 w-80 h-80 bg-gradient-to-tr from-purple-200/20 to-pink-200/20 rounded-full blur-3xl'
          animate={{
            x: [0, -10, 0],
            y: [0, 10, 0],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: 5,
          }}
        />
      </div>

      <div className='relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
        {/* Section Header */}
        <motion.div
          className='text-center mb-16'
          initial='hidden'
          animate='visible'
          variants={containerVariants}
        >
          <motion.div
            variants={itemVariants}
            className='inline-flex items-center px-4 py-2 rounded-full bg-gradient-to-r from-blue-100 to-purple-100 dark:from-blue-900/30 dark:to-purple-900/30 border border-blue-200/50 dark:border-blue-700/50 mb-6'
          >
            <span className='text-sm font-medium text-blue-700 dark:text-blue-300 flex items-center'>
              <FaBriefcase className='w-4 h-4 mr-2' />
              About Me
            </span>
          </motion.div>
          <motion.h2
            variants={itemVariants}
            className='text-4xl md:text-5xl font-bold bg-gradient-to-r from-gray-900 via-blue-800 to-purple-800 dark:from-white dark:via-blue-200 dark:to-purple-200 bg-clip-text text-transparent mb-6'
          >
            Passionate Developer & Problem Solver
          </motion.h2>
          <motion.p
            variants={itemVariants}
            className='text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto leading-relaxed'
          >
            Enthusiastic and results-driven Full-Stack Developer with expertise
            in Data Structures, Algorithms, and Object-Oriented Programming
            (OOP). Skilled in developing and deploying scalable, AI-driven
            applications.
          </motion.p>
        </motion.div>

        <motion.div
          className='grid grid-cols-1 lg:grid-cols-2 gap-16 items-start'
          initial='hidden'
          animate='visible'
          variants={containerVariants}
        >
          {/* Left Content */}
          <div className='space-y-8'>
            {/* Professional Journey */}
            <motion.div
              variants={itemVariants}
              whileHover={{ y: -5 }}
              className='bg-white/60 dark:bg-gray-800/60 backdrop-blur-sm rounded-3xl p-8 border border-gray-200/50 dark:border-gray-700/50 shadow-xl hover:shadow-2xl transition-all duration-300'
            >
              <h3 className='text-2xl font-bold text-gray-900 dark:text-white mb-6 flex items-center'>
                <span className='w-8 h-8 bg-gradient-to-r from-indigo-500 to-blue-500 rounded-lg flex items-center justify-center mr-3'>
                  <FaBriefcase className='w-5 h-5 text-white' />
                </span>
                Professional Journey
              </h3>
              <div className='space-y-6'>
                {experiences.map((item, index) => (
                  <div
                    key={index}
                    className='relative pl-8 pb-6 border-l-2 border-gray-200 dark:border-gray-700 last:border-l-0 last:pb-0'
                  >
                    <div className='absolute -left-[9px] w-4 h-4 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full'></div>
                    <h4 className='text-lg font-semibold text-gray-900 dark:text-white'>
                      {item.title}
                    </h4>
                    <p className='text-sm text-gray-600 dark:text-gray-400 mb-1'>
                      {item.company} • {item.period}
                    </p>
                    <p className='text-gray-600 dark:text-gray-300 text-sm'>
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Education Timeline */}
            <motion.div
              variants={itemVariants}
              whileHover={{ y: -5 }}
              className='bg-white/60 dark:bg-gray-800/60 backdrop-blur-sm rounded-3xl p-8 border border-gray-200/50 dark:border-gray-700/50 shadow-xl hover:shadow-2xl transition-all duration-300'
            >
              <h3 className='text-2xl font-bold text-gray-900 dark:text-white mb-6 flex items-center'>
                <span className='w-8 h-8 bg-gradient-to-r from-green-500 to-teal-500 rounded-lg flex items-center justify-center mr-3'>
                  <FaGraduationCap className='w-5 h-5 text-white' />
                </span>
                Education
              </h3>
              <div className='space-y-6'>
                {education.map((item, index) => (
                  <div
                    key={index}
                    className='relative pl-8 pb-6 border-l-2 border-gray-200 dark:border-gray-700 last:border-l-0 last:pb-0'
                  >
                    <div className='absolute -left-[9px] w-4 h-4 bg-gradient-to-r from-green-500 to-teal-500 rounded-full'></div>
                    <h4 className='text-lg font-semibold text-gray-900 dark:text-white'>
                      {item.institution}
                    </h4>
                    <p className='text-sm text-gray-600 dark:text-gray-400 mb-1'>
                      {item.degree} • {item.period}
                    </p>
                    <p className='text-gray-600 dark:text-gray-300 text-sm'>
                      {item.details}
                    </p>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Right Content - Skills */}
          <motion.div variants={itemVariants} className='space-y-8'>
            <motion.div
              whileHover={{ y: -5 }}
              className='bg-white/60 dark:bg-gray-800/60 backdrop-blur-sm rounded-3xl p-8 border border-gray-200/50 dark:border-gray-700/50 shadow-xl hover:shadow-2xl transition-all duration-300'
            >
              <h3 className='text-2xl font-bold text-gray-900 dark:text-white mb-8 flex items-center'>
                <span className='w-8 h-8 bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg flex items-center justify-center mr-3'>
                  <FaStar className='w-5 h-5 text-white' />
                </span>
                Skills & Expertise
              </h3>

              <div className='space-y-6'>
                {skills.map((skill, index) => (
                  <motion.div
                    key={skill.name}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.6 + index * 0.1 }}
                    className='group'
                  >
                    <div className='flex justify-between items-center mb-2'>
                      <span className='text-sm font-medium text-gray-700 dark:text-gray-300 flex items-center'>
                        <span className='w-6 h-6 bg-white dark:bg-gray-700 rounded-md flex items-center justify-center mr-2'>
                          {skill.icon}
                        </span>
                        {skill.name}
                      </span>
                      <span className='text-sm text-gray-500 dark:text-gray-400'>
                        {skill.level}%
                      </span>
                    </div>
                    <div className='w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2.5 overflow-hidden'>
                      <motion.div
                        className={`h-full bg-gradient-to-r ${skill.color} rounded-full`}
                        initial={{ width: 0 }}
                        animate={{ width: `${skill.level}%` }}
                        transition={{
                          duration: 1.5,
                          delay: 0.6 + index * 0.1,
                          ease: 'easeOut',
                        }}
                        whileHover={{ scaleY: 1.5 }}
                      />
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Tech Stack Icons */}
              <div className='mt-8 pt-8 border-t border-gray-200/50 dark:border-gray-700/50'>
                <h4 className='text-lg font-semibold text-gray-900 dark:text-white mb-4'>
                  Core Concepts
                </h4>
                <div className='flex flex-wrap gap-3'>
                  {[
                    {
                      name: 'Data Structures',
                      icon: <RiGitBranchLine className='w-5 h-5 text-purple-400' />,
                      color: 'from-purple-400 to-purple-600',
                    },
                    {
                      name: 'Algorithms',
                      icon: <RiNodejsLine className='w-5 h-5 text-green-500' />,
                      color: 'from-green-400 to-green-600',
                    },
                    {
                      name: 'OOP',
                      icon: <RiReactjsLine className='w-5 h-5 text-blue-400' />,
                      color: 'from-blue-400 to-blue-600',
                    },
                  ].map((tech, index) => (
                    <motion.div
                      key={tech.name}
                      whileHover={{ y: -5, scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className='group relative flex items-center space-x-2 px-4 py-2 bg-gray-100/80 dark:bg-gray-700/80 rounded-full hover:shadow-lg transition-all duration-300 cursor-pointer'
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 1 + index * 0.1 }}
                    >
                      {tech.icon}
                      <span className='text-sm font-medium text-gray-700 dark:text-gray-300'>
                        {tech.name}
                      </span>
                      <div
                        className={`absolute inset-0 bg-gradient-to-r ${tech.color} opacity-0 group-hover:opacity-20 rounded-full transition-opacity duration-300`}
                      ></div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>
            
            {/* Projects */}
            <motion.div
              variants={itemVariants}
              whileHover={{ y: -5 }}
              className='bg-white/60 dark:bg-gray-800/60 backdrop-blur-sm rounded-3xl p-8 border border-gray-200/50 dark:border-gray-700/50 shadow-xl hover:shadow-2xl transition-all duration-300'
            >
              <h3 className='text-2xl font-bold text-gray-900 dark:text-white mb-6 flex items-center'>
                <span className='w-8 h-8 bg-gradient-to-r from-orange-500 to-red-500 rounded-lg flex items-center justify-center mr-3'>
                  <FaMedal className='w-5 h-5 text-white' />
                </span>
                Projects
              </h3>
              <div className='space-y-6'>
                {projects.map((project, index) => (
                  <div
                    key={index}
                    className='relative pl-8 pb-6 border-l-2 border-gray-200 dark:border-gray-700 last:border-l-0 last:pb-0'
                  >
                    <div className='absolute -left-[9px] w-4 h-4 bg-gradient-to-r from-orange-500 to-red-500 rounded-full'></div>
                    <h4 className='text-lg font-semibold text-gray-900 dark:text-white'>
                      {project.title}
                    </h4>
                    <p className='text-gray-600 dark:text-gray-300 text-sm'>
                      {project.description}
                    </p>
                    {project.link && (
                      <a
                        href={project.link}
                        target='_blank'
                        rel='noopener noreferrer'
                        className='text-blue-500 hover:underline text-sm font-medium mt-2 block'
                      >
                        View Project
                      </a>
                    )}
                  </div>
                ))}
              </div>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
