import login from './services/login.js'
import user from './services/user.js'
import labor from './services/labor.js'
import notice from './services/notice.js'
import sguRequest from './common/sguRequest.js'
import agcRequest from './common/agcRequest.js'
export default {
	...login,
	...user,
	...labor,
	...notice,
	...sguRequest,
	...agcRequest
}