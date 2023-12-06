import labor from './services/labor.js'
import login from './services/login.js'
import msg from './services/msg.js'
import user from './services/user.js'
import gitee from './services/gitee.js'
import agcRequest from './common/agcRequest.js'
import sguRequest from './common/sguRequest.js'
export default {
	...labor,
	...login,
	...msg,
	...user,
	...gitee,
	...agcRequest,
	...sguRequest
}