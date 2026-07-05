import { useContext } from "react"

import { FeedbackContext } from "./FeedbackContext"

/**
 * Hook wrapping `useContext(FeedbackContext)`. Lets any feature or the app
 * shell trigger a toast without owning any notification UI.
 *
 * @returns {{ notify: (options: { variant: "success"|"error"|"warning"|"info", title?: string, message: string, icon?: import('react').ReactNode, action?: import('react').ReactNode, duration?: number }) => number, dismiss: (id: number) => void }}
 */
function useFeedback() {
  const context = useContext(FeedbackContext)

  if (!context) {
    throw new Error("useFeedback must be used within a FeedbackProvider")
  }

  return context
}

export { useFeedback }
