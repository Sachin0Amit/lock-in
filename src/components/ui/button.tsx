import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full text-sm font-medium transition-all active:scale-[0.97] disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 shrink-0 [&_svg]:shrink-0 outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive",
  {
    variants: {
      variant: {
        default:
          "bg-gradient-to-b from-[oklch(0.635_0.178_258)] to-[oklch(0.545_0.186_258)] text-primary-foreground shadow-[inset_0_1px_0_oklch(1_0_0/0.32),0_6px_18px_-6px_oklch(0.5_0.19_258/0.6)] hover:brightness-110 dark:from-[oklch(0.72_0.16_258)] dark:to-[oklch(0.63_0.168_258)] dark:text-primary-foreground",
        destructive:
          "bg-gradient-to-b from-[oklch(0.64_0.21_26)] to-[oklch(0.55_0.215_26)] text-white shadow-[inset_0_1px_0_oklch(1_0_0/0.28),0_6px_18px_-6px_oklch(0.55_0.2_26/0.55)] hover:brightness-110 focus-visible:ring-destructive/20 dark:focus-visible:ring-destructive/40",
        outline:
          "lg-thin border text-foreground shadow-none hover:border-[var(--lg-line-strong)] hover:bg-[var(--lg-bg-chrome)]",
        secondary:
          "lg-thin border text-secondary-foreground shadow-none hover:border-[var(--lg-line-strong)] hover:bg-[var(--lg-bg-chrome)]",
        glass:
          "lg-thin border text-foreground shadow-none hover:border-[var(--lg-line-strong)] hover:bg-[var(--lg-bg-chrome)]",
        ghost:
          "hover:bg-accent hover:text-accent-foreground dark:hover:bg-accent/50",
        link: "text-primary underline-offset-4 hover:underline",
      },
      size: {
        default: "h-9 px-4 py-2 has-[>svg]:px-3",
        sm: "h-8 gap-1.5 px-3 has-[>svg]:px-2.5 text-[13px]",
        lg: "h-11 px-6 has-[>svg]:px-5",
        icon: "size-9",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

function Button({
  className,
  variant,
  size,
  asChild = false,
  ...props
}: React.ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean
  }) {
  const Comp = asChild ? Slot : "button"

  return (
    <Comp
      data-slot="button"
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  )
}

export { Button, buttonVariants }
