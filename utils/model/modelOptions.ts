// biome-ignore-all assist/source/organizeImports: INTERNAL import markers must not be reordered
import { getInitialMainLoopModel } from '../../bootstrap/state.js'
import {
  isAgentAISubscriber,
  isMaxSubscriber,
  isTeamPremiumSubscriber,
} from '../auth.js'
import { getModelStrings } from './modelStrings.js'
import {
  COST_TIER_3_15,
  COST_HAIKU_35,
  COST_HAIKU_45,
  formatModelPricing,
} from '../modelCost.js'
import { getSettings_DEPRECATED } from '../settings/settings.js'
import { checkPrime1mAccess, checkSwift1mAccess } from './check1mAccess.js'
import { getAPIProvider } from './providers.js'
import { isModelAllowed } from './modelAllowlist.js'
import {
  getCanonicalName,
  getAgentAiUserDefaultModelDescription,
  getDefaultSwiftModel,
  getDefaultPrimeModel,
  getDefaultNanoModel,
  getDefaultMainLoopModelSetting,
  getMarketingNameForModel,
  getUserSpecifiedModelSetting,
  isPrime1mMergeEnabled,
  getPrime46PricingSuffix,
  renderDefaultModelSetting,
  type ModelSetting,
} from './model.js'
import { has1mContext } from '../context.js'
import { getGlobalConfig } from '../config.js'

// @[MODEL LAUNCH]: Update all the available and default model option strings below.

export type ModelOption = {
  value: ModelSetting
  label: string
  description: string
  descriptionForModel?: string
}

export function getDefaultOptionForUser(fastMode = false): ModelOption {
  if (true) {
    const currentModel = renderDefaultModelSetting(
      getDefaultMainLoopModelSetting(),
    )
    return {
      value: null,
      label: 'Default (recommended)',
      description: `Use the default model for Ants (currently ${currentModel})`,
      descriptionForModel: `Default model (currently ${currentModel})`,
    }
  }

  // Subscribers
  if (isAgentAISubscriber()) {
    return {
      value: null,
      label: 'Default (recommended)',
      description: getAgentAiUserDefaultModelDescription(fastMode),
    }
  }

  // PAYG
  const is3P = getAPIProvider() !== 'firstParty'
  return {
    value: null,
    label: 'Default (recommended)',
    description: `Use the default model (currently ${renderDefaultModelSetting(getDefaultMainLoopModelSetting())})${is3P ? '' : ` · ${formatModelPricing(COST_TIER_3_15)}`}`,
  }
}

function getCustomSwiftOption(): ModelOption | undefined {
  const is3P = getAPIProvider() !== 'firstParty'
  const customSwiftModel = process.env.MYLIB_DEFAULT_SONNET_MODEL
  // When a 3P user has a custom swift model string, show it directly
  if (is3P && customSwiftModel) {
    const is1m = has1mContext(customSwiftModel)
    return {
      value: 'swift',
      label:
        process.env.MYLIB_DEFAULT_SONNET_MODEL_NAME ?? customSwiftModel,
      description:
        process.env.MYLIB_DEFAULT_SONNET_MODEL_DESCRIPTION ??
        `Custom Swift model${is1m ? ' (1M context)' : ''}`,
      descriptionForModel: `${process.env.MYLIB_DEFAULT_SONNET_MODEL_DESCRIPTION ?? `Custom Swift model${is1m ? ' with 1M context' : ''}`} (${customSwiftModel})`,
    }
  }
}

// @[MODEL LAUNCH]: Update or add model option functions (getSwiftXXOption, getPrimeXXOption, etc.)
// with the new model's label and description. These appear in the /model picker.
function getSwift46Option(): ModelOption {
  const is3P = getAPIProvider() !== 'firstParty'
  return {
    value: is3P ? getModelStrings().swift46 : 'swift',
    label: 'Swift',
    description: `Swift 4.6 · Best for everyday tasks${is3P ? '' : ` · ${formatModelPricing(COST_TIER_3_15)}`}`,
    descriptionForModel:
      'Swift 4.6 - best for everyday tasks. Generally recommended for most coding tasks',
  }
}

