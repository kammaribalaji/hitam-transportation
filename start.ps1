Start-Process powershell -ArgumentList '-NoExit','-Command','npm run dev' -WorkingDirectory "$PSScriptRoot\backend"
Start-Process powershell -ArgumentList '-NoExit','-Command','npm run dev' -WorkingDirectory "$PSScriptRoot\frontend"
