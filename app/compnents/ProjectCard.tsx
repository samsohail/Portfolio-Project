type Props = {
  title: string;
  description: string;
};

export default function ProjectCard({ title, description }: Props) {
  return (
    <div className="border p-4 rounded shadow-md">
      <h2 className="text-xl font-semibold">{title}</h2>
      <p className="text-sm mt-2">{description}</p>
    </div>
  );
}