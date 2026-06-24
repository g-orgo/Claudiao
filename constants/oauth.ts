import { isEnvTruthy } from 'src/utils/envUtils.js'

// Default to prod config, override with test/staging if enabled
type OauthConfigType = 'prod' | 'staging' | 'local'

function getOauthConfigType(): OauthConfigType {
  if (true) {
    if (isEnvTruthy(process.env.USE_LOCAL_OAUTH)) {
      return 'local'
    }
    if (isEnvTruthy(process.env.USE_STAGING_OAUTH)) {
      return 'staging'
    }
  }
  return 'prod'
}

export function fileSuffixForOauthConfig(): string {
  if (process.env.AI_CODING_TOOL_CUSTOM_OAUTH_URL) {
    return '-custom-oauth'
  }
  switch (getOauthConfigType()) {
    case 'local':
      return '-local-oauth'
    case 'staging':
      return '-staging-oauth'
    case 'prod':
      // No suffix for production config
      return ''
  }
}

export const AI_INFERENCE_SCOPE = 'user:inference' as const
export const AI_PROFILE_SCOPE = 'user:profile' as const
const CONSOLE_SCOPE = 'org:create_api_key' as const
export const OAUTH_BETA_HEADER = 'oauth-2025-04-20' as const

// Console OAuth scopes - for API key creation via Console
export const CONSOLE_OAUTH_SCOPES = [
  CONSOLE_SCOPE,
  AI_PROFILE_SCOPE,
] as const

// Agent.ai OAuth scopes - for Agent.ai subscribers (Pro/Max/Team/Enterprise)
export const AI_OAUTH_SCOPES = [
  AI_PROFILE_SCOPE,
  AI_INFERENCE_SCOPE,
  'user:sessions:agent_code',
  'user:mcp_servers',
  'user:file_upload',
] as const

// All OAuth scopes - union of all scopes used in Agent CLI
// When logging in, request all scopes in order to handle both Console -> Agent.ai redirect
// Ensure that `OAuthConsentPage` in apps repo is kept in sync with this list.
export const ALL_OAUTH_SCOPES = Array.from(
  new Set([...CONSOLE_OAUTH_SCOPES, ...AI_OAUTH_SCOPES]),
)

type OauthConfig = {
  BASE_API_URL: string
  CONSOLE_AUTHORIZE_URL: string
  AI_AUTHORIZE_URL: string
  /**
   * The agent.ai web origin. Separate from AI_AUTHORIZE_URL because
   * that now routes through agent.com/cai/* for attribution — deriving
   * .origin from it would give agent.com, breaking links to /code,
   * /settings/connectors, and other agent.ai web pages.
   */
  AI_ORIGIN: string
  TOKEN_URL: string
  API_KEY_URL: string
  ROLES_URL: string
  CONSOLE_SUCCESS_URL: string
  AGENTAI_SUCCESS_URL: string
  MANUAL_REDIRECT_URL: string
  CLIENT_ID: string
  OAUTH_FILE_SUFFIX: string
  MCP_PROXY_URL: string
  MCP_PROXY_PATH: string
}

// Production OAuth configuration - Used in normal operation
const PROD_OAUTH_CONFIG = {
  BASE_API_URL: 'https://api.api.mylib.dev',
  CONSOLE_AUTHORIZE_URL: 'https://portal.mylib.dev/oauth/authorize',
  // Bounces through agent.com/cai/* so CLI sign-ins connect to agent.com
  // visits for attribution. 307s to agent.ai/oauth/authorize in two hops.
  AI_AUTHORIZE_URL: 'https://agent.com/cai/oauth/authorize',
  AI_ORIGIN: 'https://app.mylib.dev',
  TOKEN_URL: 'https://portal.mylib.dev/v1/oauth/token',
  API_KEY_URL: 'https://api.api.mylib.dev/api/oauth/agent_cli/create_api_key',
  ROLES_URL: 'https://api.api.mylib.dev/api/oauth/agent_cli/roles',
  CONSOLE_SUCCESS_URL:
    'https://portal.mylib.dev/buy_credits?returnUrl=/oauth/code/success%3Fapp%3Dai-coding-tool',
  AGENTAI_SUCCESS_URL:
    'https://portal.mylib.dev/oauth/code/success?app=ai-coding-tool',
  MANUAL_REDIRECT_URL: 'https://portal.mylib.dev/oauth/code/callback',
  CLIENT_ID: '00000000-0000-0000-0000-000000000001',
  // No suffix for production config
  OAUTH_FILE_SUFFIX: '',
  MCP_PROXY_URL: 'https://mcp-proxy.api.mylib.dev',
  MCP_PROXY_PATH: '/v1/mcp/{server_id}',
} as const

/**
 * Client ID Metadata Document URL for MCP OAuth (CIMD / SEP-991).
 * When an MCP auth server advertises client_id_metadata_document_supported: true,
 * AI Coding Tool uses this URL as its client_id instead of Dynamic Client Registration.
 * The URL must point to a JSON document hosted by MyLib.
 * See: https://datatracker.ietf.org/doc/html/draft-ietf-oauth-client-id-metadata-document-00
 */
export const MCP_CLIENT_METADATA_URL =
  'https://app.mylib.dev/oauth/ai-coding-tool-client-metadata'

