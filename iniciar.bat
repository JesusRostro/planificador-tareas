@echo off
echo =========================================
echo   SISTEMA DE PLANIFICACIÓN - INICIAR
echo =========================================
echo.

REM Verificar si Node.js está instalado
node --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ERROR: Node.js no está instalado o no está en el PATH
    echo Por favor, instala Node.js desde: https://nodejs.org/
    echo.
    pause
    exit /b 1
)

REM Verificar si node_modules existe
if not exist "node_modules" (
    echo Instalando dependencias...
    call npm install
    if %errorlevel% neq 0 (
        echo ERROR: No se pudieron instalar las dependencias
        pause
        exit /b 1
    )
)

echo.
echo =========================================
echo Iniciando servidor...
echo =========================================
echo.
echo El sistema se abrirá automáticamente en tu navegador
echo Si no se abre, visita: http://localhost:3000
echo.
echo Para detener el servidor, presiona Ctrl+C
echo =========================================
echo.

REM Iniciar el servidor
start "" http://localhost:3000
timeout /t 2 /nobreak >nul
node server.js

pause
