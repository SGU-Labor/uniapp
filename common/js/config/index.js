import agcConfig from './agcConfig/agcConfig.js'
import manifestJsonConfig from './manifestJsonConfig/manifestJsonConfig.js'
import requestConfig from './requestConfig/requestConfig.js'
import settingConfig from './settingConfig/settingCongi.js'
export default {
	...agcConfig,
	...manifestJsonConfig,
	...requestConfig,
	...settingConfig
}