export function TextPanel({ paragraphs }) {
  return (
    <div className="space-y-4 text-lg text-gray-700">
      {paragraphs.map((text) => (
        <p key={text}>{text}</p>
      ))}
    </div>
  );
}
