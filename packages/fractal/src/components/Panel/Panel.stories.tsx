import type { Meta, StoryObj } from '@storybook/react-vite'

import { UilTimes as ClearIcon } from '@tooni/iconscout-unicons-react'
import { expect, fn, userEvent, waitFor, within } from 'storybook/test'

import type { ComponentProps } from 'react'

import { Button } from '@/components/Button/Button'
import { Tag } from '@/components/Tag/Tag'
import { Typography } from '@/components/Typography/Typography'
import { PREFIX } from '@/constants'

import { Panel } from './Panel'
import {
  DEFAULT_OVERLAY_STYLE,
  GROUP_NAME,
  OverlayStyles,
} from './Panel.constants'

type PanelProps = ComponentProps<typeof Panel>

const filterGroups = {
  Peuple: ['Hobbits', 'Elfes', 'Nains', 'Hommes', 'Istari'],
  "Porteur de l'Anneau": ['Oui', 'Non'],
  Royaume: ['La Comté', 'Fondcombe', 'Gondor', 'Rohan', 'Moria', 'Lothlórien'],
}

const filters = (
  <div className="flex flex-col gap-4">
    {Object.entries(filterGroups).map(([group, values]) => (
      <div key={group} className="flex flex-col gap-1">
        <Typography variant="body-2-bold">{group}</Typography>
        <div className="flex flex-wrap gap-1">
          {values.map((value) => (
            <Tag key={value} color="white" size="m">
              {value}
            </Tag>
          ))}
        </div>
      </div>
    ))}
  </div>
)

const filtersActions = (
  <>
    <Button icon={<ClearIcon />} iconPosition="left" variant="secondary">
      Effacer
    </Button>
    <Button fullWidth variant="primary">
      Appliquer
    </Button>
  </>
)

const sheet = (
  <>
    <Typography variant="body-2">
      Neveu et héritier de Bilbon, il quitte Cul-de-Sac pour porter l’Anneau
      Unique jusqu’à la Montagne du Destin.
    </Typography>
    <Typography variant="body-1-bold">Compagnons de route</Typography>
    <Typography variant="body-2">Samsagace Gamegie, son jardinier.</Typography>
    <Typography variant="body-2">
      Gandalf, Aragorn, Legolas, Gimli, Boromir, Merry et Pippin, jusqu’à la
      dislocation de la Communauté à Parth Galen.
    </Typography>
  </>
)

const TRIGGER_LABEL = 'Ouvrir le panneau'

const meta: Meta<PanelProps> = {
  args: {
    actions: filtersActions,
    children: filters,
    closeButtonLabel: 'Fermer',
    dismissable: true,
    onClose: fn(),
    onOpen: fn(),
    onToggle: fn(),
    overlayStyle: DEFAULT_OVERLAY_STYLE,
    title: 'Filtres (3)',
    trigger: <Button label={TRIGGER_LABEL} />,
  },
  argTypes: {
    actions: { control: false },
    children: { control: false },
    overlayStyle: {
      options: Object.values(OverlayStyles),
      table: {
        defaultValue: { summary: DEFAULT_OVERLAY_STYLE },
        type: { summary: Object.values(OverlayStyles).join('|') },
      },
    },
    trigger: { control: false },
  },
  component: Panel,
  parameters: {
    docs: {
      subtitle: `🧝 Not all those who wander are lost - J.R.R. Tolkien - The Fellowship of the Ring`,
    },
  },
  title: 'Molecules/Panel',
} satisfies Meta<PanelProps>

export default meta
type Story = StoryObj<typeof meta>

const getBody = (canvasElement: HTMLElement) =>
  within(canvasElement.ownerDocument.body)

const openPanel = async (canvasElement: HTMLElement, name: string) => {
  await userEvent.click(
    within(canvasElement).getByRole('button', { name: TRIGGER_LABEL }),
  )

  return getBody(canvasElement).findByRole('dialog', { name })
}

const waitForPanelToClose = async (canvasElement: HTMLElement) =>
  waitFor(() =>
    expect(
      getBody(canvasElement).queryByRole('dialog'),
    ).not.toBeInTheDocument(),
  )

export const Filters: Story = {
  play: async ({ args, canvasElement }) => {
    const panel = await openPanel(canvasElement, 'Filtres (3)')

    await expect(panel).toContainElement(
      canvasElement.ownerDocument.activeElement as HTMLElement,
    )
    await expect(args.onToggle).toHaveBeenLastCalledWith(true)
    await expect(args.onOpen).toHaveBeenCalledOnce()
  },
}

export const Sheet: Story = {
  args: {
    actions: undefined,
    children: sheet,
    subtitle: 'Hobbit · La Comté',
    title: 'Frodon Sacquet',
  },
  play: async ({ canvasElement }) => {
    const panel = await openPanel(canvasElement, 'Frodon Sacquet')

    await expect(panel).toHaveAccessibleDescription('Hobbit · La Comté')
  },
}

export const LongContent: Story = {
  args: {
    children: (
      <>
        {filters}
        {sheet}
        {filters}
        {sheet}
        {filters}
      </>
    ),
  },
  play: async ({ canvasElement }) => {
    await openPanel(canvasElement, 'Filtres (3)')
  },
}

export const Light: Story = {
  args: { overlayStyle: OverlayStyles.Light },
  play: async ({ canvasElement }) => {
    await openPanel(canvasElement, 'Filtres (3)')
  },
}

export const NoOverlay: Story = {
  args: { overlayStyle: OverlayStyles.None },
  play: async ({ canvasElement }) => {
    await openPanel(canvasElement, 'Filtres (3)')
  },
}

export const CloseWithButton: Story = {
  play: async ({ args, canvasElement }) => {
    const panel = await openPanel(canvasElement, 'Filtres (3)')

    await userEvent.click(within(panel).getByRole('button', { name: 'Fermer' }))
    await waitForPanelToClose(canvasElement)

    await expect(args.onToggle).toHaveBeenLastCalledWith(false)
    await expect(args.onClose).toHaveBeenCalledOnce()
    await expect(
      within(canvasElement).getByRole('button', { name: TRIGGER_LABEL }),
    ).toHaveFocus()
  },
}

export const CloseWithOverlayClick: Story = {
  play: async ({ args, canvasElement }) => {
    await openPanel(canvasElement, 'Filtres (3)')

    const overlay = canvasElement.ownerDocument.querySelector<HTMLElement>(
      `.${PREFIX}-${GROUP_NAME}__overlay`,
    )!
    await userEvent.click(overlay)
    await waitForPanelToClose(canvasElement)

    await expect(args.onToggle).toHaveBeenLastCalledWith(false)
  },
}
