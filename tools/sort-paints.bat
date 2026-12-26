<# : batch part
@echo off
cd /d "%~dp0"
powershell -NoProfile -ExecutionPolicy Bypass -Command "iex ((Get-Content -LiteralPath '%~f0' -Raw -Encoding UTF8))"
echo.
pause
exit /b
#>

# ---- Sort paint pictures into one folder per ship ----
# Put this file in the folder with the paint pictures and double-click it.
# Result goes into a "sorted" folder next to it (your pictures are copied, not moved):
#   sorted\Aegis Gladius\Gladius Deck the Hull Livery.png
#   sorted\_main pictures\Aegis Gladius.png   (pictures named exactly like a ship)
#   sorted\_unmatched\...                     (couldn't tell which ship)

$ships = @'
Crusader Ares Star Fighter Inferno Wikelo War Special
Crusader Ares Star Fighter Ion Wikelo Sneak Special
Crusader A2 Hercules Starlifter Wikelo War Special
RSI Constellation Mk IV Taurus Wikelo War Special
Aegis Sabre Peregrine Wikelo Speedy Special
Esperia Prowler Utility Wikelo Work Special
Anvil Terrapin Medic Wikelo Savior Special
Drake Ironclad Assault Wikelo War Special
Kruger L-22 Alpha Wolf Wikelo War Special
Anvil F8C Lightning Wikelo Sneak Special
MISC Starlancer MAX Wikelo Work Special
Aegis Sabre Firebird Wikelo War Special
Anvil F8C Lightning Wikelo War Special
RSI Apollo Triage Wikelo Sneak Special
MISC Starlancer TAC Wikelo War Special
RSI Zeus Mk II ES Wikelo Work Special
Anvil F8C Lightning Executive Edition
Crusader Intrepid Wikelo Work Special
Kruger L-21 Wolf Wikelo Sneak Special
RSI Zeus Mk II CL Wikelo Work Special
Anvil F7C-M Hornet Heartseeker Mk II
C.O. Mustang CitizenCon 2948 Edition
Mirai Guardian MX Wikelo War Special
Kruger L-21 Wolf Wikelo War Special
Anvil F7C-M Hornet Heartseeker Mk I
MISC Prospector Wikelo Work Special
Drake Ironclad Wikelo Work Special
Crusader Ares Star Fighter Inferno
Drake Pitbull Wikelo Sneak Special
MISC Starlite Wikelo Work Special
RSI Scorpius Wikelo Sneak Special
Crusader C1 Spirit Wikelo Special
Mirai Guardian Wikelo War Special
RSI Constellation Mk IV Andromeda
Aegis Idris-P Wikelo War Special
Mirai Guardian QI Wikelo Special
Drake Clipper Wikelo War Special
Anvil F7C-R Hornet Tracker Mk II
Aegis Tiburon Wikelo War Special
RSI Constellation Mk V Centaurus
Origin M80 Wikelo Sneak Special
Drake Golem Wikelo Work Special
RSI Meteor Wikelo Sneak Special
RSI Constellation Mk IV Phoenix
Aegis Reclaimer Teach's Special
Crusader A2 Hercules Starlifter
Anvil F7C-R Hornet Tracker Mk I
RSI Ursa Medivac Wikelo Special
Anvil Asgard Wikelo War Special
Crusader C2 Hercules Starlifter
Crusader M2 Hercules Starlifter
RSI Constellation Mk IV Aquila
Anvil F7C-M Super Hornet Mk II
Crusader Ares Star Fighter Ion
Kruger P-72 Archimedes Emerald
Anvil F7C-S Hornet Ghost Mk II
Anvil F7C Hornet Wildfire Mk I
MISC Starfarer Teach's Special
RSI Constellation Mk IV Taurus
Anvil F7C-M Super Hornet Mk I
Anvil F7C-S Hornet Ghost Mk I
Origin 600i Executive Edition
Argo RAFT Wikelo Work Special
Drake Vulture Teach's Special
Drake Dragonfly Yellowjacket
MISC Fortune Teach's Special
Aegis Avenger Titan Renegade
Crusader Mercury Star Runner
Drake Dragonfly Star Kitten
Anvil C8X Pisces Expedition
Drake Golem Teach's Special
MISC Fortune Wikelo Special
C.O. Nomad Teach's Special
Hornet F7A Mk II PYAM Exec
RSI Polaris Wikelo Special
Mirai Pulse Wikelo Special
Argo MOLE Teach's Special
Anvil F7 Hornet Mk Wikelo
Vanduul Mauler Destroyer
Aopoa Nox Wikelo Special
Anvil Carrack Expedition
MISC Prospector Alliance
Drake Caterpillar Pirate
Aegis Vanguard Harbinger
Anvil Valkyrie Liberator
Esperia Prowler Utility
Aegis Vanguard Sentinel
F8C Lightning PYAM Exec
Cutlass Black PYAM Exec
Anvil C8R Pisces Rescue
Kruger L-22 Alpha Wolf
Origin M50 Interceptor
Anvil F7C Hornet Mk II
Anvil F7A Hornet Mk II
Drake Ironclad Assault
Aegis Vanguard Hoplite
Kruger P-72 Archimedes
Aegis Avenger Warlock
Anvil F7A Hornet Mk I
Aegis Gladius Dunlevy
ATLS Cool Metal Color
Aegis Gladius Valiant
Aegis Sabre Peregrine
Aegis Avenger Stalker
MISC Starfarer Gemini
Aegis Vanguard Warden
Anvil F7C Hornet Mk I
Drake Golem Alliance
Aegis Gladius Pirate
Aegis Sabre Firebird
Esperia Talon Shrike
Aegis Sabre Raven EX
Anvil Terrapin Medic
Drake Cutter Rambler
RSI Meteor PYAM Exec
RSI Scorpius Antares
Drake Command Module
Argo ATLS IKTI Akuma
Kruger S-65 Stingray
MISC Freelancer MIS
RSI Aurora Mk I  LX
Origin 600i Touring
ATLS Snowland Color
Anvil F8C Lightning
Drake Cutlass Steel
MISC Freelancer DUR
MISC Starlancer MAX
Anvil F8A Lightning
Drake Cutlass Black
Aegis Avenger Titan
MISC Starlancer TAC
MISC Freelancer MAX
Anvil HM6 Centurion
Argo MPUV Personnel
Origin X1 Velocity
RSI Aurora Mk I SE
Drake Cutter Scout
C.O. Mustang Gamma
Crusader C1 Spirit
Tumbril Cyclone AA
Tumbril Cyclone MT
Argo ATLS IKTI Rad
RSI Aurora Mk I CL
RSI Aurora Mk I ES
RSI Aurora Mk I MR
C.O. Mustang Alpha
Tumbril Cyclone RN
RSI Bengal Carrier
Tumbril Cyclone TR
RSI Aurora Mk I LN
C.O. Mustang Delta
Tumbril Cyclone RC
Anvil HM6 Ballista
Origin 85X Limited
ARGO MOLE Alliance
Kruger P-52 Merlin
C.O. Mustang Omega
Argo ATLS GEO IKTI
Crusader A1 Spirit
Drake Cutlass Blue
RSI Apollo Medivac
Crusader Intrepid
Mirai Guardian MX
MISC Reliant Mako
Drake Cutlass Red
MISC Reliant Tana
Aopoa San'tok.yāi
RSI Zeus Mk II CL
Anvil HM6 Auxilia
Aegis Sabre Raven
C.O. Mustang Beta
Mirai Guardian QI
RSI Apollo Triage
Anvil HM6 Spartan
Drake Caterpillar
Aegis Sabre Comet
RSI Zeus Mk II ES
MISC Reliant Kore
Corsair PYAM Exec
MISC Reliant Sen
Tumbril Storm AA
Kruger L-21 Wolf
Aegis Retaliator
Aegis Hammerhead
RSI Ursa Medivac
Syulen PYAM Exec
RSI Ursa Fortuna
RSI Aurora Mk II
ATLS Orange Line
Aegis Reclaimer
Anvil Gladiator
Drake Dragonfly
Esperia Prowler
Anvil C8 Pisces
MISC Prospector
Origin 890 Jump
Drake Buccaneer
Anvil Liberator
Anvil Hurricane
Aopoa Khartu-al
MISC Freelancer
Esperia Stinger
Argo MPUV Cargo
Tumbril Cyclone
Origin X1 Force
Argo ATLS IKTI
Mirai Razor LX
MISC Starfarer
Esperia Glaive
Aegis Redeemer
Mirai Razor EX
Drake Marauder
Mirai Guardian
Drake Ironclad
C.O. HoverQuad
Drake Golem OX
Anvil Valkyrie
Anvil Terrapin
Vanduul Scythe
Mirai Pulse LX
Greycat ROC-DS
Mirai Fury LX
Aegis Tiburon
Anvil Paladin
Esperia Talon
Aegis Idris-M
Tumbril Storm
Aegis Gladius
Anvil Carrack
Banu Defender
Mirai Fury MX
RSI Salvation
Esperia Blade
Drake Clipper
Drake Pitbull
Aegis Eclipse
Drake Corsair
Grey's Basher
Aegis Idris-P
Aopoa Nox Kue
MISC Starlite
Aegis Javelin
Drake Vulture
Argo ATLS GEO
MISC Fortune
MISC PELICAN
Drake Cutter
Tumbril Nova
Gatac Syulen
Gatac Railen
Drake Herald
Anvil Asgard
RSI Scorpius
Gatac Tyilui
Origin 325a
RSI Skylark
Greycat STV
Origin 100i
Origin 300i
Greycat UTV
Mirai Pulse
RSI Polaris
Mirai Razor
Origin 125a
Origin 135c
Argo CSV-SM
Origin 315p
Greycat PTV
MISC RAPTOR
Grey's Shiv
Aegis Sabre
Origin 600i
Anvil Arrow
Origin 350r
Greycat ROC
Greycat MDC
RSI Perseus
Origin 400i
MISC Hull A
Greycat MFC
Greycat MTC
MISC Hull C
Drake Golem
MISC Hull B
Anvil Hawk
RSI Meteor
RSI Galaxy
Origin M60
RSI Hermes
C.O. Nomad
Origin M80
RSI Mantis
Gatac Hyun
Mirai Fury
Drake Mule
Argo MOTH
Origin X1
Argo MOLE
Argo RAFT
Argo MPUV
Aopoa Nox
Argo ATLS
Argo SRV
RSI Ursa
RSI Lynx
'@ -split "`r?`n" | Where-Object { $_.Trim() } | Sort-Object { $_.Length } -Descending

