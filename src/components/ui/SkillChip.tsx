interface Props {
  label: string;
}

export default function SkillChip({
  label,
}: Props) {
  return (
    <span
      className="
      px-4
      py-2
      rounded-full
      bg-blue-500/20
      text-blue-300
      border
      border-blue-500/30
      transition-all
      duration-300
      hover:scale-105
    "
    >
      {label}
    </span>
  );
}