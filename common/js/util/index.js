import tab from './common/tab'
import request from './common/request'
import aop from './common/aop'
import agcRequest from './common/requestUtil/agcRequest.js'
import agentRequest from './common/requestUtil/agentRequest.js'
import commonRequest from './common/requestUtil/commonRequest.js'
import expandRequest from './common/expandRequest/index.js'
export default {
	...tab,
	...request,
	...aop,
	...agcRequest,
	...agentRequest,
	...commonRequest,
	...expandRequest
}