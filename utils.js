const Koa = require("koa");
const koaStatic = require("koa-static");
const os = require("os");
const { exec } = require("child_process");
// 复制中文
const iconv = require("iconv-lite");

// 是否含有中文
function isHasChinese(str) {
  return /.*[\u4e00-\u9fa5]+.*$/.test(str);
}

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

// 文件服务
function server(url, fileName) {
  const ipAddress = getIpAddress();

  const app = new Koa();
  app.use(koaStatic(url));
  app.listen(8889, () => {
    let address = `http://${ipAddress}:8889/${fileName}`;

    if (isHasChinese(address)) {
      // 复制中文，否则会乱码
      exec("clip").stdin.end(iconv.encode(address, "gbk"));
    } else {
      exec("clip").stdin.end(address);
    }
    console.log(
      `当前共享地址为： ${address} （已复制到剪切板，ctrl+v直接粘贴）`
    );
  });
}

module.exports = {
  server,
  getFileName,
};
