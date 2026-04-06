@echo off
:: ============================================================
:: Script de inicialização — Petshop Melhor Amigo (Windows)
:: ============================================================
echo.
echo    Petshop Melhor Amigo - Iniciando Sistema
echo    ==========================================
echo.

:: Verifica Node.js
node -v >nul 2>&1
if errorlevel 1 (
    echo ERRO: Node.js nao encontrado. Instale em: https://nodejs.org
    pause
    exit /b 1
)

:: Cria .env se nao existir
if not exist backend\.env (
    copy backend\.env.example backend\.env >nul
    echo ATENCAO: Configure o arquivo backend\.env com suas credenciais MySQL!
    echo.
)

:: Instala dependências backend
echo Instalando dependencias do Backend...
cd backend
call npm install --silent
cd ..
echo Backend pronto!

:: Instala dependências frontend  
echo Instalando dependencias do Frontend...
cd frontend
call npm install --silent
cd ..
echo Frontend pronto!

echo.
echo ==========================================
echo Instalacao concluida!
echo.
echo Abra 2 terminais separados:
echo.
echo  Terminal 1: cd backend ^&^& npm start
echo  Terminal 2: cd frontend ^&^& npm start
echo.
echo  Site:  http://localhost:3000
echo  CRM:   http://localhost:3000/crm/login
echo  API:   http://localhost:5000/api
echo.
echo  Login: admin@melhoramigo.com / admin123
echo ==========================================
echo.
pause
