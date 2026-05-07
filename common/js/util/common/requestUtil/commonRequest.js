import Config from "@/common/js/config";
import Request from "@/common/js/util/common/request.js";

export default {
  // 普通请求，过滤请求详细信息，只取响应体
  async commonRequest(config) {
    let response = await Request.request(config);
    return response.data ? response.data : response;
  },
};
