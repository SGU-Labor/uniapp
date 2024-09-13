import apiFoxRequest from './apiFoxRequest.js'
import httpieRequest from './httpieRequest.js'
export default {
	expandRequest: {
		apifox: apiFoxRequest.request,
		httpie: httpieRequest.request,
	}
}