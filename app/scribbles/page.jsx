import Link from "next/link";
import scribbleMap from "../../data/scribbles/scribble-map.json";
import { BackButton } from "../components/BackButton";

export default function ScribblesHome() {
  return (
    <>
      <BackButton />

      <div>
        <h1 className="text-2xl font-bold text-color-main opacity-0 animate-fade-in delay-0100">
          Scribbles
        </h1>
      </div>

      <div className="flex flex-col gap-4 sm:gap-6">
        {scribbleMap
          .filter((post) => post.published)
          .map((post) => {
            return (
              <Link
                key={post.slug}
                href={`/scribbles/${post.slug}`}
                className="p-0 opacity-0 animate-fade-in delay-0300 !no-underline hover:bg-blend-color"
              >
                <h2 className="text-color-link text-color-sub !font-bold !no-underline">
                  {post.title}
                </h2>
                <p className="text-font-main text-color-sub opacity-60 line-clamp-2">
                  {post.subtitle}
                </p>
                <p className="text-color-sub opacity-80 text-sm">
                  {post.lastEdit}
                </p>
              </Link>
            );
          })}
      </div>

    </>
  );
}
