import * as React from "react"
import { cn } from "@/lib/utils"
import type { LucideIcon } from "lucide-react"

/**
 * IconCircle — the vivid solid badge that leads every Liquid Glass pill
 * (the reference's blue "New note", teal "To-do list", coral "New scan").
 * Pass any CSS colour via `color`; the slab gets Apple's inner highlight.
 */
function IconCircle({
  icon: Icon,
  color,
  small = false,
  className,
  ...props
}: {
  icon: LucideIcon
  color: string
  small?: boolean
  className?: string
} & React.ComponentProps<"span">) {
  return (
    <span
      data-slot="icon-circle"
      aria-hidden
      className={cn("lg-icon", small && "lg-icon-sm", className)}
      style={{ ["--icon" as string]: color }}
      {...props}
    >
      <Icon />
    </span>
  )
}

export { IconCircle }
