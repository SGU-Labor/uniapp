import Api from '@/common/js/api'

export default {

	// 获取劳动课列表
	getLaborList() {
		return new Promise(function(resolve, reject) {
			Api.sguRequest({
				url: '/student/ldkxk_list?type=0',
				method: 'POST',
				dataType: 'json',
				timeout: 2000,
				header: {
					'token': uni.getStorageSync('token')[0]
				}
			}).then(response => {
				resolve(response)
			})
		})
	},

	//报名接口
	signUp() {
		return null;
	},

	//取消报名接口
	signDown() {
		return null;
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