import Util from '@/common/js/util'
import he from 'he'

export default {
	// 获取仓库文件内容
	// 需要使用blob的接口来获取数据才能实时更新，raw有时延
	async getRepoContents(config) {
		return new Promise(function(resolve, reject) {
			Util.commonRequest({
				method: 'GET',
				url: 'https://gitee.com/' + config.owner + '/' + config.repo + '/blob/main/' + config.path,
				...config
			}).then(response => {
				console.log(response)
				resolve(JSON.parse(he.decode(/<textarea name="blob_raw" id="blob_raw".*?>\n(.*?)<\/textarea>/s.exec(response)[1])))
			})
		})
	}
}