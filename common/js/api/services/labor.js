import Api from '@/common/js/api'

export default {
	//获取劳动课列表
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

	//报名接口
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

	//取消报名接口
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

	//获取地点记录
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

	//通过经纬度签到、签退接口
	async checkWithLocation(config) {
		return new Promise(function(resolve, reject) {
			Api.sguRequest({
				method: 'POST',
				url: '/student/ldkxsqd?' +
					'jx0404id=' + config.class_id +
					'&longitude=' + config.longitude +
					'&latitude=' + config.latitude +
					'&qdsj=' + config.checkTime +
					'&type=' + config.type,
				...config
			}).then(response => {
				response.code = (response.Msg.includes('成功') || response.Msg.includes('记录')) ? 200 : 500
				response.Msg = response.Msg + "\n经度：" + config.longitude + "\n纬度：" + config.latitude
				resolve(response)
			})
		})
	},

	//华为云函数签到、签退接口
	async checkWithoutLocation(config) {
		return new Promise(function(resolve, reject) {
			Api.agcRequest({
				function: 'sgu-check-labor-ver104',
				data: {
					token: uni.getStorageSync('token'),
					class_id: config.class_id,
					check_type: config.type
				},
				...config
			}).then(response => {
				response['Msg'] = response.msg
				resolve(response)
			})
		})
	},

	//签到、签退接口
	async check(config) {
		return new Promise(function(resolve, reject) {
			Api.hasLaborLocation({
				"class_id": config.class_id,
				...config
			}).then(async (location) => {
				let checkResult
				if (location) {
					//有记录，直接发送签到请求
					//签到时间(活动开始时间 + 5~15分钟)
					checkResult = await Api.checkWithLocation({
						"type": config.type,
						"class_id": config.class_id,
						"longitude": location.longitude,
						"latitude": location.latitude,
						"checkTime": config.checkTime.format('YYYY-MM-DD+HH:mm'),
						"showLoading": false
					})
				} else {
					//没有记录，通过华为云函数发送请求
					checkResult = await Api.checkWithoutLocation({
						"type": config.type,
						"class_id": config.class_id,
						"showLoading": false
					})
				}
				resolve(checkResult)
			})
		})
	}
}