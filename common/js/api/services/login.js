import Util from '@/common/js/util'

export default {
	login(userForm) {
		return new Promise(function(resolve, reject) {
			Util.request({
				url: '/login',
				method: 'GET',
				data: {
					userNo: userForm.username,
					pwd: userForm.password
				},
			}).then(response => {
				resolve(response[1])
			})
		}).catch(error => {
			reject(error)
		})
	}
}