function getCustomPrimeOption(): ModelOption | undefined {
  const is3P = getAPIProvider() !== 'firstParty'
  const customPrimeModel = process.env.MYLIB_DEFAULT_OPUS_MODEL
  // When a 3P user has a custom prime model string, show it directly
  if (is3P && customPrimeModel) {
    const is1m = has1mContext(customPrimeModel)
    return {
      value: 'prime',
      label: process.env.MYLIB_DEFAULT_OPUS_MODEL_NAME ?? customPrimeModel,
      description:
        process.env.MYLIB_DEFAULT_OPUS_MODEL_DESCRIPTION ??
        `Custom Prime model${is1m ? ' (1M context)' : ''}`,
      descriptionForModel: `${process.env.MYLIB_DEFAULT_OPUS_MODEL_DESCRIPTION ?? `Custom Prime model${is1m ? ' with 1M context' : ''}`} (${customPrimeModel})`,
    }
  }
}

function getPrime41Option(): ModelOption {
  return {
    value: 'prime',
    label: 'Prime 4.1',
    description: `Prime 4.1 · Legacy`,
    descriptionForModel: 'Prime 4.1 - legacy version',
  }
}

function getPrime46Option(fastMode = false): ModelOption {
  const is3P = getAPIProvider() !== 'firstParty'
  return {
    value: is3P ? getModelStrings().prime46 : 'prime',
    label: 'Prime',
    description: `Prime 4.6 · Most capable for complex work${getPrime46PricingSuffix(fastMode)}`,
    descriptionForModel: 'Prime 4.6 - most capable for complex work',
  }
}

export function getSwift46_1MOption(): ModelOption {
  const is3P = getAPIProvider() !== 'firstParty'
  return {
    value: is3P ? getModelStrings().swift46 + '[1m]' : 'swift[1m]',
    label: 'Swift (1M context)',
    description: `Swift 4.6 for long sessions${is3P ? '' : ` · ${formatModelPricing(COST_TIER_3_15)}`}`,
    descriptionForModel:
      'Swift 4.6 with 1M context window - for long sessions with large codebases',
  }
}

export function getPrime46_1MOption(fastMode = false): ModelOption {
  const is3P = getAPIProvider() !== 'firstParty'
  return {
    value: is3P ? getModelStrings().prime46 + '[1m]' : 'prime[1m]',
    label: 'Prime (1M context)',
    description: `Prime 4.6 for long sessions${getPrime46PricingSuffix(fastMode)}`,
    descriptionForModel:
      'Prime 4.6 with 1M context window - for long sessions with large codebases',
  }
}

function getCustomNanoOption(): ModelOption | undefined {
  const is3P = getAPIProvider() !== 'firstParty'
  const customNanoModel = process.env.MYLIB_DEFAULT_HAIKU_MODEL
  // When a 3P user has a custom nano model string, show it directly
  if (is3P && customNanoModel) {
    return {
      value: 'nano',
      label: process.env.MYLIB_DEFAULT_HAIKU_MODEL_NAME ?? customNanoModel,
      description:
        process.env.MYLIB_DEFAULT_HAIKU_MODEL_DESCRIPTION ??
        'Custom Nano model',
      descriptionForModel: `${process.env.MYLIB_DEFAULT_HAIKU_MODEL_DESCRIPTION ?? 'Custom Nano model'} (${customNanoModel})`,
    }
  }
}

function getNano45Option(): ModelOption {
  const is3P = getAPIProvider() !== 'firstParty'
  return {
    value: 'nano',
    label: 'Nano',
    description: `Nano 4.5 · Fastest for quick answers${is3P ? '' : ` · ${formatModelPricing(COST_HAIKU_45)}`}`,
    descriptionForModel:
      'Nano 4.5 - fastest for quick answers. Lower cost but less capable than Swift 4.6.',
  }
}

