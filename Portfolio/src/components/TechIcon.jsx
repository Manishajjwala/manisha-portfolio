import {
  Code2,
  Cpu,
  Database,
  Layout,
  Server,
  Terminal,
  Layers,
  Workflow,
  Users
} from "lucide-react";

import {
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaPython,
  FaReact,
  FaNodeJs,
  FaGitAlt,
  FaGithub,
  FaBootstrap,
  FaWordpress,
  FaGitlab,
  FaFigma
} from "react-icons/fa6";

import {
  SiNextdotjs,
  SiTailwindcss,
  SiExpress,
  SiMongodb,
  SiPostgresql,
  SiVite,
  SiFramer
} from "react-icons/si";

export default function TechIcon({ name, className = "w-4 h-4" }) {
  switch (name.toLowerCase()) {
    // Languages
    case "javascript":
    case "javascript (es6+)":
      return <FaJs className={`${className} text-amber-400`} />;
    case "python":
      return <FaPython className={`${className} text-yellow-500`} />;
    case "sql":
      return <Database className={`${className} text-sky-400`} />;
    case "html5":
    case "html":
      return <FaHtml5 className={`${className} text-orange-500`} />;
    case "css3":
    case "css":
      return <FaCss3Alt className={`${className} text-blue-400`} />;

    // Frontend
    case "react.js":
    case "react":
      return <FaReact className={`${className} text-sky-400`} />;
    case "next.js":
    case "nextjs":
      return <SiNextdotjs className={`${className} text-[var(--text-primary)]`} />;
    case "tailwind css":
    case "tailwind":
      return <SiTailwindcss className={`${className} text-teal-400`} />;
    case "bootstrap":
      return <FaBootstrap className={`${className} text-purple-500`} />;
    case "responsive design":
    case "responsive web design":
    case "responsive ui development":
      return <Layout className={`${className} text-purple-400`} />;
    case "vite":
      return <SiVite className={`${className} text-yellow-400`} />;
    case "framer motion":
      return <SiFramer className={`${className} text-pink-400`} />;

    // Backend & Databases
    case "node.js":
    case "nodejs":
      return <FaNodeJs className={`${className} text-emerald-500`} />;
    case "express.js":
    case "express":
      return <SiExpress className={`${className} text-slate-300`} />;
    case "restful apis":
    case "rest api development":
    case "rest api integration":
      return <Server className={`${className} text-indigo-400`} />;
    case "system architecture":
      return <Workflow className={`${className} text-rose-400`} />;
    case "mongodb":
      return <SiMongodb className={`${className} text-emerald-400`} />;
    case "postgresql":
      return <SiPostgresql className={`${className} text-sky-500`} />;
    case "relational databases (sql)":
    case "dbms concepts":
      return <Database className={`${className} text-amber-400`} />;

    // CMS & Tools
    case "wordpress":
      return <FaWordpress className={`${className} text-sky-500`} />;
    case "git":
      return <FaGitAlt className={`${className} text-orange-600`} />;
    case "github":
      return <FaGithub className={`${className} text-slate-200`} />;
    case "gitlab":
      return <FaGitlab className={`${className} text-orange-500`} />;
    case "vs code":
      return <Terminal className={`${className} text-blue-400`} />;
    case "figma":
      return <FaFigma className={`${className} text-pink-400`} />;

    // Fundamentals
    case "oop":
      return <Code2 className={`${className} text-cyan-400`} />;
    case "data structures":
      return <Layers className={`${className} text-red-400`} />;
    case "team collaboration":
      return <Users className={`${className} text-blue-400`} />;

    default:
      return <Cpu className={`${className} text-[var(--accent-primary)]`} />;
  }
}
