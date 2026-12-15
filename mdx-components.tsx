import type { MDXComponents } from "mdx/types";

export function useMDXComponents(components: MDXComponents): MDXComponents {
  return {
    h2: (p) => <h2 className="mt-8 text-2xl font-semibold text-primary" {...p} />,
    h3: (p) => <h3 className="mt-6 text-xl font-semibold" {...p} />,
    p: (p) => <p className="mt-3" {...p} />,
    ul: (p) => <ul className="mt-3 list-disc space-y-1 pl-6" {...p} />,
    ol: (p) => <ol className="mt-3 list-decimal space-y-1 pl-6" {...p} />,
    a: (p) => <a className="text-primary underline underline-offset-2" {...p} />,
    strong: (p) => <strong className="font-semibold" {...p} />,
    ...components,
  };
}
