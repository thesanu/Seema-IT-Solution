export default function BlogContent({ content }: { content: string[] }) {
  return (
    <div className="flex flex-col gap-4">
      {content.map((block, i) => {
        if (block.startsWith("## ")) {
          return (
            <h2 key={i} className="font-display font-bold text-2xl text-brand-dark mt-6 mb-1">
              {block.replace("## ", "")}
            </h2>
          );
        }
        if (block.startsWith("- ")) {
          // Group consecutive list lines isn't needed here since each block is one bullet
          const text = block.replace(/^- /, "");
          const parts = text.split(/\*\*(.*?)\*\*/g);
          return (
            <div key={i} className="flex gap-3 items-start pl-1">
              <span className="w-1.5 h-1.5 rounded-full bg-brand-primary shrink-0 mt-2.5" />
              <p className="text-brand-muted leading-relaxed text-base">
                {parts.map((p, j) => (j % 2 === 1 ? <strong key={j} className="text-brand-dark font-semibold">{p}</strong> : p))}
              </p>
            </div>
          );
        }
        return (
          <p key={i} className="text-brand-muted leading-relaxed text-lg">
            {block}
          </p>
        );
      })}
    </div>
  );
}
