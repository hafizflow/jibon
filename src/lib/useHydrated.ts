import { useSyncExternalStore } from 'react'

const subscribe = () => () => {}

/** False while matching the pre-rendered HTML, true right after. */
export const useHydrated = () => useSyncExternalStore(subscribe, () => true, () => false)

/** True for mouse-driven screens at least `minWidth` wide. Always false in pre-rendered HTML. */
export function useDesktopPointer(minWidth = 1024) {
  const query = `(hover: hover) and (pointer: fine) and (min-width: ${minWidth}px)`
  return useSyncExternalStore(
    (cb) => {
      const mq = matchMedia(query)
      mq.addEventListener('change', cb)
      return () => mq.removeEventListener('change', cb)
    },
    () => matchMedia(query).matches,
    () => false,
  )
}
