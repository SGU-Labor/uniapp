import user from './services/user.js'
import labor from './services/labor.js'
import sguRequest from './common/sguRequest.js'
import agcRequest from './common/agcRequest.js'
export default {
  ...user,
  ...labor,
  ...sguRequest,
  ...agcRequest
}