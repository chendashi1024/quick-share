const { getFileName, server } = require("./utils.js");

// 获取启动参数
const args = process.argv.slice(2);
const { filePath, fileName } = getFileName(args[0]);
// console.log("fileName: ", fileName);

// 启动
server(filePath, fileName);
