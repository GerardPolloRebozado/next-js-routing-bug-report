import Image from "next/image";

export default function Home() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black text-4xl">
      <a href="/blog/this-is-a-slug">Blog post in HTML</a>
      <a href="/blog/this-is-a-slug.md">Blog post in Markdown</a>
    </div>
  );
}
