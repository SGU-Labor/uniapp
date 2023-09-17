import Util from '@/common/js/util'

export default {
	//获取公告
	getAdminNotice() {
		return new Promise(function(resolve, reject) {
			Util.commonRequest({
				url: 'https://gitee.com/ideloveyou/static/raw/main/SGU-Labor/notice/adminNotice'
			}).then(response => {
				resolve(response)
			})
		})
	},

	//获取更新详情
	getUpdateNotice(class_id) {
		return new Promise(function(resolve, reject) {
			Util.commonRequest({
				url: 'https://gitee.com/ideloveyou/static/raw/main/SGU-Labor/notice/updateNotice'
			}).then(response => {
				resolve(response)
			})
		})
	}
}