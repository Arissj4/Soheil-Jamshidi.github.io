import { Stack } from "../types/Stack";

export default function StackComponent({ stack }: { stack: Stack }) {
  return (
    <>
      <div className="max-w-[50%] border-t border-[#3a444d] pt-4">
        <div className="text-[13px] tracking-[2px] text-[#7cf5c8] uppercase mb-3">
          {stack.stackName}
        </div>
        <div className="w-full">
          <p className="wrap-break-word">{stack.stacks.join(" · ")}</p>
        </div>
      </div>
    </>
  );
}
