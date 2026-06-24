import { formatTotalCost } from '../../cost-tracker.js'
import { currentLimits } from '../../services/agentAiLimits.js'
import type { LocalCommandCall } from '../../types/command.js'
import { isAgentAISubscriber } from '../../utils/auth.js'

export const call: LocalCommandCall = async () => {
  if (isAgentAISubscriber()) {
    let value: string

    if (currentLimits.isUsingOverage) {
      value =
        'You are currently using your overages to power your AI Coding Tool usage. We will automatically switch you back to your subscription rate limits when they reset'
    } else {
      value =
        'You are currently using your subscription to power your AI Coding Tool usage'
    }

    if (true) {
      value += `\n\n[INTERNAL] Showing cost anyway:\n ${formatTotalCost()}`
    }
    return { type: 'text', value }
  }
  return { type: 'text', value: formatTotalCost() }
}
