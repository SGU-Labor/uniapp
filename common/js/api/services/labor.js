import Api from '@/common/js/api'

export default {
	// 获取劳动课列表
	getLaborList() {
		return new Promise(function(resolve, reject) {
			Api.sguRequest({
				url: '/student/ldkxk_list?type=0',
				method: 'POST',
				dataType: 'json',
				header: {
					'token': uni.getStorageSync('token')[0]
				}
			}).then(response => {
				resolve(response)
			})
		})
	},

	//报名接口
	signUp(class_id) {
		return new Promise(function(resolve, reject) {
			Api.sguRequest({
				url: '/student/ldkxk_add?jx0404id=' + class_id,
				method: 'POST',
				dataType: 'json',
				header: {
					'token': uni.getStorageSync('token')[0]
				}
			}).then(response => {
				resolve(response)
			})
		})
	},

	//取消报名接口
	signDown(class_id) {
		return new Promise(function(resolve, reject) {
			Api.sguRequest({
				url: '/student/ldkqxxk?jx0404id=' + class_id,
				method: 'POST',
				dataType: 'json',
				header: {
					'token': uni.getStorageSync('token')[0]
				}
			}).then(response => {
				resolve(response)
			})
		})
	},

	//签到接口
	async checkIn(class_id) {
		return new Promise(function(resolve, reject) {
			Api.agcRequest({
				function: 'sgu-labor-check-labor-$latest',
				data: {
					token: uni.getStorageSync('token')[0],
					class_id: class_id,
					check_type: 0
				}
			}).then(response => {
				resolve(response)
			})
		})
	},

	//签退接口
	checkOut(class_id) {
		return new Promise(function(resolve, reject) {
			Api.agcRequest({
				function: 'sgu-labor-check-labor-$latest',
				data: {
					token: uni.getStorageSync('token')[0],
					class_id: class_id,
					check_type: 1
				}
			}).then(response => {
				resolve(response)
			})
		})
	}
}