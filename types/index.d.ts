export type Frame = number | null

declare module 'claude-code' {
  interface PluginState {
    'swear-slap': { frame: Frame }
  }
}
