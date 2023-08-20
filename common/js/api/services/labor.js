import Util from '@/common/js/util'

export default {

	// 获取劳动课列表
	getLaborList() {
		return new Promise(function(resolve, reject) {
			Util.request({
				url: '/student/ldkxk_list?type=0',
				method: 'POST',
				header: {
					'token': uni.getStorageSync('token')[0]
				}
			}).then(response => {
				resolve(response[1])
			})
		}).catch(error => {
			reject(error)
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
	checkIn() {
		return null;
	},
	
	//签退接口
	checkOut() {
		return null;
	}
	
	
}