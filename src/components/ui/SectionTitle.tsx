interface Props {
  title: string;
}

export default function SectionTitle({ title }: Props) {
  return (
    <h2
      className="
      text-5xl
      md:text-6xl
      font-black
      mb-12
    "
    >
      {title}
    </h2>
  );
}
