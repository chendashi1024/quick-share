const { server, getFileName } = require("./utils.js");

const main = async () => {
  // 获取启动参数
  const args = process.argv.slice(2);

  // 截取文件名、文件路径
  const { filePath, fileName } = getFileName(args[0]);

  // 启动
  server(filePath, fileName);
};

main();