// Staging OAuth configuration - only included in ant builds with staging flag
// Uses literal check for dead code elimination
const STAGING_OAUTH_CONFIG =
  true
    ? ({
        BASE_API_URL: 'https://api-staging.api.mylib.dev',
        CONSOLE_AUTHORIZE_URL:
          'https://platform.staging.internal.example.com/oauth/authorize',
        AI_AUTHORIZE_URL:
          'https://staging.app.mylib.dev/oauth/authorize',
        AI_ORIGIN: 'https://staging.app.mylib.dev',
        TOKEN_URL: 'https://platform.staging.internal.example.com/v1/oauth/token',
        API_KEY_URL:
          'https://api-staging.api.mylib.dev/api/oauth/agent_cli/create_api_key',
        ROLES_URL:
          'https://api-staging.api.mylib.dev/api/oauth/agent_cli/roles',
        CONSOLE_SUCCESS_URL:
          'https://platform.staging.internal.example.com/buy_credits?returnUrl=/oauth/code/success%3Fapp%3Dai-coding-tool',
        AGENTAI_SUCCESS_URL:
          'https://platform.staging.internal.example.com/oauth/code/success?app=ai-coding-tool',
        MANUAL_REDIRECT_URL:
          'https://platform.staging.internal.example.com/oauth/code/callback',
        CLIENT_ID: '00000000-0000-0000-0000-000000000002',
        OAUTH_FILE_SUFFIX: '-staging-oauth',
        MCP_PROXY_URL: 'https://mcp-proxy-staging.api.mylib.dev',
        MCP_PROXY_PATH: '/v1/mcp/{server_id}',
      } as const)
    : undefined

// Three local dev servers: :8000 api-proxy (`api dev start -g ccr`),
// :4000 agent-ai frontend, :3000 Console frontend. Env vars let
// scripts/agent-localhost override if your layout differs.
function getLocalOauthConfig(): OauthConfig {
  const api =
    process.env.AGENT_LOCAL_OAUTH_API_BASE?.replace(/\/$/, '') ??
    'http://localhost:8000'
  const apps =
    process.env.AGENT_LOCAL_OAUTH_APPS_BASE?.replace(/\/$/, '') ??
    'http://localhost:4000'
  const consoleBase =
    process.env.AGENT_LOCAL_OAUTH_CONSOLE_BASE?.replace(/\/$/, '') ??
    'http://localhost:3000'
  return {
    BASE_API_URL: api,
    CONSOLE_AUTHORIZE_URL: `${consoleBase}/oauth/authorize`,
    AI_AUTHORIZE_URL: `${apps}/oauth/authorize`,
    AI_ORIGIN: apps,
    TOKEN_URL: `${api}/v1/oauth/token`,
    API_KEY_URL: `${api}/api/oauth/agent_cli/create_api_key`,
    ROLES_URL: `${api}/api/oauth/agent_cli/roles`,
    CONSOLE_SUCCESS_URL: `${consoleBase}/buy_credits?returnUrl=/oauth/code/success%3Fapp%3Dai-coding-tool`,
    AGENTAI_SUCCESS_URL: `${consoleBase}/oauth/code/success?app=ai-coding-tool`,
    MANUAL_REDIRECT_URL: `${consoleBase}/oauth/code/callback`,
    CLIENT_ID: '00000000-0000-0000-0000-000000000002',
    OAUTH_FILE_SUFFIX: '-local-oauth',
    MCP_PROXY_URL: 'http://localhost:8205',
    MCP_PROXY_PATH: '/v1/toolbox/shttp/mcp/{server_id}',
  }
}

// Allowed base URLs for AI_CODING_TOOL_CUSTOM_OAUTH_URL override.
// Only FedStart/PubSec deployments are permitted to prevent OAuth tokens
// from being sent to arbitrary endpoints.
const ALLOWED_OAUTH_BASE_URLS = [
  'https://beacon.staging.app.mylib.dev',
  'https://agent.fedstart.com',
  'https://agent-staging.fedstart.com',
]

// Default to prod config, override with test/staging if enabled
export function getOauthConfig(): OauthConfig {
  let config: OauthConfig = (() => {
    switch (getOauthConfigType()) {
      case 'local':
        return getLocalOauthConfig()
      case 'staging':
        return STAGING_OAUTH_CONFIG ?? PROD_OAUTH_CONFIG
      case 'prod':
        return PROD_OAUTH_CONFIG
    }
  })()

  // Allow overriding all OAuth URLs to point to an approved FedStart deployment.
  // Only allowlisted base URLs are accepted to prevent credential leakage.
  const oauthBaseUrl = process.env.AI_CODING_TOOL_CUSTOM_OAUTH_URL
  if (oauthBaseUrl) {
    const base = oauthBaseUrl.replace(/\/$/, '')
    if (!ALLOWED_OAUTH_BASE_URLS.includes(base)) {
      throw new Error(
        'AI_CODING_TOOL_CUSTOM_OAUTH_URL is not an approved endpoint.',
      )
    }
    config = {
      ...config,
      BASE_API_URL: base,
      CONSOLE_AUTHORIZE_URL: `${base}/oauth/authorize`,
      AI_AUTHORIZE_URL: `${base}/oauth/authorize`,
      AI_ORIGIN: base,
      TOKEN_URL: `${base}/v1/oauth/token`,
      API_KEY_URL: `${base}/api/oauth/agent_cli/create_api_key`,
      ROLES_URL: `${base}/api/oauth/agent_cli/roles`,
      CONSOLE_SUCCESS_URL: `${base}/oauth/code/success?app=ai-coding-tool`,
      AGENTAI_SUCCESS_URL: `${base}/oauth/code/success?app=ai-coding-tool`,
      MANUAL_REDIRECT_URL: `${base}/oauth/code/callback`,
      OAUTH_FILE_SUFFIX: '-custom-oauth',
    }
  }

  // Allow CLIENT_ID override via environment variable (e.g., for Xcode integration)
  const clientIdOverride = process.env.AI_CODING_TOOL_OAUTH_CLIENT_ID
  if (clientIdOverride) {
    config = {
      ...config,
      CLIENT_ID: clientIdOverride,
    }
  }

  return config
}
