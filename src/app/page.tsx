import CostumeButton from "./components/CostumeButton";
import Header from "./components/Header";
import PorojectCard from "./components/ProjectCard";
import SimpleCard from "./components/SimpleCard";
import { ButtonType } from "./types/Button";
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
  };

  const proj1 = {
  image: "wpg",
  title: "Workout Plan Generator",
  description: "Generates a weekly workout plan from your goal, level and equipment using an LLM, with PDF export.",
  stacks: ["Next.js", "TypeScript", "Groq"],
  links: [
    {
      name: "Live",
      link: "https://wpgai.vercel.app/"
    }
  ]
}

  const projectButton: ButtonType = {
    text: "View projects",
    text_color: "#0b0d10",
    bg_color: "#7cf5c8",
  };

  const donwloadCVButton: ButtonType = {
    text: "View projects",
    text_color: "#e9ecef",
    border: "1px solid #3a444d",
  };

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
            <CostumeButton button={projectButton} />
            <CostumeButton button={donwloadCVButton} />
          </div>
        </section>

        <section className="grid grid-cols-[repeat(auto-fit,minmax(220px,1fr))] gap-5">
          <SimpleCard header="90+" text="UI components built" />
          <SimpleCard header="180+" text="APIs integrated" />
          {/* <SimpleCard header="5+" text="UI components built" />  */}
        </section>

        <section className="flex flex-col gap-8">
          <h2 className="font-heading font-bold text-[40px] m-0">
            Projects
          </h2>

          <div className="grid grid-cols-3 gap-5">
            <PorojectCard project={proj1}/>
          </div>
        </section>

        <section className="flex flex-col gap-8">
          <h2 className="m-0 font-heading font-bold text-[40px]">
            Experience
          </h2>
          <div className="flex flex-col gap-10 border-l-2 pl-8 boder-[#7cf5c8]">
            
          </div>
        </section>
      </main>
    </div>
  );
}
