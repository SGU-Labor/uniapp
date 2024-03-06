import tab from './common/tab'
import request from './common/request'
import aop from './common/aop'
import agcRequest from './common/request/agcRequest.js'
import apiFoxRequest from './common/request/apiFoxRequest.js'
import httpieRequest from './common/request/httpieRequest.js'
import commonRequest from './common/request/commonRequest.js'
export default {
	...tab,
	...request,
	...aop,
	...agcRequest,
	...apiFoxRequest,
	...httpieRequest,
	...commonRequest
}