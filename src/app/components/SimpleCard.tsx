export default function SimpleCard({
  header,
  text,
}: {
  header: string;
  text: string;
}) {
  return (
    <>
      <div>
        <div>{header}</div>

        <div>{text}</div>
      </div>
    </>
  );
}
