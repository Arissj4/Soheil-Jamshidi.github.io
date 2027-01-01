"use client";
import Image from "next/image";
import { Project } from "../types/Project";
import { useRef } from "react";

export default function ProjectCard({ project }: { project: Project }) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  return (
    <>
      <dialog
        ref={dialogRef}
        onClick={(e) => {
          if (e.target === e.currentTarget) dialogRef.current?.close();
        }}
        className="m-auto w-full max-w-lg rounded-md border border-[#232a31] bg-[#0b0f13] p-0 text-white backdrop:bg-black/70"
      >
        <div className="flex flex-col gap-4 p-6">
          <div className="flex items-start justify-between gap-4">
            <h3 className="font-heading text-[24px] m-0">{project.title}</h3>
            <button
              onClick={() => dialogRef.current?.close()}
              aria-label="Close"
            >
              ✕
            </button>
          </div>

          <p className="text-justify">{project.description}</p>

          <ul className="flex flex-wrap gap-2">
            {project.stacks?.map((stack) => (
              <li
                key={stack}
                className="border border-[#232a31] px-2 py-0.5 text-[12px] text-[#a1aab3]"
              >
                {stack}
              </li>
            ))}
          </ul>

          <div className="flex gap-4">
            {project.links?.map((link) => (
              <a
                key={link.name}
                href={link.link}
                className="text-[#7CF5C8] no-underline"
                target="_blank"
                rel="noreferrer"
              >
                {link.name} →
              </a>
            ))}
          </div>
        </div>
      </dialog>

      <article className="relative flex flex-1 flex-col w-87.5 min-w-87.5 max-w-87.5 border rounded-md border-[#232a31] hover:border-[#7cf5c981] group">
        <div className="flex items-center justify-center h-45 bg-[#1b2128] text-[#a1aab3] text-[13px] tracking-[2px]">
          {project.image ? (
            <Image
              alt="SCREENSHOT"
              src={`/${project.image}.png`}
              width={350}
              height={180}
              loading="eager"
              className="h-full hover:cursor-pointer"
              onClick={() => dialogRef.current?.showModal()}
            />
          ) : (
            "[SCREENSHOT]"
          )}
        </div>

        <div className="flex flex-col gap-3 p-6">
          <h3 className="font-heading text-[24px] m-0">{project.title}</h3>

          <p className="hidden line-clacmp-2">
            {project.stacks?.map((stack) => (
              <span key={stack}>
                {stack} {project.stacks.lastIndexOf(stack) ? "" : " · "}
              </span>
            ))}
          </p>
          <div>
            {project.links?.map((link) => (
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
        </div>
      </article>
    </>
  );
}
