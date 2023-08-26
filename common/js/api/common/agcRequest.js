import Util from '@/common/js/util'
import Config from '@/common/js/config'

export default {
	// 获取华为agc access_token
	async getAgcAccessToken() {
		let access_token;
		await Util.request({
			url: 'https://connect-drcn.dbankcloud.cn/agc/apigw/oauth2/v1/token',
			method: 'POST',
			data: {
				"grant_type": "client_credentials",
				"client_id": Config.client_id,
				"client_secret": Config.client_secret
			}
		}).then(response => {
			access_token = response[1].data.access_token
		})
		return access_token
	},
	
	//华为云函数调用接口
	async agcRequest(config) {
		//添加agc凭证
		config.header = {
			'Authorization': 'Bearer ' + await this.getAgcAccessToken(),
			'productId': Config.product_id,
			'client_id': Config.client_id
		}
		return new Promise(function(resolve, reject) {
			Util.request(config).then(response => {
				resolve(response)
			})
		}).catch(error => {
			reject(error)
		})
	}
}