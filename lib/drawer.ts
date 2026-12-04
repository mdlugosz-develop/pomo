import { cn } from '@/lib/utils'

/** Shared drawer classes: off-canvas on mobile, a normal column from md up. */
export function drawerClasses(side: 'left' | 'right', open: boolean) {
  return cn(
    'fixed inset-y-0 z-40 flex w-[85%] max-w-xs flex-col overflow-y-auto bg-background p-4',
    'transition-[transform,visibility] duration-300 ease-out',
    side === 'left' ? 'left-0 border-r' : 'right-0 border-l',
    open
      ? 'visible translate-x-0 shadow-xl'
      : cn('invisible', side === 'left' ? '-translate-x-full' : 'translate-x-full'),
    'md:visible md:static md:z-auto md:h-screen md:w-[300px] md:max-w-none md:translate-x-0 md:shadow-none md:transition-none'
  )
}
