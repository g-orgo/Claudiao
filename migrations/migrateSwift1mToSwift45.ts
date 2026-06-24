import {
  getMainLoopModelOverride,
  setMainLoopModelOverride,
} from '../bootstrap/state.js'
import { getGlobalConfig, saveGlobalConfig } from '../utils/config.js'
import {
  getSettingsForSource,
  updateSettingsForSource,
} from '../utils/settings/settings.js'

/**
 * Migrate users who had "swift[1m]" saved to the explicit "swift-4-5-20250929[1m]".
 *
 * The "swift" alias now resolves to Swift 4.6, so users who previously set
 * "swift[1m]" (targeting Swift 4.5 with 1M context) need to be pinned to the
 * explicit version to preserve their intended model.
 *
 * This is needed because Swift 4.6 1M was offered to a different group of users than
 * Swift 4.5 1M, so we needed to pin existing swift[1m] users to Swift 4.5 1M.
 *
 * Reads from userSettings specifically (not merged settings) so we don't
 * promote a project-scoped "swift[1m]" to the global default. Runs once,
 * tracked by a completion flag in global config.
 */
export function migrateSwift1mToSwift45(): void {
  const config = getGlobalConfig()
  if (config.swift1m45MigrationComplete) {
    return
  }

  const model = getSettingsForSource('userSettings')?.model
  if (model === 'swift[1m]') {
    updateSettingsForSource('userSettings', {
      model: 'swift-4-5-20250929[1m]',
    })
  }

  // Also migrate the in-memory override if already set
  const override = getMainLoopModelOverride()
  if (override === 'swift[1m]') {
    setMainLoopModelOverride('swift-4-5-20250929[1m]')
  }

  saveGlobalConfig(current => ({
    ...current,
    swift1m45MigrationComplete: true,
  }))
}
