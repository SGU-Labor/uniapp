const fs = require("fs");
const path = require("path");

// 读取manifest.json
const manifestRaw = fs.readFileSync(path.resolve(__dirname, "manifest.json"), {
	encoding: "utf-8",
});

// 修改manifest.json为导出值
const manifestJsonConfig = `export default {\n	manifestJsonConfig: ` + manifestRaw.split("\n").join("\n" + "    ") + `\n}`

// 修改manifestJsonConfig.js的配置值
fs.writeFileSync(
	path.resolve(__dirname, "common/js/config/manifestJsonConfig/manifestJsonConfig.js"),
	manifestJsonConfig
)