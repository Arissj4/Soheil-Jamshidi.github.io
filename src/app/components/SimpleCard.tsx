export default function SimpleCard({
  header,
  text,
}: {
  header: string;
  text: string;
}) {
  return (
    <>
      <div className="bg-[#14181d] border border-[#232a31] p-7">
        <div className="font-heading text-[#7cf5c8] text-14 font-bold">
          {header}
        </div>

        <div className="text-[#a1aab3] text-3.5 mt-1.5">{text}</div>
      </div>
    </>
  );
}
