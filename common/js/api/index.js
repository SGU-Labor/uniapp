import Gitee from "./services/gitee.js";
import Labor from "./services/labor.js";
import Login from "./services/login.js";
import Msg from "./services/msg.js";
import User from "./services/user.js";
import SguRequest from "./common/sguRequest.js";
export default {
  ...Gitee,
  ...Labor,
  ...Login,
  ...Msg,
  ...User,
  isTokenEffective: SguRequest.isTokenEffective,
  sguRequest: SguRequest.sguRequest,
};
