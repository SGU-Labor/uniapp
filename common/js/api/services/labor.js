import Api from '@/common/js/api'
import Util from '@/common/js/util'

export default {
	// 获取劳动课列表
	getLaborList(config) {
		return new Promise(function(resolve, reject) {
			Api.sguRequest({
				url: '/student/ldkxk_list?type=0',
				method: 'POST',
				dataType: 'json',
				...config
			}).then(response => {
				resolve(response)
			})
		})
	},

	// 报名接口
	signUp(config) {
		return new Promise(function(resolve, reject) {
			Api.sguRequest({
				url: '/student/ldkxk_add?jx0404id=' + config.class_id,
				method: 'POST',
				dataType: 'json',
				...config
			}).then(response => {
				resolve(response)
			})
		})
	},

	// 取消报名接口
	signDown(config) {
		return new Promise(function(resolve, reject) {
			Api.sguRequest({
				url: '/student/ldkqxxk?jx0404id=' + config.class_id,
				method: 'POST',
				dataType: 'json',
				...config
			}).then(response => {
				resolve(response)
			})
		})
	},

	// 获取地点记录
	async hasLaborLocation(config) {
		return new Promise(function(resolve, reject) {
			Api.getRepoContents({
				owner: 'ideloveyou',
				repo: 'static',
				path: 'SGU-Labor/data/laborLocation',
				...config
			}).then(response => {
				resolve(response[config.class_id])
			})
		})
	},

	// 通过经纬度签到、签退接口
	async checkWithLocation(config) {
		return new Promise(function(resolve, reject) {
			Api.sguRequest({
				method: 'POST',
				url: '/student/ldkxsqd?' +
					'jx0404id=' + config.class_id +
					'&longitude=' + config.longitude +
					'&latitude=' + config.latitude +
					'&qdsj=' + config.checkTime.format('YYYY-MM-DD+HH:mm') +
					'&type=' + config.type,
				...config
			}).then(async (response) => {
				// 更改了劳动课地点
				if (response.Msg == "未到上课地点，打卡失败！") {
					// 重新使用云函数获取地点
					let checkResult = await Api.checkWithoutLocation({
						"showLoading": false,
						...config
					})
					resolve(checkResult)
				} else {
					// 统一响应体
					response.code = (response.Msg.includes('成功') || response.Msg.includes('记录')) ? 200 : 500
					response.Msg = response.Msg + "\n经度：" + config.longitude + "\n纬度：" + config.latitude
					resolve(response)
				}
			})
		})
	},

	// 华为云函数签到、签退接口
	async checkWithoutLocation(config) {
		return new Promise(function(resolve, reject) {
			Util.agcRequest({
				function: 'sgu-check-labor-ver121',
				data: {
					token: uni.getStorageSync('token'),
					class_id: config.class_id,
					check_time: config.checkTime.format('YYYY-MM-DD+HH:mm'),
					check_type: config.type
				},
				...config
			}).then(response => {
				response['Msg'] = response.msg
				resolve(response)
			})
		})
	},

	// 签到、签退接口
	async check(config) {
		return new Promise(function(resolve, reject) {
			//在开始之前检查一下服务器状态（有时候在活动开始前可以签到、有时候不行）
			//wait。。。
			
			
			
			//可以签到、签退，判断是否有历史地点
			Api.hasLaborLocation({
				"class_id": config.class_id,
				...config
			}).then(async (location) => {
				let checkResult
				if (location) {
					// 有记录，直接发送签到请求
					checkResult = await Api.checkWithLocation({
						"longitude": location.longitude,
						"latitude": location.latitude,
						"showLoading": false,
						...config
					})
				} else {
					// 没有记录，通过华为云函数发送请求
					checkResult = await Api.checkWithoutLocation({
						"showLoading": false,
						...config
					})
				}
				resolve(checkResult)
			})
		})
	},

	// 获取学分学时接口
	getLaborInfo(config) {
		return new Promise(function(resolve, reject) {
			Api.sguRequest({
				url: '/student/ldkxk_hdlist',
				method: 'POST',
				dataType: 'json',
				...config
			}).then(response => {
				resolve(response)
			})
		})
	},

	// 获取详细学分学时接口
	getLaborInfos(config) {
		return new Promise(function(resolve, reject) {
			Api.sguRequest({
				url: '/student/yxxs_mxlist?xs0101id=' + config.studentID + '&type=0&xnxq=' + config.time,
				method: 'POST',
				dataType: 'json',
				...config
			}).then(response => {
				resolve(response)
			})
		})
	},

	// 获取劳动课报名列表
	getLaborDetails(config) {
		return new Promise(function(resolve, reject) {
			Api.sguRequest({
				url: '/teacher/ldksq_qrxs_mxlist?jx0404id=' + config.classId,
				method: 'POST',
				dataType: 'json',
				...config
			}).then(response => {
				resolve(response)
			})
		})
	}
}