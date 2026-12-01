export default function StackTags({ stack }: { stack: string }) {
  return (
    <ul className="flex flex-wrap gap-2">
      {stack.split(" + ").map((tech) => (
        <li key={tech} className="border border-white/15 px-2 py-1 font-mono text-xs text-muted">
          {tech}
        </li>
      ))}
    </ul>
  );
}
