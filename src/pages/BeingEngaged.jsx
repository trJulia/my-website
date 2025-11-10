import { useEffect, useState } from "react";
import matter from "gray-matter";
import ReactMarkdown from "react-markdown";


// Auto-import all markdown notes from /content/engaged
const files = import.meta.glob("../content/engaged/*.md", { as: "raw" });


export default function BeingEngaged() {
const [entries, setEntries] = useState([]);


useEffect(() => {
(async () => {
const items = await Promise.all(
Object.entries(files).map(async ([path, loader]) => {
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
<h1 className="text-3xl font-semibold">Being Engaged</h1>
<p className="opacity-70 mt-1">Notes, stories, and planning moments.</p>
{entries.map((e) => (
<article key={e.slug} className="mt-8">
<h2 className="text-xl font-semibold">{e.title || e.slug}</h2>
{e.date && (
<p className="text-sm opacity-60">
{new Date(e.date).toDateString()}
</p>
)}
<ReactMarkdown className="prose mt-3">{e.content}</ReactMarkdown>
</article>
))}
</>
);
}