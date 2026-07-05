import { createContext, useCallback, useEffect, useRef, useState } from "react"

import { FeedbackMessage } from "./FeedbackMessage"

const DEFAULT_DURATION = 5000

const FeedbackContext = createContext(null)

let nextId = 0

/**
 * Owns the toast queue and auto-dismiss timers, and renders the viewport that
 * maps queued items to `FeedbackMessage` toasts. Mounted once by the app
 * shell at its root (out of scope for this feature); any feature triggers a
 * toast via `useFeedback()` without owning any notification UI itself.
 *
 * @param {object} props
 * @param {import('react').ReactNode} props.children
 */
function FeedbackProvider({ children }) {
  const [items, setItems] = useState([])
  const timers = useRef(new Map())

  const dismiss = useCallback((id) => {
    const timer = timers.current.get(id)
    if (timer) {
      clearTimeout(timer)
      timers.current.delete(id)
    }
    setItems((current) => current.filter((item) => item.id !== id))
  }, [])

  const notify = useCallback(
    ({ variant, title, message, icon, action, duration = DEFAULT_DURATION }) => {
      const id = nextId++
      setItems((current) => [...current, { id, variant, title, message, icon, action }])

      if (duration > 0) {
        const timer = setTimeout(() => dismiss(id), duration)
        timers.current.set(id, timer)
      }

      return id
    },
    [dismiss]
  )

  useEffect(() => {
    const activeTimers = timers.current
    return () => {
      activeTimers.forEach((timer) => clearTimeout(timer))
      activeTimers.clear()
    }
  }, [])

  return (
    <FeedbackContext.Provider value={{ notify, dismiss }}>
      {children}
      <div
        data-slot="feedback-viewport"
        className="pointer-events-none fixed inset-x-0 bottom-0 z-100 flex flex-col items-center gap-2 p-4 sm:inset-x-auto sm:right-0 sm:items-end">
        {items.map((item) => (
          <div key={item.id} className="pointer-events-auto w-full max-w-sm">
            <FeedbackMessage
              variant={item.variant}
              title={item.title}
              message={item.message}
              icon={item.icon}
              action={item.action}
              onDismiss={() => dismiss(item.id)} />
          </div>
        ))}
      </div>
    </FeedbackContext.Provider>
  );
}

export { FeedbackContext, FeedbackProvider }
