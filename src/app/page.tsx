import { DownloadCVButton } from "./components/DownloadCVButton";
import ExperienceComponent from "./components/ExperienceComponent";
import Header from "./components/Header";
import ProjectCard from "./components/ProjectCard";
import { ProjectButton } from "./components/ProjectsButton";
import SimpleCard from "./components/SimpleCard";
import StackComponent from "./components/StackComponent";
import { StaggerReveal } from "./components/StaggerReveal";
import { Timeline } from "./components/Timeline";
import { Experience } from "./types/Experience";
import { Project } from "./types/Project";
import { Stack } from "./types/Stack";
import { User } from "./types/User";

export default function Home() {
  const user: User = {
    name: "Soheil Jamshidi",
    title: "Full-Stack Developer",
    city: "Torino",
    email: "soheil.jamshidi.4@gmail.com",
    introduction: "I build fast, accessible interfaces with React and Next.js.",
    desirre:
      "Open to Front-End and Junior Full-Stack roles. I turn ideas into working products, from the interface to the API behind it.v",
    role: "Looking for a Front-End or Junior Full-Stack developer in Italy?",
    links: [
      { link: "https://github.com/Arissj4", name: "GitHub" },
      {
        link: "https://www.linkedin.com/in/soheil--jamshidi/",
        name: "LinkedIn",
      },
    ],
  };

  const projects: Project[] = [
    {
      image: "wpg",
      title: "Workout Plan Generator",
      description:
        "Generates a weekly workout plan from your goal, level and equipment using an LLM, with PDF export.",
      stacks: ["Next.js", "TypeScript", "Groq"],
      links: [
        {
          name: "Live",
          link: "https://wpgai.vercel.app/",
        },
      ],
    },
    {
      image: "Menu&U",
      title: "Menu&U",
      description:
        "A restaurant management CRM with a Vue.js frontend and CSS, SCSS/SASS, Element Plus for styling. Managed landing page with WordPress.",
      stacks: [
        "Vue.js",
        "JavaScript",
        "CSS",
        "SCSS/SASS",
        "Element Plus",
        "WordPress",
      ],
      links: [
        {
          name: "Live",
          link: "https://menuandu.com/",
        },
      ],
    },
    {
      image: "rick&morty",
      title: "Rick and Morty Explorer",
      description:
        "Responsive API-based explorer for browsing Rick and Morty characters, episodes, and locations with search, filters, and pagination.",
      stacks: [
        "Next.js",
        "TypeScript",
        "SCSS/SASS",
        "TailwindCSS",
        "Jest",
        "React Testing Library",
        "GitHub Actions",
      ],
      links: [
        {
          name: "GitHub",
          link: "https://github.com/Arissj4/prontopro-rick-and-morty-case-study",
        },
      ],
    },
    {
      image: "Wholist",
      title: "Wholist",
      description:
        "A user-directory app with search functionality, built with a strong focus on testing, async data handling, and CI workflow.",
      stacks: [
        "Next.js",
        "TypeScript",
        "TailwindCSS",
        "Jest",
        "React Testing Library",
        "GitHub Actions",
        "Vercel",
      ],
      links: [
        {
          name: "Live",
          link: "https://wholist.vercel.app/",
        },
      ],
    },
  ];

  const expriences: Experience[] = [
    {
      role: "Front-End Developer",
      company: "BlueBeeTech s.r.l.",
      startDate: "Sep 2024",
      endDate: "Mar 2026",
      bulletPoints: [
        "Built and maintained a web application with 90+ UI components in Vue3, JavaScript, CSS3/SCSS, and Element Plus while partnering with UI/UX designers and backend developers.",
        "Integrated 180+ RESTful APIs and 5+ WebSocket features to support real-time communication in a Docker-based workflow.",
        "Led frontend feature delivery on a 7-person Agile team over 1.5 years, contributing to sprint planning, code reviews, and ongoing UI/UX improvements.",
      ],
    },
    {
      role: "Full-Stack Developer ",
      company: "Politecnico di Torino",
      startDate: "Oct 2023",
      endDate: "Feb 2024",
      bulletPoints: [
        "Worked with 3 cross-functional team members to build a language-learning web application, with attention to user flow and the learning experience.",
        "Analyzed 10+ interviews to inform user-centric features for the language-learning web application, improving usability and student engagement.",
        "Introduced full-stack functionalities using React, Node.js, and SQLite in a collaborative product workflow.",
      ],
    },
    {
      role: "Front-End Developer",
      company: "Politecnico di Torino",
      startDate: "Oct 2023",
      endDate: "Feb 2024",
      bulletPoints: [
        "BDesigned and launched a Thesis Management web application from the ground up using React and TypeScript, delivering 10+ key responsive pages.",
        "Partnered with backend engineers to establish frontend features with 10+ Kotlin endpoints, supporting a consistent Docker and Git workflow.",
        "Initiated the end-to-end frontend lifecycle across 8 Agile sprints, managing tasks in YouTrack from initial planning through to final review.",
      ],
    },
  ];

  const stacks: Stack[] = [
    {
      stackName: "Frontend",
      stacks: [
        "JavaScript",
        "TypeScript",
        "React.js",
        "Vue.js",
        "Next.js",
        "SCSS/SASS",
        "TailwindCSS",
      ],
    },
    {
      stackName: "Backend & Databases",
      stacks: [
        "Node.js",
        "Express.js",
        "REST APIs",
        "WebSockets",
        "Python",
        "PostgreSQL",
        "SQLite",
        "Firebase",
        "Neon",
      ],
    },
    {
      stackName: "Authentication & Security",
      stacks: [
        "OAuth2",
        "JWT",
        "Session-Based Authentication",
        "Role-Based Authorization",
      ],
    },
    {
      stackName: "DevOps & Deployment",
      stacks: ["Docker", "Nginx", "Vercel", "CI/CD", "Git", "GitHub"],
    },
    {
      stackName: "AI-Assisted Development",
      stacks: ["GitHub Copilot", "Claude Code", "OpenAI Codex"],
    },
    {
      stackName: "Testing & Tools",
      stacks: [
        "Jest",
        "Cypress",
        "ESLint",
        "Prettier",
        "Jira",
        "Figma",
        "Agile/Scrum",
        "MVC",
      ],
    },
  ];

  return (
    <div className="flex flex-col flex-1 items-center px-10 pb-12 bg-zinc-50 font-sans dark:bg-black">
      <main className="max-w-280 w-full flex flex-col mx-auto gap-24">
        <Header user={user} />

        <section className="flex flex-col gap-7">
          <div
            id="user-title-city"
            className="text-[13px] text-[#7cf5c8] tracking-[2px] uppercase"
          >
            {user.title} · {user.city}
          </div>

          <h1 className="m-0 font-heading text-[72px]/[1.02] font-bold">
            {user.introduction}
          </h1>

          <p className="max-w-160 m-0 text-[19px]/[1.6] text-[#a1aab3]">
            {user.desirre}
          </p>

          <div className="flex flex-wrap gap-4">
            <ProjectButton />
            <DownloadCVButton />
          </div>
        </section>

        <section className="grid grid-cols-[repeat(auto-fit,minmax(220px,1fr))] gap-5">
          <SimpleCard header={90} suffix="+" text="UI components built" />
          <SimpleCard header={180} suffix="+" text="APIs integrated" />
          <SimpleCard
            header={5}
            suffix="+"
            text="WebSocket-based real-time features"
          />
        </section>

        <section id="projects" className="flex flex-col gap-8">
          <h2 className="font-heading font-bold text-[40px] m-0">Projects</h2>

          <StaggerReveal classname="flex gap-5 overflow-scroll scrollbar-none flex-wrap">
            {projects.map((project) => (
              <ProjectCard project={project} key={project.title} />
            ))}
          </StaggerReveal>
          {/* <div className="flex gap-5 overflow-scroll scrollbar-none">
            {projects.map((project) => (
              <ProjectCard project={project} key={project.title} />
            ))}
          </div> */}
        </section>

        <section id="experience" className="flex flex-col gap-8">
          <h2 className="m-0 font-heading font-bold text-[40px]">Experience</h2>
          <Timeline>
            {expriences.map((experience) => (
              <ExperienceComponent
                experience={experience}
                key={experience.role}
              />
            ))}
          </Timeline>
          {/* <div className="flex flex-col gap-10 border-l-2 pl-8 border-[#7cf5c8]">
            {expriences.map((experience) => (
              <ExperienceComponent
                experience={experience}
                key={experience.role}
              />
            ))}
          </div> */}
        </section>

        <section id="stack" className="flex flex-col gap-8">
          <h2 className="font-heading font-bold text-[40px] m-0">Stack</h2>

          <div className="grid grid-cols-[repeat(auto-fit,minmax(500px,1fr))] gap-6">
            {stacks.map((stack) => (
              <StackComponent stack={stack} key={stack.stackName} />
            ))}
          </div>
        </section>

        <section
          id="contact"
          className="flex flex-col gap-5 border-t border-[#232a31] pt-14"
        >
          <h2 className="font-heading font-bold text-[56px] m-0">
            Let&apos;s talk.
          </h2>
          <p className="m-0 text-[#a1aab3] text-[18px]">{user.role}</p>
          <a
            className="text-[22px] text-[#7CF5C8] no-underline"
            href={`mailto:${user.email}`}
          >
            {user.email}
          </a>
          <div className="flex gap-6 text-[15px]">
            {user.links?.map((link) => (
              <a
                key={link.name}
                href={link.link}
                className="text-[#7CF5C8] no-underline"
                target="_blank"
              >
                {link.name}
              </a>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
