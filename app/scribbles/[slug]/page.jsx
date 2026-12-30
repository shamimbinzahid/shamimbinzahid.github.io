import fs from "fs";
import path from "path";
import matter from "gray-matter";
import { notFound } from "next/navigation";
import { BackButton } from "../../components/BackButton";
import { MarkdownRenderer } from "../../components/MarkdownRenderer";
import scribbleMap from "../../../data/scribbles/scribble-map.json";

function getPostBySlug(slug) {
  const post = scribbleMap.find((item) => item.slug === slug && item.published);

  if (!post) {
    return null;
  }

  const filePath = path.join(process.cwd(), post.filepath);

  if (!fs.existsSync(filePath)) {
    return null;
  }

  const source = fs.readFileSync(filePath, "utf8");
  const { content } = matter(source);

  return {
    ...post,
    content,
  };
}

export function generateStaticParams() {
  return scribbleMap.filter((post) => post.published).map((post) => ({ slug: post.slug }));
}

export const dynamicParams = false;

export default async function ScribbleMarkdownDetail({ params }) {
  const { slug } = (await params) ?? {};
  const post = getPostBySlug(slug);

  if (!post) {
    notFound();
  }

  return (
    <>
      <BackButton href="/scribbles" label="Go back to all scribbles" />

      <div>
        <h1 className="text-2xl font-bold text-color-main opacity-0 animate-fade-in delay-0100">
          {post.title}
        </h1>
        <p className="text-font-main text-color-sub opacity-0 animate-fade-in delay-0200">
          {post.lastEdit ? `Last edited ${post.lastEdit}` : "Draft post"}
        </p>
      </div>

      <article className="md-content max-w-none text-color-sub leading-loose opacity-0 animate-fade-in delay-0300">
        <MarkdownRenderer content={post.content} />
      </article>
    </>
  );
}
