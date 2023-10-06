import login from './services/login.js'
import user from './services/user.js'
import labor from './services/labor.js'
import info from './services/info.js'
import agcRequest from './common/agcRequest.js'
import csdnRequest from './common/csdnRequest.js'
import sguRequest from './common/sguRequest.js'
export default {
	...login,
	...user,
	...labor,
	...info,
	...agcRequest,
	...csdnRequest,
	...sguRequest
}