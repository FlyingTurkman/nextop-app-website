import type { MDXComponents } from "mdx/types"
import Link from "next/link"
import Code from "./components/ui/code"
import Pre from "./components/ui/pre"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "./components/ui/table"

export function useMDXComponents(components: MDXComponents): MDXComponents {
  return {
    code: Code as MDXComponents["code"],
    pre: Pre as MDXComponents["pre"],
    h1: ({ children, ...props }) => (
      <h1
        className="mt-2 scroll-m-20 text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl"
        {...props}
      >
        {children}
      </h1>
    ),
    h2: ({ children, ...props }) => (
      <h2
        className="mt-10 scroll-m-20 border-b border-border pb-2 text-2xl font-semibold tracking-tight text-foreground first:mt-0"
        {...props}
      >
        {children}
      </h2>
    ),
    h3: ({ children, ...props }) => (
      <h3
        className="mt-8 scroll-m-20 text-xl font-semibold tracking-tight text-foreground"
        {...props}
      >
        {children}
      </h3>
    ),
    h4: ({ children, ...props }) => (
      <h4
        className="mt-6 scroll-m-20 text-lg font-semibold tracking-tight text-foreground"
        {...props}
      >
        {children}
      </h4>
    ),
    p: ({ children, ...props }) => (
      <p className="leading-7 text-muted-foreground [&:not(:first-child)]:mt-5" {...props}>
        {children}
      </p>
    ),
    ul: ({ children, ...props }) => (
      <ul className="my-5 ml-6 list-disc space-y-2 text-muted-foreground" {...props}>
        {children}
      </ul>
    ),
    ol: ({ children, ...props }) => (
      <ol className="my-5 ml-6 list-decimal space-y-2 text-muted-foreground" {...props}>
        {children}
      </ol>
    ),
    li: ({ children, ...props }) => (
      <li className="leading-7" {...props}>
        {children}
      </li>
    ),
    blockquote: ({ children, ...props }) => (
      <blockquote
        className="mt-5 border-l-2 border-primary pl-5 italic text-muted-foreground"
        {...props}
      >
        {children}
      </blockquote>
    ),
    a: ({ href = "#", children, ...props }) => (
      <Link
        href={href}
        className="font-medium text-primary underline underline-offset-4 hover:opacity-80"
        {...props}
      >
        {children}
      </Link>
    ),
    hr: (props) => <hr className="my-8 border-border" {...props} />,
    strong: ({ children, ...props }) => (
      <strong className="font-semibold text-foreground" {...props}>
        {children}
      </strong>
    ),
    table: ({ children }) => (
      <div className="my-6 w-full overflow-x-auto">
        <Table>{children}</Table>
      </div>
    ),
    thead: ({ children }) => <TableHeader>{children}</TableHeader>,
    tbody: ({ children }) => <TableBody>{children}</TableBody>,
    tr: ({ children }) => <TableRow>{children}</TableRow>,
    th: ({ children }) => <TableHead className="text-foreground">{children}</TableHead>,
    td: ({ children }) => <TableCell className="align-top">{children}</TableCell>,
    ...components,
  }
}