$here = (Get-Location).Path
$out  = Join-Path $here 'sorted'
$main = Join-Path $out '_main pictures'
$bad  = Join-Path $out '_unmatched'
New-Item -ItemType Directory -Force -Path $out | Out-Null

$pics = Get-ChildItem -LiteralPath $here -File | Where-Object { $_.Extension -match '^\.(png|jpe?g|webp)$' }
if (-not $pics) { Write-Host 'No pictures found in this folder.'; return }

$n = 0; $m = 0; $u = 0
$perShip = @{}
foreach ($f in $pics) {
    $base = $f.BaseName.Trim()
    $ship = $null
    foreach ($s in $ships) {
        if ($base -ieq $s -or $base.StartsWith($s + ' ', [StringComparison]::OrdinalIgnoreCase)) { $ship = $s; break }
    }
    if (-not $ship) {
        New-Item -ItemType Directory -Force -Path $bad | Out-Null
        Copy-Item -LiteralPath $f.FullName -Destination (Join-Path $bad $f.Name) -Force
        $u++; continue
    }
    if ($base -ieq $ship) {
        New-Item -ItemType Directory -Force -Path $main | Out-Null
        Copy-Item -LiteralPath $f.FullName -Destination (Join-Path $main $f.Name) -Force
        $m++; continue
    }
    # paint name = file name without the manufacturer (first word)
    $paint = ($base -replace '^\S+\s+', '')
    $dir = Join-Path $out $ship
    New-Item -ItemType Directory -Force -Path $dir | Out-Null
    Copy-Item -LiteralPath $f.FullName -Destination (Join-Path $dir ($paint + $f.Extension)) -Force
    $perShip[$ship] = 1 + [int]$perShip[$ship]
    $n++
}

Write-Host ''
Write-Host "Paints sorted : $n  (into $($perShip.Count) ship folders)"
Write-Host "Main pictures : $m  (in '_main pictures')"
Write-Host "Not matched   : $u  (in '_unmatched')"
Write-Host ''
Write-Host "Done: $out"