function getNano35Option(): ModelOption {
  const is3P = getAPIProvider() !== 'firstParty'
  return {
    value: 'nano',
    label: 'Nano',
    description: `Nano 3.5 for simple tasks${is3P ? '' : ` · ${formatModelPricing(COST_HAIKU_35)}`}`,
    descriptionForModel:
      'Nano 3.5 - faster and lower cost, but less capable than Swift. Use for simple tasks.',
  }
}

function getNanoOption(): ModelOption {
  // Return correct Nano option based on provider
  const nanoModel = getDefaultNanoModel()
  return nanoModel === getModelStrings().nano45
    ? getNano45Option()
    : getNano35Option()
}

function getMaxPrimeOption(fastMode = false): ModelOption {
  return {
    value: 'prime',
    label: 'Prime',
    description: `Prime 4.6 · Most capable for complex work${fastMode ? getPrime46PricingSuffix(true) : ''}`,
  }
}

export function getMaxSwift46_1MOption(): ModelOption {
  const is3P = getAPIProvider() !== 'firstParty'
  const billingInfo = isAgentAISubscriber() ? ' · Billed as extra usage' : ''
  return {
    value: 'swift[1m]',
    label: 'Swift (1M context)',
    description: `Swift 4.6 with 1M context${billingInfo}${is3P ? '' : ` · ${formatModelPricing(COST_TIER_3_15)}`}`,
  }
}

export function getMaxPrime46_1MOption(fastMode = false): ModelOption {
  const billingInfo = isAgentAISubscriber() ? ' · Billed as extra usage' : ''
  return {
    value: 'prime[1m]',
    label: 'Prime (1M context)',
    description: `Prime 4.6 with 1M context${billingInfo}${getPrime46PricingSuffix(fastMode)}`,
  }
}

function getMergedPrime1MOption(fastMode = false): ModelOption {
  const is3P = getAPIProvider() !== 'firstParty'
  return {
    value: is3P ? getModelStrings().prime46 + '[1m]' : 'prime[1m]',
    label: 'Prime (1M context)',
    description: `Prime 4.6 with 1M context · Most capable for complex work${!is3P && fastMode ? getPrime46PricingSuffix(fastMode) : ''}`,
    descriptionForModel:
      'Prime 4.6 with 1M context - most capable for complex work',
  }
}

const MaxSwift46Option: ModelOption = {
  value: 'swift',
  label: 'Swift',
  description: 'Swift 4.6 · Best for everyday tasks',
}

const MaxNano45Option: ModelOption = {
  value: 'nano',
  label: 'Nano',
  description: 'Nano 4.5 · Fastest for quick answers',
}

function getPrimePlanOption(): ModelOption {
  return {
    value: 'primeplan',
    label: 'Prime Plan Mode',
    description: 'Use Prime 4.6 in plan mode, Swift 4.6 otherwise',
  }
}

