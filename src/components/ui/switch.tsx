"use client"

import * as React from "react"
import * as SwitchPrimitive from "@radix-ui/react-switch"

import { cn } from "@/lib/utils"

function Switch({
  className,
  ...props
}: React.ComponentProps<typeof SwitchPrimitive.Root>) {
  return (
    <SwitchPrimitive.Root
      data-slot="switch"
      className={cn(
        "group peer data-[state=checked]:bg-[oklch(0.68_0.2_148)] focus-visible:border-ring focus-visible:ring-ring/50 inline-flex h-6 w-11 shrink-0 cursor-pointer items-center rounded-full border border-black/10 p-0.5 transition-[background-color,box-shadow,border-color] duration-250 outline-none focus-visible:ring-[3px] disabled:cursor-not-allowed disabled:opacity-50 dark:border-white/15 dark:data-[state=checked]:bg-[oklch(0.71_0.19_148)] data-[state=checked]:border-white/25 data-[state=checked]:shadow-[inset_0_1px_1px_oklch(1_0_0/0.45),0_4px_14px_-3px_oklch(0.68_0.2_148/0.55)]",
        className
      )}
      {...props}
    >
      <SwitchPrimitive.Thumb
        data-slot="switch-thumb"
        className={cn(
          "pointer-events-none block size-5 rounded-full bg-white shadow-[inset_0_1px_1px_oklch(1_0_0),0_2px_6px_oklch(0_0_0/0.2),0_1px_2px_oklch(0_0_0/0.12)] ring-0 transition-transform duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-active:scale-x-[1.28] group-active:scale-y-[1.12] data-[state=checked]:translate-x-5 data-[state=unchecked]:translate-x-0"
        )}
      />
    </SwitchPrimitive.Root>
  )
}

export { Switch }
