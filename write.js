//1.导入fs模块
const fs = require("fs");

fs.writeFile("./name.txt", "aa", (err) => {
  if (err) {
    return console.log("读取文件失败", err.message);
  }
  console.log("文件写入成功!", res);
});
