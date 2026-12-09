# 生成压测用户与token CSV
# 用法: powershell -File gen_tokens.ps1
$base = "http://127.0.0.1:8081"
$redisCli = "D:\Redis-8.0.2-Windows-x64-msys2-with-Service\redis-cli.exe"
$prefix = "138000"  # 手机号 13800000001..13800000200
$count = 200

$phones = 1..$count | ForEach-Object { $prefix + ("{0:d5}" -f $_) }
"发送验证码: $count 个用户..."
foreach ($p in $phones) {
    try {
        Invoke-WebRequest -Uri "$base/user/code?phone=$p" -Method Post -UseBasicParsing -TimeoutSec 5 | Out-Null
    } catch {
        Write-Host "code fail: $p - $($_.Exception.Message)"
    }
}

# 一次性从Redis读取全部验证码
"读取验证码..."
Start-Process -FilePath $redisCli -ArgumentList "-h","127.0.0.1","-p","6379","keys","login:code:1380000*" `
    -RedirectStandardOutput "$env:TEMP\keys.txt" -NoNewWindow -Wait
$keys = Get-Content "$env:TEMP\keys.txt" | Where-Object { $_ -ne "" }
"找到 $($keys.Count) 个验证码key"
$argList = @("-h","127.0.0.1","-p","6379","mget") + $keys
Start-Process -FilePath $redisCli -ArgumentList $argList `
    -RedirectStandardOutput "$env:TEMP\codes.txt" -NoNewWindow -Wait
$codes = Get-Content "$env:TEMP\codes.txt" | Where-Object { $_ -ne "" }
"找到 $($codes.Count) 个验证码"

# key与value按顺序对应: phone -> code
$phoneCode = @{}
for ($i = 0; $i -lt $keys.Count; $i++) {
    $phone = ($keys[$i] -split ':')[-1].Trim()
    $code = $codes[$i].Trim('"')
    $phoneCode[$phone] = $code
}

# 逐个登录收集token
"登录收集token..."
$tokens = New-Object System.Collections.Generic.List[string]
$idx = 0
foreach ($p in $phones) {
    $code = $phoneCode[$p]
    if (-not $code) { Write-Host "no code for $p"; continue }
    try {
        $body = '{"phone":"' + $p + '","code":"' + $code + '"}'
        $r = (Invoke-WebRequest -Uri "$base/user/login" -Method Post -Body $body -ContentType "application/json" -UseBasicParsing -TimeoutSec 5).Content
        $token = ($r | ConvertFrom-Json).data
        if ($token) { $tokens.Add($token); $idx++ }
    } catch {
        Write-Host "login fail: $p - $($_.Exception.Message)"
    }
}

$csvPath = Join-Path $PSScriptRoot "tokens.csv"
$tokens | Set-Content -Path $csvPath -Encoding ascii
"完成: $idx 个token已写入 $csvPath"
