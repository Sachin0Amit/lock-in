'use client'

/**
 * Multi-theme switcher — four curated iOS 26 Liquid Glass themes:
 *  - Porcelain (`light`): architectural cool pearl & sapphire crystal
 *  - Parchment (`parchment`): Kyoto archival washi, terracotta & antique brass
 *  - Obsidian (`dark`): midnight titanium & sky sapphire
 *  - Emerald (`emerald`): conservatory dark jade, luminous mint & brass gold
 */
import { useSyncExternalStore } from 'react'
import { Check, Feather, Gem, Moon, Sun, type LucideIcon } from 'lucide-react'
import { useTheme } from 'next-themes'
import { Button } from '@/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { cn } from '@/lib/utils'

export type SiteThemeId = 'light' | 'parchment' | 'dark' | 'emerald'

export interface SiteThemeMeta {
  id: SiteThemeId
  name: string
  subtitle: string
  modeLabel: 'Light' | 'Dark'
  icon: LucideIcon
  swatch: string
  ringColor: string
}

export const SITE_THEMES: SiteThemeMeta[] = [
  {
    id: 'light',
    name: 'Porcelain',
    subtitle: 'Crystal pearl & sapphire',
    modeLabel: 'Light',
    icon: Sun,
    swatch: 'linear-gradient(135deg, #f3f7fe 0%, #c9def8 52%, #007aff 100%)',
    ringColor: 'rgba(0, 122, 255, 0.35)',
  },
  {
    id: 'parchment',
    name: 'Parchment',
    subtitle: 'Kyoto washi & terracotta',
    modeLabel: 'Light',
    icon: Feather,
    swatch: 'linear-gradient(135deg, #f9f3e8 0%, #e4d1b4 50%, #a54c33 100%)',
    ringColor: 'rgba(165, 76, 51, 0.38)',
  },
  {
    id: 'dark',
    name: 'Obsidian',
    subtitle: 'Midnight titanium & blue',
    modeLabel: 'Dark',
    icon: Moon,
    swatch: 'linear-gradient(135deg, #0b1120 0%, #1c2c48 52%, #5caaff 100%)',
    ringColor: 'rgba(92, 170, 255, 0.42)',
  },
  {
    id: 'emerald',
    name: 'Emerald',
    subtitle: 'Conservatory jade & brass',
    modeLabel: 'Dark',
    icon: Gem,
    swatch: 'linear-gradient(135deg, #061c16 0%, #144637 52%, #d8b566 100%)',
    ringColor: 'rgba(216, 181, 102, 0.45)',
  },
]

export function isDarkTheme(theme?: string): boolean {
  return theme === 'dark' || theme === 'emerald'
}

export function getThemeMeta(theme?: string): SiteThemeMeta {
  return SITE_THEMES.find((t) => t.id === theme) ?? SITE_THEMES[0]
}

const emptySubscribe = () => () => {}

export function ThemeSwitcher({
  side = 'right',
  align = 'end',
  variant = 'outline',
  className,
}: {
  side?: 'top' | 'right' | 'bottom' | 'left'
  align?: 'start' | 'center' | 'end'
  variant?: 'outline' | 'ghost'
  className?: string
}) {
  const { resolvedTheme, setTheme } = useTheme()
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false,
  )

  const active = mounted ? getThemeMeta(resolvedTheme) : SITE_THEMES[0]
  const ActiveIcon = active.icon

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant={variant}
          size="icon"
          aria-label={`Change theme (current: ${active.name})`}
          title={`Theme: ${active.name}`}
          className={cn(
            variant === 'outline'
              ? 'glass-control h-9 w-9 shrink-0 rounded-full border-0 sm:h-10 sm:w-10'
              : 'h-8 w-8 shrink-0 rounded-full',
            className,
          )}
        >
          <ActiveIcon className="h-4 w-4" aria-hidden />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent
        side={side}
        align={align}
        sideOffset={10}
        className="glass-strong w-[248px] rounded-[22px] border-0 p-1.5"
      >
        <DropdownMenuLabel className="px-2.5 pb-1.5 pt-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-muted-foreground">
          Appearance
        </DropdownMenuLabel>
        <DropdownMenuSeparator className="mx-1.5 mb-1 bg-foreground/10" />
        <DropdownMenuRadioGroup
          value={mounted ? (resolvedTheme ?? 'light') : 'light'}
          onValueChange={(value) => setTheme(value)}
        >
          {SITE_THEMES.map((t) => {
            const Icon = t.icon
            const selected = mounted && resolvedTheme === t.id
            return (
              <DropdownMenuRadioItem
                key={t.id}
                value={t.id}
                className={cn(
                  'flex cursor-pointer items-center gap-2.5 rounded-2xl px-2.5 py-2 pl-2.5 pr-2.5 transition-colors focus:bg-black/[0.05] dark:focus:bg-white/[0.1] [&>span:first-child]:hidden',
                  selected && 'bg-black/[0.045] dark:bg-white/[0.08]',
                )}
              >
                <span
                  aria-hidden
                  className="relative flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/60 shadow-sm dark:border-white/25"
                  style={{
                    background: t.swatch,
                    boxShadow: selected ? `0 0 0 2px ${t.ringColor}, 0 4px 10px -2px rgba(0,0,0,0.22)` : '0 2px 6px -2px rgba(0,0,0,0.2)',
                  }}
                >
                  <Icon
                    className={cn(
                      'h-3.5 w-3.5',
                      t.id === 'parchment'
                        ? 'text-[#5b2a1c]'
                        : t.id === 'light'
                          ? 'text-[#0a4ca3]'
                          : t.id === 'emerald'
                            ? 'text-[#f2ddb0]'
                            : 'text-white',
                    )}
                    aria-hidden
                  />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="flex items-center gap-1.5 text-sm font-semibold leading-tight text-foreground">
                    {t.name}
                    <span className="rounded-full bg-foreground/[0.07] px-1.5 py-0.5 text-[9px] font-semibold uppercase tracking-wide text-muted-foreground">
                      {t.modeLabel}
                    </span>
                  </span>
                  <span className="mt-0.5 block truncate text-[11px] leading-tight text-muted-foreground">
                    {t.subtitle}
                  </span>
                </span>
                {selected && (
                  <Check className="h-4 w-4 shrink-0 text-primary" aria-hidden />
                )}
              </DropdownMenuRadioItem>
            )
          })}
        </DropdownMenuRadioGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
