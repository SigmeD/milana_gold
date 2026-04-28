import type { Translations } from './types'
import { en } from './en'

// PLACEHOLDER. Currently re-exports the English bundle so that switching
// `SHIPPED_LOCALES` to include 'tr' would not crash anything — but until
// every string here is replaced with a native-reviewed translation, do
// NOT ship TR to the demo. Turkish is Mila Gold's home market and bad
// copy hurts the brand more than missing copy.
//
// When ready: replace the spread below with a fully translated object
// matching the Translations shape, drop the `import { en }` line, then
// add 'tr' to SHIPPED_LOCALES in types.ts.
export const tr: Translations = { ...en }
