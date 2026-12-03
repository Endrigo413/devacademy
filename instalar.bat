@echo off
setlocal
cd /d "%~dp0"
echo === Instalacao DevAcademy ===
where node >nul 2>nul || (echo ERRO: Instale Node.js 22+ em https://nodejs.org/ & pause & exit /b 1)
for /f %%V in ('node -p "process.versions.node.split('.')[0]"') do set "NODE_MAJOR=%%V"
if %NODE_MAJOR% LSS 22 (echo ERRO: Node.js 22 ou superior e necessario. & pause & exit /b 1)
where npm >nul 2>nul || (echo ERRO: npm nao encontrado. & pause & exit /b 1)
if not exist .env copy .env.example .env >nul
node scripts\ensure-env.js
if errorlevel 1 (echo ERRO ao gerar JWT_SECRET. & pause & exit /b 1)
call npm.cmd ci || (echo ERRO na instalacao das dependencias. & pause & exit /b 1)
call npm.cmd run db:migrate || (echo ERRO nas migrations. & pause & exit /b 1)
call npm.cmd run db:seed || (echo ERRO nos seeders. & pause & exit /b 1)
call npm.cmd run db:seed:demo || (echo ERRO ao criar contas demo. & pause & exit /b 1)
echo Instalacao concluida. Execute iniciar.bat.
pause
endlocal
