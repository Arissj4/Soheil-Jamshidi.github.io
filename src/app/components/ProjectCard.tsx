import Image from "next/image";
import { Project } from "../types/Project";

export default function PorojectCard({ project }: { project: Project }) {
  return (
    <>
      <article className="w-87.5 h-100 border border-[#232a31]">
        <div className="flex items-center justify-center h-45 bg-[#1b2128] text-[#a1aab3] text-[13px] tracking-[2px]">
          {project.image ? (
            <Image
              alt="SCREENSHOT"
              src={`/${project.image}.png`}
              width={350}
              height={180}
              loading="eager"
              className="h-full"
            />
          ) : (
            "[SCREENSHOT]"
          )}
        </div>

        <div className="flex flex-col gap-3 p-6">
          <h3 className="font-heading text-[24px] m-0">{project.title}</h3>
          <p>{project.description}</p>
          <p>
            {project.stacks?.map((stack) => (
              <span key={stack}>
                {stack} {project.stacks.lastIndexOf(stack) ? "" : " · "}
              </span>
            ))}
          </p>
          <div>
            {project.links?.map((link) => (
              <a key={link.name} href={link.link}>
                {link.name}
              </a>
            ))}
          </div>
        </div>
      </article>
    </>
  );
}
