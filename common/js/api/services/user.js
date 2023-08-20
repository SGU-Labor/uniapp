import Util from '@/common/js/util'

export default {
	getUserInfo() {
		return new Promise(function(resolve, reject) {
			Util.request({
				url: '/student/my',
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
	}
}