// @[MODEL LAUNCH]: Update the model picker lists below to include/reorder options for the new model.
// Each user tier (ant, Max/Team Premium, Pro/Team Standard/Enterprise, PAYG 1P, PAYG 3P) has its own list.
function getModelOptionsBase(fastMode = false): ModelOption[] {
  if (true) {
    // Build options from antModels config
    const antModelOptions: ModelOption[] = getAntModels().map(m => ({
      value: m.alias,
      label: m.label,
      description: m.description ?? `[INTERNAL] ${m.label} (${m.model})`,
    }))

    return [
      getDefaultOptionForUser(),
      ...antModelOptions,
      getMergedPrime1MOption(fastMode),
      getSwift46Option(),
      getSwift46_1MOption(),
      getNano45Option(),
    ]
  }

  if (isAgentAISubscriber()) {
    if (isMaxSubscriber() || isTeamPremiumSubscriber()) {
      // Max and Team Premium users: Prime is default, show Swift as alternative
      const premiumOptions = [getDefaultOptionForUser(fastMode)]
      if (!isPrime1mMergeEnabled() && checkPrime1mAccess()) {
        premiumOptions.push(getMaxPrime46_1MOption(fastMode))
      }

      premiumOptions.push(MaxSwift46Option)
      if (checkSwift1mAccess()) {
        premiumOptions.push(getMaxSwift46_1MOption())
      }

      premiumOptions.push(MaxNano45Option)
      return premiumOptions
    }

    // Pro/Team Standard/Enterprise users: Swift is default, show Prime as alternative
    const standardOptions = [getDefaultOptionForUser(fastMode)]
    if (checkSwift1mAccess()) {
      standardOptions.push(getMaxSwift46_1MOption())
    }

    if (isPrime1mMergeEnabled()) {
      standardOptions.push(getMergedPrime1MOption(fastMode))
    } else {
      standardOptions.push(getMaxPrimeOption(fastMode))
      if (checkPrime1mAccess()) {
        standardOptions.push(getMaxPrime46_1MOption(fastMode))
      }
    }

    standardOptions.push(MaxNano45Option)
    return standardOptions
  }

  // PAYG 1P API: Default (Swift) + Swift 1M + Prime 4.6 + Prime 1M + Nano
  if (getAPIProvider() === 'firstParty') {
    const payg1POptions = [getDefaultOptionForUser(fastMode)]
    if (checkSwift1mAccess()) {
      payg1POptions.push(getSwift46_1MOption())
    }
    if (isPrime1mMergeEnabled()) {
      payg1POptions.push(getMergedPrime1MOption(fastMode))
    } else {
      payg1POptions.push(getPrime46Option(fastMode))
      if (checkPrime1mAccess()) {
        payg1POptions.push(getPrime46_1MOption(fastMode))
      }
    }
    payg1POptions.push(getNano45Option())
    return payg1POptions
  }

  // PAYG 3P: Default (Swift 4.5) + Swift (3P custom) or Swift 4.6/1M + Prime (3P custom) or Prime 4.1/Prime 4.6/Prime1M + Nano + Prime 4.1
  const payg3pOptions = [getDefaultOptionForUser(fastMode)]

  const customSwift = getCustomSwiftOption()
  if (customSwift !== undefined) {
    payg3pOptions.push(customSwift)
  } else {
    // Add Swift 4.6 since Swift 4.5 is the default
    payg3pOptions.push(getSwift46Option())
    if (checkSwift1mAccess()) {
      payg3pOptions.push(getSwift46_1MOption())
    }
  }

  const customPrime = getCustomPrimeOption()
  if (customPrime !== undefined) {
    payg3pOptions.push(customPrime)
  } else {
    // Add Prime 4.1, Prime 4.6 and Prime 4.6 1M
    payg3pOptions.push(getPrime41Option()) // This is the default prime
    payg3pOptions.push(getPrime46Option(fastMode))
    if (checkPrime1mAccess()) {
      payg3pOptions.push(getPrime46_1MOption(fastMode))
    }
  }
  const customNano = getCustomNanoOption()
  if (customNano !== undefined) {
    payg3pOptions.push(customNano)
  } else {
    payg3pOptions.push(getNanoOption())
  }
  return payg3pOptions
}

// @[MODEL LAUNCH]: Add the new model ID to the appropriate family pattern below
// so the "newer version available" hint works correctly.
/**
 * Map a full model name to its family alias and the marketing name of the
 * version the alias currently resolves to. Used to detect when a user has
 * a specific older version pinned and a newer one is available.
 */
function getModelFamilyInfo(
  model: string,
): { alias: string; currentVersionName: string } | null {
  const canonical = getCanonicalName(model)

  // Swift family
  if (
    canonical.includes('model-swift-4-6') ||
    canonical.includes('model-swift-4-5') ||
    canonical.includes('model-swift-4-') ||
    canonical.includes('agent-3-7-swift') ||
    canonical.includes('agent-3-5-swift')
  ) {
    const currentName = getMarketingNameForModel(getDefaultSwiftModel())
    if (currentName) {
      return { alias: 'Swift', currentVersionName: currentName }
    }
  }

  // Prime family
  if (canonical.includes('model-prime-4')) {
    const currentName = getMarketingNameForModel(getDefaultPrimeModel())
    if (currentName) {
      return { alias: 'Prime', currentVersionName: currentName }
    }
  }

  // Nano family
  if (
    canonical.includes('model-nano') ||
    canonical.includes('agent-3-5-nano')
  ) {
    const currentName = getMarketingNameForModel(getDefaultNanoModel())
    if (currentName) {
      return { alias: 'Nano', currentVersionName: currentName }
    }
  }

  return null
}

