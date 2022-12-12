@echo off

echo 注册表新增中...

set batPath=""%%1%""

reg add HKEY_CLASSES_ROOT\*\shell\localShare /d 开启局域网共享 /f

reg add HKEY_CLASSES_ROOT\*\shell\localShare\Command /d "E:\cc-code\local-static-server\run.bat %batPath%" /f

echo 注册表新增成功 ！！！

pause