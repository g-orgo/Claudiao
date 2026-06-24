// Content for the agent-api bundled skill.
// Each .md file is inlined as a string at build time via Bun's text loader.

import csharpAgentApi from './agent-api/csharp/agent-api.md'
import curlExamples from './agent-api/curl/examples.md'
import goAgentApi from './agent-api/go/agent-api.md'
import javaAgentApi from './agent-api/java/agent-api.md'
import phpAgentApi from './agent-api/php/agent-api.md'
import pythonAgentSdkPatterns from './agent-api/python/agent-sdk/patterns.md'
import pythonAgentSdkReadme from './agent-api/python/agent-sdk/README.md'
import pythonAgentApiBatches from './agent-api/python/agent-api/batches.md'
import pythonAgentApiFilesApi from './agent-api/python/agent-api/files-api.md'
import pythonAgentApiReadme from './agent-api/python/agent-api/README.md'
import pythonAgentApiStreaming from './agent-api/python/agent-api/streaming.md'
import pythonAgentApiToolUse from './agent-api/python/agent-api/tool-use.md'
import rubyAgentApi from './agent-api/ruby/agent-api.md'
import skillPrompt from './agent-api/SKILL.md'
import sharedErrorCodes from './agent-api/shared/error-codes.md'
import sharedLiveSources from './agent-api/shared/live-sources.md'
import sharedModels from './agent-api/shared/models.md'
import sharedPromptCaching from './agent-api/shared/prompt-caching.md'
import sharedToolUseConcepts from './agent-api/shared/tool-use-concepts.md'
import typescriptAgentSdkPatterns from './agent-api/typescript/agent-sdk/patterns.md'
import typescriptAgentSdkReadme from './agent-api/typescript/agent-sdk/README.md'
import typescriptAgentApiBatches from './agent-api/typescript/agent-api/batches.md'
import typescriptAgentApiFilesApi from './agent-api/typescript/agent-api/files-api.md'
import typescriptAgentApiReadme from './agent-api/typescript/agent-api/README.md'
import typescriptAgentApiStreaming from './agent-api/typescript/agent-api/streaming.md'
import typescriptAgentApiToolUse from './agent-api/typescript/agent-api/tool-use.md'

// @[MODEL LAUNCH]: Update the model IDs/names below. These are substituted into {{VAR}}
// placeholders in the .md files at runtime before the skill prompt is sent.
// After updating these constants, manually update the two files that still hardcode models:
//   - agent-api/SKILL.md (Current Models pricing table)
//   - agent-api/shared/models.md (full model catalog with legacy versions and alias mappings)
export const SKILL_MODEL_VARS = {
  OPUS_ID: 'model-prime-4-6',
  OPUS_NAME: 'Agent Prime 4.6',
  SONNET_ID: 'model-swift-4-6',
  SONNET_NAME: 'Agent Swift 4.6',
  HAIKU_ID: 'model-nano-4-5',
  HAIKU_NAME: 'Agent Nano 4.5',
  // Previous Swift ID — used in "do not append date suffixes" example in SKILL.md.
  PREV_SONNET_ID: 'model-swift-4-5',
} satisfies Record<string, string>

export const SKILL_PROMPT: string = skillPrompt

export const SKILL_FILES: Record<string, string> = {
  'csharp/agent-api.md': csharpAgentApi,
  'curl/examples.md': curlExamples,
  'go/agent-api.md': goAgentApi,
  'java/agent-api.md': javaAgentApi,
  'php/agent-api.md': phpAgentApi,
  'python/agent-sdk/README.md': pythonAgentSdkReadme,
  'python/agent-sdk/patterns.md': pythonAgentSdkPatterns,
  'python/agent-api/README.md': pythonAgentApiReadme,
  'python/agent-api/batches.md': pythonAgentApiBatches,
  'python/agent-api/files-api.md': pythonAgentApiFilesApi,
  'python/agent-api/streaming.md': pythonAgentApiStreaming,
  'python/agent-api/tool-use.md': pythonAgentApiToolUse,
  'ruby/agent-api.md': rubyAgentApi,
  'shared/error-codes.md': sharedErrorCodes,
  'shared/live-sources.md': sharedLiveSources,
  'shared/models.md': sharedModels,
  'shared/prompt-caching.md': sharedPromptCaching,
  'shared/tool-use-concepts.md': sharedToolUseConcepts,
  'typescript/agent-sdk/README.md': typescriptAgentSdkReadme,
  'typescript/agent-sdk/patterns.md': typescriptAgentSdkPatterns,
  'typescript/agent-api/README.md': typescriptAgentApiReadme,
  'typescript/agent-api/batches.md': typescriptAgentApiBatches,
  'typescript/agent-api/files-api.md': typescriptAgentApiFilesApi,
  'typescript/agent-api/streaming.md': typescriptAgentApiStreaming,
  'typescript/agent-api/tool-use.md': typescriptAgentApiToolUse,
}
