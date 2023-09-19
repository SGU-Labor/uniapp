import Util from '@/common/js/util'

export default {
	//获取通知说明
	getNotice() {
		return new Promise(function(resolve, reject) {
			Util.commonRequest({
				url: 'https://gitee.com/ideloveyou/static/raw/main/SGU-Labor/info/notice'
			}).then(response => {
				resolve(response)
			})
		})
	},
	
	//获取隐私政策
	getPrivacy() {
		return new Promise(function(resolve, reject) {
			Util.commonRequest({
				url: 'https://gitee.com/ideloveyou/static/raw/main/SGU-Labor/info/privacy'
			}).then(response => {
				resolve(response)
			})
		})
	},
	
	//获取关于我们
	getAbout() {
		return new Promise(function(resolve, reject) {
			Util.commonRequest({
				url: 'https://gitee.com/ideloveyou/static/raw/main/SGU-Labor/info/about'
			}).then(response => {
				resolve(response)
			})
		})
	}
}