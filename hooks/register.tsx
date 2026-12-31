import { atom, read, update } from 'claude-code'
import type { Register } from 'claude-code'

import { hasSwear } from './swears'

const frame = atom({ plugin: 'swear-slap', key: 'frame' } as const, null)

const HAND = [
  '    ,----.___ ',
  '====|      __)',
  '====|     (__)',
  '====|     (__)',
  "    '----(__) ",
]
const FACE = [
  ' .-----. ',
  '|  o o  |',
  '|   ^   |',
  '|  ---  |',
  " '-----' ",
]
const SLAPPED = [
  '  .-----. ',
  ' |  > <  |',
  '#|   ^   |',
  '#|   O   |',
  "  '-----' ",
]

// Columns between hand and face, one per frame. 0 is contact.
const GAPS = [18, 14, 9, 4, 0]
const HIT = GAPS.length - 1
const FRAME_MS = 110
const HOLD_MS = 2200

export const register: Register = on => {
  // A second swear restarts the slap; older timers see a stale run and stop.
  let run = 0

  on('session.start', async ($, e, next) => {
    await update($, frame, () => null)

    return next(e)
  })

  on('prompt.submit', async ($, e, next) => {
    const isPerson = e.origin.kind === 'composer' || e.origin.kind === 'bridge'

    if (isPerson && !e.isMeta && hasSwear(e.text)) {
      const mine = ++run

      const show = async (i: number): Promise<void> => {
        if (mine !== run) return
        const isOver = i > HIT
        await update($, frame, () => (isOver ? null : i))
        if (!isOver) {
          $.clock.after(i === HIT ? HOLD_MS : FRAME_MS, () => void show(i + 1))
        }
      }

      await show(0)
    }

    return next(e)
  })

  on('ui.render', { component: 'AbovePrompt' }, async ($, e, next) => {
    const i = await read($, frame)

    if (i === null || e.props.hasSurvey) {
      return next(e)
    }

    const { Box, Text } = $.ui.resolve(e)
    const isHit = i >= HIT
    const gap = ' '.repeat(GAPS[i] ?? 0)
    const face = isHit ? SLAPPED : FACE
    const lead = ' '.repeat(GAPS[0]! - gap.length)
    const rows = HAND.map((hand, y) => lead + hand + gap + face[y])

    return (
      <Box mono flexDirection="column">
        {rows.map(row => (
          <Text color={isHit ? 'error' : 'warning'} wrap="truncate">
            {row}
          </Text>
        ))}
        <Text color="error" weight="bold">
          {isHit ? '      * * *  S L A P !  * * *   Language!' : ' '}
        </Text>
      </Box>
    )
  })
}
