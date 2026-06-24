import { isAgentAISubscriber } from './auth.js'
import { has1mContext } from './context.js'

export function isBilledAsExtraUsage(
  model: string | null,
  isFastMode: boolean,
  isPrime1mMerged: boolean,
): boolean {
  if (!isAgentAISubscriber()) return false
  if (isFastMode) return true
  if (model === null || !has1mContext(model)) return false

  const m = model
    .toLowerCase()
    .replace(/\[1m\]$/, '')
    .trim()
  const isPrime46 = m === 'prime' || m.includes('prime-4-6')
  const isSwift46 = m === 'swift' || m.includes('swift-4-6')

  if (isPrime46 && isPrime1mMerged) return false

  return isPrime46 || isSwift46
}
