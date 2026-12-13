@echo off
setlocal EnableDelayedExpansion
rem Drag and drop .heic files (or folders containing them) onto this .bat.
rem Each PNG is written next to its source file, same name.

if "%~1"=="" (
    echo Drag HEIC files or folders onto this .bat to convert them to PNG.
    pause
    exit /b
)

set /a ok=0, fail=0

:loop
if "%~1"=="" goto done
if exist "%~1\*" (
    for /r "%~1" %%F in (*.heic *.heif) do call :convert "%%~fF"
) else (
    call :convert "%~f1"
)
shift
goto loop

:convert
set "ext=%~x1"
if /i not "%ext%"==".heic" if /i not "%ext%"==".heif" (
    echo Skipping %~nx1 ^(not HEIC^)
    exit /b
)
echo Converting %~nx1 ...
ffmpeg -hide_banner -loglevel error -y -i "%~1" -frames:v 1 "%~dpn1.png"
if errorlevel 1 (
    echo   FAILED: %~nx1
    set /a fail+=1
) else (
    set /a ok+=1
)
exit /b

:done
echo.
echo Done: %ok% converted, %fail% failed.
pause
