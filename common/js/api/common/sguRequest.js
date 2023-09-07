import Util from '@/common/js/util'

export default {
	//韶关学院微课堂请求接口
	async sguRequest(config) {
		//初始化请求url
		//H5端为解决跨域使用代理，无需加上域名
		// #ifdef H5
		config.url = "/bzb_njwhd" + config.url
		return Util.commonRequest(config)
		// #endif

		//微信端由于正式版不允许使用http，所以需要进行判断
		// #ifdef MP-WEIXIN
		config.url = "http://jwc.sgu.edu.cn:8001/bzb_njwhd" + config.url;
		const envVersion = uni.getAccountInfoSync().miniProgram.envVersion;
		if (envVersion === 'develop' || envVersion === 'trial') {
			// 体验版环境与开发版环境
			return Util.commonRequest(config)
		} else if (envVersion === 'release') {
			// 正式版环境
			return Util.apiFoxRequest(config)
		} else {
			// 无法确定环境
			return Util.commonRequest(config)
		}
		// #endif
	}
}