import { useEffect, useState } from "react";
import matter from "gray-matter";
import ReactMarkdown from "react-markdown";


// Auto-import all markdown posts from /content/writing
const posts = import.meta.glob("../content/writing/*.md", { as: "raw" });


export default function Writing() {
const [entries, setEntries] = useState([]);


useEffect(() => {
(async () => {
const items = await Promise.all(
Object.entries(posts).map(async ([path, loader]) => {
const raw = await loader();
const { data, content } = matter(raw);
const slug = path.split("/").pop().replace(".md", "");
return { ...data, content, slug };
})
);
items.sort((a, b) => new Date(b.date) - new Date(a.date));
setEntries(items);
})();
}, []);


return (
<>
<h1 className="text-3xl font-semibold">Writing</h1>
{entries.map((p) => (
<article key={p.slug} className="mt-8">
<h2 className="text-xl font-semibold">{p.title || p.slug}</h2>
{p.date && (
<p className="text-sm opacity-60">
{new Date(p.date).toDateString()}
</p>
)}
<ReactMarkdown className="prose mt-3">{p.content}</ReactMarkdown>
</article>
))}
</>
);
}