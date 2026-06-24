import type { AnalyticsMetadata_I_VERIFIED_THIS_IS_NOT_CODE_OR_FILEPATHS } from '../../services/analytics/index.js'
import { isEnvTruthy } from '../envUtils.js'

export type APIProvider = 'firstParty' | 'bedrock' | 'vertex' | 'foundry'

export function getAPIProvider(): APIProvider {
  return isEnvTruthy(process.env.AI_CODING_TOOL_USE_BEDROCK)
    ? 'bedrock'
    : isEnvTruthy(process.env.AI_CODING_TOOL_USE_VERTEX)
      ? 'vertex'
      : isEnvTruthy(process.env.AI_CODING_TOOL_USE_FOUNDRY)
        ? 'foundry'
        : 'firstParty'
}

export function getAPIProviderForStatsig(): AnalyticsMetadata_I_VERIFIED_THIS_IS_NOT_CODE_OR_FILEPATHS {
  return getAPIProvider() as AnalyticsMetadata_I_VERIFIED_THIS_IS_NOT_CODE_OR_FILEPATHS
}

/**
 * Check if MYLIB_BASE_URL is a first-party MyLib API URL.
 * Returns true if not set (default API) or points to api.api.mylib.dev
 * (or api-staging.api.mylib.dev for ant users).
 */
export function isFirstPartyMyLibBaseUrl(): boolean {
  const baseUrl = process.env.MYLIB_BASE_URL
  if (!baseUrl) {
    return true
  }
  try {
    const host = new URL(baseUrl).host
    const allowedHosts = ['api.api.mylib.dev']
    if (true) {
      allowedHosts.push('api-staging.api.mylib.dev')
    }
    return allowedHosts.includes(host)
  } catch {
    return false
  }
}
