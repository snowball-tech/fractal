import type { AllHTMLAttributes, ReactElement, ReactNode } from 'react'

import { OverlayStyles } from './Panel.constants'

export interface PanelProps extends Omit<
  AllHTMLAttributes<HTMLDivElement>,
  'onToggle' | 'title'
> {
  /** The content of the panel. It scrolls under the header. */
  children: ReactNode
  /** The title of the panel. It is also its accessible name. */
  title: ReactNode
  /**
   * The actions of the panel (usually buttons).
   *
   * They stay visible at the bottom of the panel while its content scrolls.
   */
  actions?: ReactNode
  /**
   * The label of the small "x" close button in the top right corner of the
   * panel (if it is dismissable).
   *
   * This is mandatory if the panel is dismissable.
   */
  closeButtonLabel?: string
  /** The CSS for the scrolling content of the panel. */
  contentClassName?: string
  /**
   * The open state of the panel when it is initially rendered.
   *
   * Use this when you do not need to control its open state.
   */
  defaultOpen?: boolean
  /**
   * Indicates if the user can dismiss the panel (close button, `Escape` key
   * and click on the overlay).
   */
  dismissable?: boolean
  /**
   * The controlled open state of the panel.
   *
   * Must be used in conjunction with `onToggle`.
   */
  open?: boolean
  /** The color of the overlay background. */
  overlayStyle?: `${OverlayStyles}`
  /** A subtitle to display under the title. It describes the panel. */
  subtitle?: ReactNode
  /**
   * The element that opens the panel. It must accept a ref.
   *
   * Focus goes back to it when the panel closes. Without it, you have to handle
   * the open state yourself, and focus goes back to the page.
   */
  trigger?: ReactElement
  /** Event handler called when the panel is closed. */
  onClose?: () => void
  /** Event handler called when the panel is opened. */
  onOpen?: () => void
  /**
   * Event handler called when the panel asks to be opened or closed.
   *
   * In controlled mode, update `open` from here.
   */
  onToggle?: (open: boolean) => void
}
