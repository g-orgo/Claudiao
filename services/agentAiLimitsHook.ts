import { useEffect, useState } from 'react'
import {
  type AgentAILimits,
  currentLimits,
  statusListeners,
} from './agentAiLimits.js'

export function useAgentAiLimits(): AgentAILimits {
  const [limits, setLimits] = useState<AgentAILimits>({ ...currentLimits })

  useEffect(() => {
    const listener = (newLimits: AgentAILimits) => {
      setLimits({ ...newLimits })
    }
    statusListeners.add(listener)

    return () => {
      statusListeners.delete(listener)
    }
  }, [])

  return limits
}
