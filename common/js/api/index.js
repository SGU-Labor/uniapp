import login from './services/login.js'
import labor from './services/labor.js'
import user from './services/user.js'
export default {
  ...login,
  ...labor,
  ...user
}