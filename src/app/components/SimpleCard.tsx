import { CountUp } from "./CountUp";

export default function SimpleCard({
  header,
  suffix = "",
  text,
}: {
  header: number;
  suffix?: string;
  text: string;
}) {
  return (
    <>
      <div className="bg-[#14181d] border border-[#232a31] p-7">
        <div className="font-heading text-[#7cf5c8] text-[56px] font-bold">
          <CountUp value={header} suffix={suffix} />
        </div>

        <div className="text-[#a1aab3] text-[15px] mt-1.5">{text}</div>
      </div>
    </>
  );
}
