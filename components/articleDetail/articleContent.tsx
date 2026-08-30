type ArticleContentProps = { paragraphs: string[] };

export function ArticleContent({ paragraphs }: ArticleContentProps) {
  return <div className="text-base leading-[1.75] text-[#34414c]">{paragraphs.map((paragraph) => <p className="mt-0 mb-6 last:mb-0" key={paragraph}>{paragraph}</p>)}</div>;
}
