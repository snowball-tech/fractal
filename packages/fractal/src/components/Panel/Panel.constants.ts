export const GROUP_NAME = 'panel'

export enum OverlayStyles {
  Dark = 'dark',
  Light = 'light',
  None = 'none',
}

export const DEFAULT_OVERLAY_STYLE = OverlayStyles.Dark

// Colors are CSS variables, so Tailwind 3 cannot apply an alpha modifier
// (`bg-black/40`) to them: the overlay's own opacity carries the transparency.
export const OVERLAYS: Record<
  OverlayStyles,
  { className: string; opacity: number }
> = {
  [OverlayStyles.Dark]: { className: 'bg-black', opacity: 0.4 },
  [OverlayStyles.Light]: { className: 'bg-body-light', opacity: 0.8 },
  [OverlayStyles.None]: { className: '', opacity: 1 },
}