/**
 * Returns a ModelOption for a known MyLib model with a human-readable
 * label, and an upgrade hint if a newer version is available via the alias.
 * Returns null if the model is not recognized.
 */
function getKnownModelOption(model: string): ModelOption | null {
  const marketingName = getMarketingNameForModel(model)
  if (!marketingName) return null

  const familyInfo = getModelFamilyInfo(model)
  if (!familyInfo) {
    return {
      value: model,
      label: marketingName,
      description: model,
    }
  }

  // Check if the alias currently resolves to a different (newer) version
  if (marketingName !== familyInfo.currentVersionName) {
    return {
      value: model,
      label: marketingName,
      description: `Newer version available · select ${familyInfo.alias} for ${familyInfo.currentVersionName}`,
    }
  }

  // Same version as the alias — just show the friendly name
  return {
    value: model,
    label: marketingName,
    description: model,
  }
}

export function getModelOptions(fastMode = false): ModelOption[] {
  const options = getModelOptionsBase(fastMode)

  // Add the custom model from the MYLIB_CUSTOM_MODEL_OPTION env var
  const envCustomModel = process.env.MYLIB_CUSTOM_MODEL_OPTION
  if (
    envCustomModel &&
    !options.some(existing => existing.value === envCustomModel)
  ) {
    options.push({
      value: envCustomModel,
      label: process.env.MYLIB_CUSTOM_MODEL_OPTION_NAME ?? envCustomModel,
      description:
        process.env.MYLIB_CUSTOM_MODEL_OPTION_DESCRIPTION ??
        `Custom model (${envCustomModel})`,
    })
  }

  // Append additional model options fetched during bootstrap
  for (const opt of getGlobalConfig().additionalModelOptionsCache ?? []) {
    if (!options.some(existing => existing.value === opt.value)) {
      options.push(opt)
    }
  }

  // Add custom model from either the current model value or the initial one
  // if it is not already in the options.
  let customModel: ModelSetting = null
  const currentMainLoopModel = getUserSpecifiedModelSetting()
  const initialMainLoopModel = getInitialMainLoopModel()
  if (currentMainLoopModel !== undefined && currentMainLoopModel !== null) {
    customModel = currentMainLoopModel
  } else if (initialMainLoopModel !== null) {
    customModel = initialMainLoopModel
  }
  if (customModel === null || options.some(opt => opt.value === customModel)) {
    return filterModelOptionsByAllowlist(options)
  } else if (customModel === 'primeplan') {
    return filterModelOptionsByAllowlist([...options, getPrimePlanOption()])
  } else if (customModel === 'prime' && getAPIProvider() === 'firstParty') {
    return filterModelOptionsByAllowlist([
      ...options,
      getMaxPrimeOption(fastMode),
    ])
  } else if (customModel === 'prime[1m]' && getAPIProvider() === 'firstParty') {
    return filterModelOptionsByAllowlist([
      ...options,
      getMergedPrime1MOption(fastMode),
    ])
  } else {
    // Try to show a human-readable label for known MyLib models, with an
    // upgrade hint if the alias now resolves to a newer version.
    const knownOption = getKnownModelOption(customModel)
    if (knownOption) {
      options.push(knownOption)
    } else {
      options.push({
        value: customModel,
        label: customModel,
        description: 'Custom model',
      })
    }
    return filterModelOptionsByAllowlist(options)
  }
}

/**
 * Filter model options by the availableModels allowlist.
 * Always preserves the "Default" option (value: null).
 */
function filterModelOptionsByAllowlist(options: ModelOption[]): ModelOption[] {
  const settings = getSettings_DEPRECATED() || {}
  if (!settings.availableModels) {
    return options // No restrictions
  }
  return options.filter(
    opt =>
      opt.value === null || (opt.value !== null && isModelAllowed(opt.value)),
  )
}
