'use client'

import * as RxDialog from '@radix-ui/react-dialog'
import { UilTimes as CloseIcon } from '@tooni/iconscout-unicons-react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'

import {
  type ForwardedRef,
  forwardRef,
  useEffect,
  useRef,
  useState,
} from 'react'

import isString from 'lodash/fp/isString'

import { Button } from '@/components/Button/Button'
import { Typography } from '@/components/Typography/Typography'
import { PREFIX } from '@/constants'
import { cj, cn } from '@/styles/helpers'

import type { PanelProps } from './Panel.types'

import { DEFAULT_OVERLAY_STYLE, GROUP_NAME, OVERLAYS } from './Panel.constants'

/**
 * `Panel` component slides in from the right over the current page content.
 *
 * It holds a title, a scrolling content and optional actions that stay visible
 * at the bottom. It takes the whole screen on mobile.
 *
 * See https://www.radix-ui.com/primitives/docs/components/dialog for more
 * information.
 */
export const Panel = forwardRef<HTMLDivElement, PanelProps>(
  (
    {
      actions,
      children,
      className,
      closeButtonLabel,
      contentClassName,
      defaultOpen = false,
      dismissable = true,
      onClose,
      onOpen,
      onToggle,
      open,
      overlayStyle = DEFAULT_OVERLAY_STYLE,
      subtitle,
      title,
      trigger,
      ...props
    }: PanelProps,
    ref?: ForwardedRef<HTMLDivElement>,
  ) => {
    const [uncontrolledOpen, setUncontrolledOpen] = useState(defaultOpen)
    const isOpen = open ?? uncontrolledOpen

    const wasOpenRef = useRef(isOpen)
    useEffect(() => {
      if (wasOpenRef.current === isOpen) {
        return
      }

      wasOpenRef.current = isOpen
      if (isOpen) {
        onOpen?.()
      } else {
        onClose?.()
      }
    }, [isOpen, onClose, onOpen])

    const handleOpenChange = (isOpened: boolean) => {
      if (open === undefined) {
        setUncontrolledOpen(isOpened)
      }

      onToggle?.(isOpened)
    }

    const preventIfNotDismissable = (event: Event) => {
      if (!dismissable) {
        event.preventDefault()
      }
    }

    const shouldReduceMotion = useReducedMotion()
    const transition = shouldReduceMotion
      ? { duration: 0 }
      : { duration: 0.3, ease: 'easeOut' as const }

    const hasActions = Boolean(actions)
    const overlay = OVERLAYS[overlayStyle]

    return (
      <RxDialog.Root open={isOpen} onOpenChange={handleOpenChange}>
        {trigger && <RxDialog.Trigger asChild>{trigger}</RxDialog.Trigger>}

        <RxDialog.Portal forceMount>
          <AnimatePresence>
            {isOpen && [
              <RxDialog.Overlay key="overlay" asChild forceMount>
                <motion.div
                  animate={{ opacity: overlay.opacity }}
                  className={cj(
                    `${PREFIX}-${GROUP_NAME}__overlay`,
                    'fixed inset-0 z-[9999]',
                    overlay.className,
                  )}
                  exit={{ opacity: 0 }}
                  initial={{ opacity: 0 }}
                  transition={transition}
                />
              </RxDialog.Overlay>,

              <RxDialog.Content
                key="content"
                ref={ref}
                {...(subtitle ? {} : { 'aria-describedby': undefined })}
                asChild
                forceMount
                onEscapeKeyDown={preventIfNotDismissable}
                onInteractOutside={preventIfNotDismissable}
                {...props}
              >
                <motion.div
                  animate={{ x: 0 }}
                  className={cn(
                    `${PREFIX}-${GROUP_NAME}__content`,
                    'fixed inset-y-0 right-0 z-[9999] flex h-dvh w-full flex-col bg-body-light outline-none sm:w-[480px]',
                    className,
                  )}
                  exit={{ x: '100%' }}
                  initial={{ x: '100%' }}
                  transition={transition}
                >
                  <div
                    className={cj(
                      `${PREFIX}-${GROUP_NAME}__header`,
                      'flex items-start gap-one-and-half p-2 sm:px-4 sm:pt-5',
                    )}
                  >
                    <div className="flex flex-1 flex-col gap-half">
                      <RxDialog.Title asChild>
                        <Typography
                          className={`${PREFIX}-${GROUP_NAME}__title`}
                          element={isString(title) ? 'h2' : 'div'}
                          variant="heading-4"
                        >
                          {title}
                        </Typography>
                      </RxDialog.Title>

                      {subtitle && (
                        <RxDialog.Description asChild>
                          <Typography
                            className={cj(
                              `${PREFIX}-${GROUP_NAME}__subtitle`,
                              'font-weight-body-2',
                            )}
                            element={isString(subtitle) ? 'p' : 'div'}
                            variant="caption-median"
                          >
                            {subtitle}
                          </Typography>
                        </RxDialog.Description>
                      )}
                    </div>

                    {dismissable && (
                      <RxDialog.Close asChild>
                        <Button
                          className={`${PREFIX}-${GROUP_NAME}__dismiss`}
                          icon={<CloseIcon />}
                          iconOnly
                          label={closeButtonLabel || 'Fermer'}
                          variant="text"
                        />
                      </RxDialog.Close>
                    )}
                  </div>

                  <div
                    className={cn(
                      `${PREFIX}-${GROUP_NAME}__body`,
                      'flex min-h-0 flex-1 flex-col gap-2 overflow-y-auto px-2 sm:px-4',
                      hasActions ? '' : 'pb-3',
                      contentClassName,
                    )}
                  >
                    {children}
                  </div>

                  {hasActions && (
                    <div
                      className={cj(
                        `${PREFIX}-${GROUP_NAME}__actions`,
                        'flex gap-2 px-2 pb-3 pt-2 sm:px-4',
                      )}
                    >
                      {actions}
                    </div>
                  )}
                </motion.div>
              </RxDialog.Content>,
            ]}
          </AnimatePresence>
        </RxDialog.Portal>
      </RxDialog.Root>
    )
  },
)
Panel.displayName = 'Panel'

export default Panel
