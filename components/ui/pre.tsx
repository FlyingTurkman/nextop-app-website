import type { HTMLAttributes } from "react"

// MDX wraps fenced code in <pre><code className="language-…">. Our <Code> component
// renders its own styled <pre>, so this passthrough avoids a nested/duplicate <pre>.
export default function Pre({ children }: HTMLAttributes<HTMLPreElement>) {
  return <>{children}</>
}
