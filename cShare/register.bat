@echo off

echo 注册表新增中...

set params=""%%1%""

set currentPath=%~dp0

reg add HKEY_CLASSES_ROOT\*\shell\localShare /d 开启局域网共享 /f

reg add HKEY_CLASSES_ROOT\*\shell\localShare\Command /d "%currentPath%cShare.exe %params%" /f

reg add HKEY_CLASSES_ROOT\Directory\shell\localShare /d 开启局域网共享 /f

reg add HKEY_CLASSES_ROOT\Directory\shell\localShare\Command /d "%currentPath%cShare.exe %params%" /f

echo 注册表新增成功 ！！！

pause