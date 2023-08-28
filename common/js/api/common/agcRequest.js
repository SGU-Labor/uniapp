import Config from '@/common/js/config'
import agconnect from '@agconnect/api'
import { decode } from 'querystring';
const {
	AGCFunctionException
} = require('@agconnect/function');
const {
	AGCError
} = require('@agconnect/instance');

//初始化AGC
agconnect.instance().configInstance(Config.agConnectConfig);

export default {
	//华为云函数调用接口
	async agcRequest(config) {
		//提示加载中
		uni.showLoading({
			title: "数据加载中..."
		})
		return new Promise(function(resolve, reject) {
			//设置请求方法名
			let functionCallable = agconnect.function().wrap(config.url);
			//设置超时时间
			functionCallable.timeout = 3000;
			//发送请求
			functionCallable.call(config.data).then(res => {
				resolve(res.responseBody)
			}).catch(error => {
				//运行云函数失败
				if (error instanceof AGCFunctionException || error instanceof AGCError) {
					// 根据错误码进行处理
					uni.showModal({
						title: "请求失败",
						content: "华为云函数调用失败",
						showCancel: false
					});
				}
			}).finally(() => {
				// 关闭提示
				uni.hideLoading();
			});
		})
	}
}