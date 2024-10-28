import Util from '@/common/js/util'
import he from 'he'

export default {
	// 获取仓库文件内容
	// 需要使用blob的接口来获取数据才能实时更新，raw有时延
	async getRepoContents(config) {
		return new Promise(function(resolve, reject) {
			// 对页面元素进行解码，避免走cdn
			Util.agentRequest({
				method: 'GET',
				url: 'https://gitee.com/' + config.owner + '/' + config.repo + '/blob/main/' + config.path,
				...config
			}).then(response => {
				try {
					resolve(JSON.parse(he.decode(/<textarea name="blob_raw" id="blob_raw".*?>\n(.*?)<\/textarea>/s.exec(response)[1])))
				} catch (e) {
					// 解码失败，走cdn，虽然有缓存也能缓解压力
					Util.commonRequest({
						url: 'https://gitee.com/' + config.owner + '/' + config.repo + '/raw/main/' + config.path,
						...config
					}).then(response => {
						if (!response.includes("<!doctype html>")) {
							resolve(response)
						} else {
							Util.agentRequest({
								method: 'GET',
								url: 'https://gitee.com/' + config.owner + '/' + config.repo + '/raw/main/' + config.path,
								...config
							}).then(response => {
								resolve(response)
							})
						}
					})
				}
			})
		})
	}
}