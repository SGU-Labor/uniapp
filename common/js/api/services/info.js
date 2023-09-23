import Util from '@/common/js/util'
import CryptoJS from 'crypto-js';

export default {
	//获取通知说明
	getNotice(config) {
		return new Promise(function(resolve, reject) {
			Util.commonRequest({
				url: 'https://gitee.com/ideloveyou/static/raw/main/SGU-Labor/info/notice',
				...config
			}).then(response => {
				resolve(response)
			})
		})
	},

	//获取隐私政策
	getPrivacy(config) {
		return new Promise(function(resolve, reject) {
			Util.commonRequest({
				url: 'https://gitee.com/ideloveyou/static/raw/main/SGU-Labor/info/privacy',
				...config
			}).then(response => {
				resolve(response)
			})
		})
	},

	//获取关于我们
	getAbout(config) {
		return new Promise(function(resolve, reject) {
			Util.commonRequest({
				url: 'https://gitee.com/ideloveyou/static/raw/main/SGU-Labor/info/about',
				...config
			}).then(response => {
				resolve(response)
			})
		})
	},

	//是否有新的通知说明
	hasNewNotice(config) {
		//获取公告
		return this.getNotice(config).then(result => {
			//编码新noticeSHA256值
			let newNoticeSHA256 = CryptoJS.SHA256(JSON.stringify(result)).toString()

			//获取旧noticeSHA256值
			let oldNoticeSHA256 = uni.getStorageSync("noticeSHA256")

			//判断新旧noticeSHA256值是否不同
			if (oldNoticeSHA256 !== newNoticeSHA256) {
				//存储新的noticeSHA256值
				uni.setStorageSync("noticeSHA256", newNoticeSHA256)
				return true
			} else {
				return false
			}
		})
	}
}