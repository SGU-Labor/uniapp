import apiFoxRequest from "./apiFoxRequest.js";
import httpieRequest from "./httpieRequest.js";
export default {
  apifox: apiFoxRequest.request,
  httpie: httpieRequest.request,
};
