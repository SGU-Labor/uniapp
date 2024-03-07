import tab from './common/tab'
import request from './common/request'
import aop from './common/aop'
import agcRequest from './common/requestUtil/agcRequest.js'
import agentRequest from './common/requestUtil/agentRequest.js'
import commonRequest from './common/requestUtil/commonRequest.js'
import apiFoxRequest from './common/expandRequest/apiFoxRequest.js'
import httpieRequest from './common/expandRequest/httpieRequest.js'
export default {
	...tab,
	...request,
	...aop,
	...agcRequest,
	...agentRequest,
	...commonRequest,
	...apiFoxRequest,
	...httpieRequest
}