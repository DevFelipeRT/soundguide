import { useEffect, useRef, useState } from 'react'
import $ from 'jquery'
import { useTranslation } from 'react-i18next'

import { useDocumentMeta } from '@/hooks'

import { ContactForm } from '@/app/contact/components/ContactForm'
import '@/app/contact/contact.css'

const SHAKE_DURATION_MS = 500
const HIGHLIGHT_DURATION_MS = 1200
const SCROLL_OFFSET_PX = 24

/**
 * Contact page: composes the app-owned `ContactForm` and owns the single
 * jQuery post-validation `useEffect` reserved by ARCHITECTURE.md section 5.1.
 * Validation, per-field errors, and the success confirmation are entirely
 * React-owned (`ContactForm`); jQuery here only reacts to the outcome
 * `ContactForm` reports, toggling transient classes and scrolling on stable,
 * always-mounted nodes (`formRef`, the per-field refs, `successRef`) — never
 * on elements React conditionally mounts/unmounts (design.md Sequence,
 * Component Decisions 4 and 5).
 */
function Contact() {
  const { t } = useTranslation()

  useDocumentMeta({
    title: t('seo.contact.title'),
    description: t('seo.contact.description'),
  })

  const formRef = useRef(null)
  const nameRef = useRef(null)
  const emailRef = useRef(null)
  const messageRef = useRef(null)
  const successRef = useRef(null)

  const [attempt, setAttempt] = useState(0)
  const [result, setResult] = useState(null)

  function handleSubmitResult(nextResult) {
    setResult(nextResult)
    setAttempt((current) => current + 1)
  }

  useEffect(() => {
    if (attempt === 0 || !result) {
      return undefined
    }

    // Captured once per effect run so cleanup always toggles the same node
    // it toggled on, even if a ref's `.current` changes before cleanup runs.
    const formNode = formRef.current
    const successNode = successRef.current
    let timeoutId

    if (result.status === 'invalid') {
      if (formNode) {
        $(formNode).addClass('shake')
        timeoutId = setTimeout(() => {
          $(formNode).removeClass('shake')
        }, SHAKE_DURATION_MS)
      }

      const fieldRefByName = { name: nameRef, email: emailRef, message: messageRef }
      const fieldNode = result.firstErrorField
        ? fieldRefByName[result.firstErrorField]?.current
        : null
      if (fieldNode) {
        const targetTop = $(fieldNode).offset().top - SCROLL_OFFSET_PX
        $('html, body').animate({ scrollTop: targetTop }, 300)
      }
    }

    if (result.status === 'success' && successNode) {
      $(successNode).addClass('highlight-flash')
      timeoutId = setTimeout(() => {
        $(successNode).removeClass('highlight-flash')
      }, HIGHLIGHT_DURATION_MS)
    }

    return () => {
      if (timeoutId) {
        clearTimeout(timeoutId)
      }
      if (formNode) {
        $(formNode).removeClass('shake')
      }
      if (successNode) {
        $(successNode).removeClass('highlight-flash')
      }
    }
  }, [attempt, result])

  return (
    <section aria-labelledby="contact-heading" className="mx-auto flex max-w-2xl flex-col gap-6">
      <div className="flex flex-col gap-2">
        <h1 id="contact-heading" className="text-2xl font-semibold text-foreground">
          {t('contact.pageHeading')}
        </h1>
        <p className="text-muted-foreground">{t('contact.pageIntro')}</p>
      </div>

      <ContactForm
        formRef={formRef}
        nameRef={nameRef}
        emailRef={emailRef}
        messageRef={messageRef}
        successRef={successRef}
        onSubmitResult={handleSubmitResult} />
    </section>
  );
}

export default Contact
