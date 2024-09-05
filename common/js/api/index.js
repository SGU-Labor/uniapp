import gitee from './services/gitee.js'
import labor from './services/labor.js'
import login from './services/login.js'
import msg from './services/msg.js'
import user from './services/user.js'
import sguRequest from './common/sguRequest.js'
export default {
	...gitee,
	...labor,
	...login,
	...msg,
	...user,
	...sguRequest
}