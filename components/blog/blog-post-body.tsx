function renderBlock(block: string, key: number) {
  if (block.startsWith('## ')) {
    return (
      <h2 key={key} className="mt-8 mb-3 text-xl font-semibold text-white">
        {block.slice(3)}
      </h2>
    );
  }
  return (
    <p key={key} className="mb-4 leading-relaxed text-zinc-300">
      {block}
    </p>
  );
}

export function BlogPostBody({ body }: { body: string }) {
  const blocks = body.split(/\n\n+/).filter(Boolean);
  return <div className="max-w-none">{blocks.map(renderBlock)}</div>;
}
