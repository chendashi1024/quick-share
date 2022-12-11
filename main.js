const Koa = require("koa");
const koaStatic = require("koa-static");
const os = require("os");
const { exec } = require("child_process");
// 复制中文
const iconv = require("iconv-lite");

// 获取本机ip
function getIpAddress() {
  var ifaces = os.networkInterfaces();

  for (var dev in ifaces) {
    let iface = ifaces[dev];

    for (let i = 0; i < iface.length; i++) {
      let { family, address, internal } = iface[i];

      if (family === "IPv4" && address !== "127.0.0.1" && !internal) {
        return address;
      }
    }
  }
}
let ipAddress = getIpAddress();

// 文件服务
function server(url, fileName) {
  const app = new Koa();
  app.use(koaStatic(url));
  app.listen(8889, () => {
    let address = `http://${ipAddress}:8889/${fileName}`;

    // 复制中文
    // exec('clip').stdin.end(iconv.encode('别不信', 'gbk'));
    exec("clip").stdin.end(address);
    console.log(`当前共享地址为： ${address}`);
  });
}

// 获取文件名
function getFileName(defaultFullPath = "") {
  const fullPath = defaultFullPath.replace(/(”|“)/g, "");

  let file_name = fullPath.replace(/(.*\\)*([^.]+).*/gi, "$2");
  let file_ext = fullPath.replace(/.+\./, "");
  let filePath = fullPath.replace(`\\${file_name}.${file_ext}`, "");

  return {
    filePath,
    fileName: file_name + "." + file_ext,
  };
}

const args = process.argv.slice(2);
const { filePath, fileName } = getFileName(args[0]);
// console.log("fileName: ", fileName);
// console.log("filePath: ", filePath);

// 启动
server(filePath, fileName);
