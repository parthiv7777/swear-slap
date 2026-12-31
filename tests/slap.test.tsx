import { expect, mock, test } from 'claude-code/testing'

import { hasSwear } from '../hooks/swears'

const BAND = {
  plugin: 'swear-slap',
  component: 'AbovePrompt',
  surface: 'terminal',
  props: {
    hasSurvey: false,
    isCollapsed: false,
    isWorking: false,
    maxRows: 20,
    bodyColumns: 80,
    scroll: { offset: 0, bodyRows: 20 },
    view: {},
  },
} as const

test('matches swears, not innocent words', () => {
  for (const s of ['oh shit', 'FUCK this', 'what the fuuuck', 'damn!', 'wtf'])
    expect(hasSwear(s)).toBe(true)
  for (const s of ['class assert pass', 'cocktail', 'Scunthorpe', 'hello', 'scrap', 'shitake'])
    expect(hasSwear(s)).toBe(false)
})

test('a swear slaps, then clears; the prompt goes through', async ($, on) => {
  const clock = mock.clock(on)
  on('prompt.submit', (_, e) => ({ text: e.text }))
  on('ui.render', ($, e) => {
    const { Text } = $.ui.resolve(e)
    return <Text>engine</Text>
  })
  const ui = await $.ui.mount(BAND)
  const slap = () => ui.find({ type: 'Text', text: /S L A P/ })

  await $.prompt.submit({ text: 'hello', wait: false, origin: { kind: 'composer' } })
  await clock.advance(500)
  expect(await slap()).toBeUndefined()

  const out = await $.prompt.submit({ text: 'oh shit', wait: false, origin: { kind: 'composer' } })
  expect(out).toEqual({ text: 'oh shit' })
  await clock.advance(500)
  expect(await slap()).toBeDefined()
  await clock.advance(3000)
  expect(await slap()).toBeUndefined()
  await ui.unmount()
})
