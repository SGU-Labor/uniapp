module.exports.share = {
	onShareAppMessage(res) { // 发送给朋友
		var pages = getCurrentPages();
		var curPage = pages[pages.length - 1];
		return {
			title: '韶院劳助',
			path: '/pages/init?redirect=/' + curPage.route,
			imageUrl: 'https:// gitee.com/ideloveyou/static/raw/main/SGU-Labor/images/logo/share.png',
		}
	},
}