import ReactMarkdown from "react-markdown";

export function MarkdownRenderer({ content }) {
  return (
    <ReactMarkdown
      components={{
        h1: ({ children, ...props }) => (
          <h1 className="mt-8 text-3xl font-bold text-gray-900 dark:text-gray-100" {...props}>
            {children}
          </h1>
        ),
        h2: ({ children, ...props }) => (
          <h2 className="mt-8 text-2xl font-bold text-gray-900 dark:text-gray-100" {...props}>
            {children}
          </h2>
        ),
        h3: ({ children, ...props }) => (
          <h3 className="mt-5 text-xl font-bold text-gray-900 dark:text-gray-100" {...props}>
            {children}
          </h3>
        ),
        h4: ({ children, ...props }) => (
          <h4 className="mt-5 text-lg font-bold text-gray-900 dark:text-gray-100" {...props}>
            {children}
          </h4>
        ),
        h5: ({ children, ...props }) => (
          <h5 className="mt-3 text-base font-bold text-gray-900 dark:text-gray-100" {...props}>
            {children}
          </h5>
        ),
        h6: ({ children, ...props }) => (
          <h6 className="mt-3 text-sm font-bold text-gray-900 dark:text-gray-100" {...props}>
            {children}
          </h6>
        ),
        a: ({ href, children, ...props }) => (
          <a
            href={href}
            target={href?.startsWith("http") ? "_blank" : undefined}
            rel={href?.startsWith("http") ? "noreferrer" : undefined}
            className="text-color-link underline underline-offset-2"
            {...props}
          >
            {children}
          </a>
        ),
        p: ({ children }) => <p className="text-color-sub leading-loose">{children}</p>,
        ul: ({ children }) => <ul className="list-disc pl-6 space-y-2">{children}</ul>,
        ol: ({ children }) => <ol className="list-decimal pl-6 space-y-2">{children}</ol>,
        li: ({ children }) => <li className="text-color-sub leading-loose">{children}</li>,
        img: ({ src, alt, ...props }) => {
          const safeSrc = src ? (src.startsWith("http") ? src : encodeURI(src)) : src;

          return (
            <img
              src={safeSrc}
              alt={alt || "Blog illustration"}
              className="w-full rounded-md border border-color-sub/20"
              loading="lazy"
              {...props}
            />
          );
        },
        blockquote: ({ children }) => (
          <blockquote className="border-l-2 border-color-sub/30 pl-4 italic text-color-sub">
            {children}
          </blockquote>
        ),
      }}
    >
      {content}
    </ReactMarkdown>
  );
}
