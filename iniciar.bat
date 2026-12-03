@echo off
setlocal
cd /d "%~dp0"
where node >nul 2>nul || (echo ERRO: Node.js nao encontrado. & pause & exit /b 1)
if not exist node_modules (echo ERRO: dependencias ausentes; execute instalar.bat. & pause & exit /b 1)
if not exist .env (echo ERRO: .env ausente; execute instalar.bat. & pause & exit /b 1)
echo Processos anteriores deste checkout (nao serao encerrados):
powershell -NoProfile -Command "$root=[regex]::Escape((Get-Location).Path); Get-CimInstance Win32_Process | Where-Object { $_.CommandLine -match $root -and $_.CommandLine -match 'scripts/dev.js|src/server.js|vite' } | Select-Object ProcessId,Name | Format-Table -AutoSize"
for %%P in (3000 5173) do (
  powershell -NoProfile -Command "$c=Get-NetTCPConnection -State Listen -LocalPort %%P -ErrorAction SilentlyContinue; if($c){$c | ForEach-Object {$p=Get-CimInstance Win32_Process -Filter ('ProcessId='+$_.OwningProcess); [PSCustomObject]@{Port=%%P;PID=$_.OwningProcess;Process=$p.Name;CommandLine=$p.CommandLine}} | Format-List}" > "%TEMP%\devacademy-port-%%P.txt"
  for %%A in ("%TEMP%\devacademy-port-%%P.txt") do if %%~zA GTR 0 (
    echo Porta %%P ocupada:
    type "%TEMP%\devacademy-port-%%P.txt"
    echo Nenhum processo sera encerrado automaticamente. Libere a porta e tente novamente.
    del "%TEMP%\devacademy-port-%%P.txt" >nul 2>nul
    pause
    exit /b 2
  )
  del "%TEMP%\devacademy-port-%%P.txt" >nul 2>nul
)
start "DevAcademy" cmd /c "cd /d "%CD%" ^&^& npm.cmd run dev"
set /a WAIT=0
:wait
powershell -NoProfile -Command "try{$r=Invoke-WebRequest -UseBasicParsing -TimeoutSec 2 http://localhost:5173/;if($r.StatusCode -eq 200){exit 0}}catch{};exit 1" >nul 2>nul
if not errorlevel 1 goto ready
set /a WAIT+=1
if %WAIT% GEQ 90 (echo ERRO: inicializacao excedeu 90 segundos. Confira a janela DevAcademy. & pause & exit /b 1)
timeout /t 2 /nobreak >nul
goto wait
:ready
start "" "http://localhost:5173"
echo Interface: http://localhost:5173
endlocal
