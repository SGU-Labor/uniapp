import Api from '@/common/js/api'
import Util from '@/common/js/util'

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
			Util.commonRequest({
				url: 'https://gitee.com/ideloveyou/static/raw/main/SGU-Labor/data/laborLocation',
				...config
			}).then(response => {
				resolve(response[config.class_id])
			})
		})
	},

	//通过经纬度签到接口
	async checkInWithLocation(config) {
		return new Promise(function(resolve, reject) {
			Api.sguRequest({
				url: '/student/ldkxsqd?' +
					'jx0404id=' + config.class_id +
					'&longitude=' + config.longitude +
					'&latitude=' + config.latitude +
					'&qdsj=' + config.checkTime +
					'&type=0',
				method: 'POST',
				...config
			}).then(response => {
				response.code = (response.Msg.includes('成功') || response.Msg.includes('记录')) ? 200 : 500
				resolve(response)
			})
		})
	},

	//通过经纬度签退接口
	async checkOutWithLocation(config) {
		return new Promise(function(resolve, reject) {
			Api.sguRequest({
				url: '/student/ldkxsqd?' +
					'jx0404id=' + config.class_id +
					'&longitude=' + config.longitude +
					'&latitude=' + config.latitude +
					'&qdsj=' + config.checkTime +
					'&type=1',
				method: 'POST',
				...config
			}).then(response => {
				response.code = (response.Msg.includes('成功') || response.Msg.includes('记录')) ? 200 : 500
				resolve(response)
			})
		})
	},

	//华为云函数签到接口
	async checkInWithoutLocation(config) {
		return new Promise(function(resolve, reject) {
			Api.agcRequest({
				function: 'sgu-labor-check-labor-test-$latest',
				data: {
					token: uni.getStorageSync('token'),
					class_id: config.class_id,
					check_type: 0
				},
				...config
			}).then(response => {
				resolve(response)
			})
		})
	},

	//华为云函数签退接口
	async checkOutWithoutLocation(config) {
		return new Promise(function(resolve, reject) {
			Api.agcRequest({
				function: 'sgu-labor-check-labor-test-$latest',
				data: {
					token: uni.getStorageSync('token'),
					class_id: config.class_id,
					check_type: 1
				}
			}).then(response => {
				resolve(response)
			})
		})
	}
}