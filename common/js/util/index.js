import Tab from "./common/tab";
import Aop from "./common/aop";
import AgcRequest from "./common/requestUtil/agcRequest.js";
import AgentRequest from "./common/requestUtil/agentRequest.js";
import CommonRequest from "./common/requestUtil/commonRequest.js";
export default {
  ...Tab,
  ...Aop,
  agcRequest: AgcRequest.agcRequest,
  agentRequest: AgentRequest.agentRequest,
  commonRequest: CommonRequest.commonRequest,
};
