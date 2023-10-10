import Util from '@/common/js/util'
import Api from '@/common/js/api'
import EmuiUtil from '@/emui/common/util/index.js'
import CryptoJS from 'crypto-js'

export default {
	//获取通知说明
	getNotice(config) {
		return new Promise(function(resolve, reject) {
			Util.commonRequest({
				url: 'https://gitee.com/ideloveyou/static/raw/main/SGU-Labor/msg/notice',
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
				url: 'https://gitee.com/ideloveyou/static/raw/main/SGU-Labor/msg/privacy',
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
				url: 'https://gitee.com/ideloveyou/static/raw/main/SGU-Labor/msg/about',
				...config
			}).then(response => {
				resolve(response)
			})
		})
	},
	
	//获取审核状态
	getAudit(config) {
		return new Promise(function(resolve, reject) {
			Util.commonRequest({
				url: 'https://gitee.com/ideloveyou/static/raw/main/SGU-Labor/msg/audit',
				...config
			}).then(response => {
				resolve(response)
			})
		})
	},

	//是否有新的通知说明
	async hasNewNotice(config) {
		//获取公告
		let result = await this.getNotice(config)

		//获取失败
		if (!result) {
			return
		}

		//编码新noticeSHA256值
		let newNoticeSHA256 = CryptoJS.SHA256(JSON.stringify(result)).toString()

		//获取旧noticeSHA256值
		let oldNoticeSHA256 = uni.getStorageSync("noticeSHA256")

		//判断新旧noticeSHA256值是否不同
		if (oldNoticeSHA256 !== newNoticeSHA256) {
			//有新公告
			//存储新的noticeSHA256值
			uni.setStorageSync("noticeSHA256", newNoticeSHA256)
			//显示模态弹窗
			uni.showModal({
				title: '有新公告',
				content: '点击确认查看新通知',
				success: function(res) {
					if (res.confirm) {
						// 仅在微信小程序中使用wx调用震动api
						// #ifdef MP-WEIXIN
						wx.vibrateShort({
							type: 'medium'
						})
						// #endif

						EmuiUtil.navigateTo('/pages/index/tabs/my/notice/notice')
					}
				}
			})
		}
	}
}