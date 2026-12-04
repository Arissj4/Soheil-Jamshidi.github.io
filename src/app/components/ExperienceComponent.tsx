import { Experience } from "../types/Experience";

export default function ExperienceComponent({
  experience,
}: {
  experience: Experience;
}) {
  return (
    <>
      <div>
        <div className="text-[13px] text-[#a1aab3] tracking-[1px]">
          {experience.startDate} - {experience.endDate}
        </div>
        <h3 className="font-heading text-[24px] my-1.5">
          {experience.role} · {experience.company}
        </h3>
        <div className="max-w-180 m-0 text-[#a1aab3] leading-[1.6]">
          {experience.bulletPoints.map((point, index) => (
            <div className="flex gap-2" key={index}>
              <p>·</p>
              <p className="text-justify">{point}</p>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
