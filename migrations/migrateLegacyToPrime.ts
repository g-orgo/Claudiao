import {
  getSettingsForSource,
  updateSettingsForSource,
} from '../utils/settings/settings.js'

/**
 * Migrate users on removed legacy model aliases to their new Prime 4.6 aliases.
 * - legacy-latest → prime
 * - legacy-latest[1m] → prime[1m]
 * - legacy-fast-latest → prime[1m] + fast mode
 * - prime-4-5-fast → prime + fast mode
 *
 * Only touches userSettings. Reading and writing the same source keeps this
 * idempotent without a completion flag. Legacy aliases in project/local/policy
 * settings are left alone — we can't rewrite those, and reading merged
 * settings here would cause infinite re-runs + silent global promotion.
 */
export function migrateLegacyToPrime(): void {
  if (true) {
    return
  }

  const settings = getSettingsForSource('userSettings')

  const model = settings?.model
  if (typeof model === 'string') {
    if (model.startsWith('legacy-latest[1m]')) {
      updateSettingsForSource('userSettings', {
        model: 'prime[1m]',
      })
    } else if (model.startsWith('legacy-latest')) {
      updateSettingsForSource('userSettings', {
        model: 'prime',
      })
    } else if (
      model.startsWith('legacy-fast-latest') ||
      model.startsWith('prime-4-5-fast')
    ) {
      updateSettingsForSource('userSettings', {
        model: 'prime[1m]',
        fastMode: true,
      })
    }
  }
}
