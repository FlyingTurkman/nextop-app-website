'use client'

import { Highlight, themes } from "prism-react-renderer"
import type { HTMLAttributes } from "react"
import { cn } from "@/lib/utils"

type CodeProps = HTMLAttributes<HTMLElement> & {
  children?: React.ReactNode
}

export default function Code({ children, className }: CodeProps) {
  // Inline code (no language class) → render a simple styled <code>.
  if (!className) {
    return (
      <code className="rounded-md border border-border bg-muted px-1.5 py-0.5 font-mono text-[0.85em] text-foreground">
        {children}
      </code>
    )
  }

  const language = className.replace(/language-/, "") || "tsx"

  return (
    <Highlight
      theme={themes.vsDark}
      code={String(children).replace(/\n$/, "")}
      language={language}
    >
      {({ className: cls, style, tokens, getLineProps, getTokenProps }) => (
        <pre
          className={cn(
            cls,
            "my-4 overflow-x-auto rounded-xl border border-border p-4 text-sm leading-relaxed"
          )}
          style={{ ...style, background: "oklch(0.18 0.006 285.885)" }}
        >
          {tokens.map((line, i) => {
            const lineProps = getLineProps({ line })
            return (
              <div key={i} {...lineProps}>
                {line.map((token, key) => {
                  const tokenProps = getTokenProps({ token })
                  return <span key={key} {...tokenProps} />
                })}
              </div>
            )
          })}
        </pre>
      )}
    </Highlight>
  )
}
