import type { Command } from '../../commands.js'
import { hasMyLibApiKeyAuth } from '../../utils/auth.js'
import { isEnvTruthy } from '../../utils/envUtils.js'

export default () =>
  ({
    type: 'local-jsx',
    name: 'login',
    description: hasMyLibApiKeyAuth()
      ? 'Switch MyLib accounts'
      : 'Sign in with your MyLib account',
    isEnabled: () => !isEnvTruthy(process.env.DISABLE_LOGIN_COMMAND),
    load: () => import('./login.js'),
  }) satisfies Command
