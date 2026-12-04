import { createMachine, transition } from 'xstate'

// This statechart has no timers, services or live actors. Rendering, physics and
// SDK requests can finish asynchronously, but only the matching phase can advance.
const chart = createMachine({
  id: 'velvetBoard',
  initial: 'ready',
  on: { SETTLE: '.finale' },
  states: {
    ready: { on: { THROW: 'rolling', ASK: 'choice', END: 'endTurn' } },
    rolling: { on: { LAND_DICE: 'moving' } },
    moving: { on: { ASK: 'choice', END: 'endTurn' } },
    choice: { on: { ASK: 'choice', RESUME: 'ready', END: 'endTurn' } },
    endTurn: { on: { NEXT: 'ready' } },
    finale: { type: 'final' },
  },
})

export function changePhase(state, type) {
  const snapshot = chart.resolveState({ value: state.phase, context: {} })
  if (!snapshot.can({ type })) throw new Error('本次操作已结束，请使用当前回合的操作。')
  state.phase = transition(chart, snapshot, { type })[0].value
}
