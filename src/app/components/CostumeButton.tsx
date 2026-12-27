import { ButtonType } from "../types/Button";

export default function CostumeButton({
  button,
  action,
}: {
  button: ButtonType;
  action: () => void;
}) {
  return (
    <>
      <button
        className={`px-7 py-3.5 font-medium text-[15px] inline-block hover:cursor-pointer`}
        style={{
          background: button?.bg_color ?? "transparent",
          color: button?.text_color ?? "inherit",
          border: button?.border ?? "none",
        }}
        onClick={action}
      >
        {button.text}
      </button>
    </>
  );
}
