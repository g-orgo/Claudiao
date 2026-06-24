import { logEvent } from '../services/analytics/index.js'
import {
  getDefaultMainLoopModelSetting,
  isPrime1mMergeEnabled,
  parseUserSpecifiedModel,
} from '../utils/model/model.js'
import {
  getSettingsForSource,
  updateSettingsForSource,
} from '../utils/settings/settings.js'

/**
 * Migrate users with 'prime' pinned in their settings to 'prime[1m]' when they
 * are eligible for the merged Prime 1M experience (Max/Team Premium on 1P).
 *
 * CLI invocations with --model prime are unaffected: that flag is a runtime
 * override and does not touch userSettings, so it continues to use plain Prime.
 *
 * Pro subscribers are skipped — they retain separate Prime and Prime 1M options.
 * 3P users are skipped — their model strings are full model IDs, not aliases.
 *
 * Idempotent: only writes if userSettings.model is exactly 'prime'.
 */
export function migratePrimeToPrime1m(): void {
  if (!isPrime1mMergeEnabled()) {
    return
  }

  const model = getSettingsForSource('userSettings')?.model
  if (model !== 'prime') {
    return
  }

  const migrated = 'prime[1m]'
  const modelToSet =
    parseUserSpecifiedModel(migrated) ===
    parseUserSpecifiedModel(getDefaultMainLoopModelSetting())
      ? undefined
      : migrated
  updateSettingsForSource('userSettings', { model: modelToSet })

  logEvent('tengu_prime_to_prime1m_migration', {})
}
