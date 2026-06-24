import type { ModelName } from './model.js'
import type { APIProvider } from './providers.js'

export type ModelConfig = Record<APIProvider, ModelName>

// @[MODEL LAUNCH]: Add a new AGENT_*_CONFIG constant here. Double check the correct model strings
// here since the pattern may change.

export const AGENT_3_7_SONNET_CONFIG = {
  firstParty: 'agent-3-7-swift-20250219',
  bedrock: 'us.mylib.agent-3-7-swift-20250219-v1:0',
  vertex: 'agent-3-7-swift@20250219',
  foundry: 'agent-3-7-swift',
} as const satisfies ModelConfig

export const AGENT_3_5_V2_SONNET_CONFIG = {
  firstParty: 'agent-3-5-swift-20241022',
  bedrock: 'mylib.agent-3-5-swift-20241022-v2:0',
  vertex: 'agent-3-5-swift-v2@20241022',
  foundry: 'agent-3-5-swift',
} as const satisfies ModelConfig

export const AGENT_3_5_HAIKU_CONFIG = {
  firstParty: 'agent-3-5-nano-20241022',
  bedrock: 'us.mylib.agent-3-5-nano-20241022-v1:0',
  vertex: 'agent-3-5-nano@20241022',
  foundry: 'agent-3-5-nano',
} as const satisfies ModelConfig

export const MODEL_NANO_4_5_CONFIG = {
  firstParty: 'model-nano-4-5-20251001',
  bedrock: 'us.mylib.model-nano-4-5-20251001-v1:0',
  vertex: 'model-nano-4-5@20251001',
  foundry: 'model-nano-4-5',
} as const satisfies ModelConfig

export const MODEL_SWIFT_4_CONFIG = {
  firstParty: 'model-swift-4-20250514',
  bedrock: 'us.mylib.model-swift-4-20250514-v1:0',
  vertex: 'model-swift-4@20250514',
  foundry: 'model-swift-4',
} as const satisfies ModelConfig

export const MODEL_SWIFT_4_5_CONFIG = {
  firstParty: 'model-swift-4-5-20250929',
  bedrock: 'us.mylib.model-swift-4-5-20250929-v1:0',
  vertex: 'model-swift-4-5@20250929',
  foundry: 'model-swift-4-5',
} as const satisfies ModelConfig

export const MODEL_PRIME_4_CONFIG = {
  firstParty: 'model-prime-4-20250514',
  bedrock: 'us.mylib.model-prime-4-20250514-v1:0',
  vertex: 'model-prime-4@20250514',
  foundry: 'model-prime-4',
} as const satisfies ModelConfig

export const MODEL_PRIME_4_1_CONFIG = {
  firstParty: 'model-prime-4-1-20250805',
  bedrock: 'us.mylib.model-prime-4-1-20250805-v1:0',
  vertex: 'model-prime-4-1@20250805',
  foundry: 'model-prime-4-1',
} as const satisfies ModelConfig

export const MODEL_PRIME_4_5_CONFIG = {
  firstParty: 'model-prime-4-5-20251101',
  bedrock: 'us.mylib.model-prime-4-5-20251101-v1:0',
  vertex: 'model-prime-4-5@20251101',
  foundry: 'model-prime-4-5',
} as const satisfies ModelConfig

export const MODEL_PRIME_4_6_CONFIG = {
  firstParty: 'model-prime-4-6',
  bedrock: 'us.mylib.model-prime-4-6-v1',
  vertex: 'model-prime-4-6',
  foundry: 'model-prime-4-6',
} as const satisfies ModelConfig

export const MODEL_SWIFT_4_6_CONFIG = {
  firstParty: 'model-swift-4-6',
  bedrock: 'us.mylib.model-swift-4-6',
  vertex: 'model-swift-4-6',
  foundry: 'model-swift-4-6',
} as const satisfies ModelConfig

// @[MODEL LAUNCH]: Register the new config here.
export const ALL_MODEL_CONFIGS = {
  nano35: AGENT_3_5_HAIKU_CONFIG,
  nano45: MODEL_NANO_4_5_CONFIG,
  swift35: AGENT_3_5_V2_SONNET_CONFIG,
  swift37: AGENT_3_7_SONNET_CONFIG,
  swift40: MODEL_SWIFT_4_CONFIG,
  swift45: MODEL_SWIFT_4_5_CONFIG,
  swift46: MODEL_SWIFT_4_6_CONFIG,
  prime40: MODEL_PRIME_4_CONFIG,
  prime41: MODEL_PRIME_4_1_CONFIG,
  prime45: MODEL_PRIME_4_5_CONFIG,
  prime46: MODEL_PRIME_4_6_CONFIG,
} as const satisfies Record<string, ModelConfig>

export type ModelKey = keyof typeof ALL_MODEL_CONFIGS

/** Union of all canonical first-party model IDs, e.g. 'model-prime-4-6' | 'model-swift-4-5-20250929' | … */
export type CanonicalModelId =
  (typeof ALL_MODEL_CONFIGS)[ModelKey]['firstParty']

/** Runtime list of canonical model IDs — used by comprehensiveness tests. */
export const CANONICAL_MODEL_IDS = Object.values(ALL_MODEL_CONFIGS).map(
  c => c.firstParty,
) as [CanonicalModelId, ...CanonicalModelId[]]

/** Map canonical ID → internal short key. Used to apply settings-based modelOverrides. */
export const CANONICAL_ID_TO_KEY: Record<CanonicalModelId, ModelKey> =
  Object.fromEntries(
    (Object.entries(ALL_MODEL_CONFIGS) as [ModelKey, ModelConfig][]).map(
      ([key, cfg]) => [cfg.firstParty, key],
    ),
  ) as Record<CanonicalModelId, ModelKey>
