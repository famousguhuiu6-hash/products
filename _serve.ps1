$root = "C:\Users\pC\OneDrive\Documents\Trae-CN\temp_20261228_01"
$port = 8080
$dataFile = Join-Path $root "products.json"
$listener = New-Object System.Net.HttpListener
$listener.Prefixes.Add("http://localhost:$port/")
try { $listener.Start() } catch { Write-Host "Port busy: $_"; exit 1 }
Write-Host "Serving $root at http://localhost:$port/"
$mime = @{ ".html"="text/html; charset=utf-8"; ".css"="text/css"; ".js"="application/javascript; charset=utf-8"; ".json"="application/json; charset=utf-8"; ".png"="image/png"; ".jpg"="image/jpeg"; ".svg"="image/svg+xml"; ".ico"="image/x-icon" }
while ($listener.IsListening) {
  $ctx = $listener.GetContext()
  $req = $ctx.Request
  $res = $ctx.Response
  $path = $req.Url.LocalPath
  $res.Headers.Add("Cache-Control", "no-store, no-cache, must-revalidate")
  $res.Headers.Add("Pragma", "no-cache")

  # حفظ المنتجات على السيرفر (من لوحة الإدارة)
  if ($req.HttpMethod -eq "POST" -and $path -eq "/api/products") {
    $reader = New-Object System.IO.StreamReader($req.InputStream, [System.Text.Encoding]::UTF8)
    $body = $reader.ReadToEnd()
    $reader.Close()
    [System.IO.File]::WriteAllText($dataFile, $body, [System.Text.Encoding]::UTF8)
    $res.ContentType = "text/plain; charset=utf-8"
    $ok = [System.Text.Encoding]::UTF8.GetBytes("OK")
    $res.OutputStream.Write($ok, 0, $ok.Length)
    $res.Close(); continue
  }

  # بيانات المنتجات المشتركة كملف JavaScript
  if ($path -eq "/data.js") {
    $res.ContentType = "application/javascript; charset=utf-8"
    $json = "null"
    if (Test-Path $dataFile -PathType Leaf) {
      $json = [System.IO.File]::ReadAllText($dataFile, [System.Text.Encoding]::UTF8)
      if ([string]::IsNullOrWhiteSpace($json)) { $json = "null" }
    }
    $out = "window.SEEKMAKO_SAVED = $json;"
    $b = [System.Text.Encoding]::UTF8.GetBytes($out)
    $res.OutputStream.Write($b, 0, $b.Length)
    $res.Close(); continue
  }

  if ($path -eq "/") { $path = "/index.html" }
  $file = Join-Path $root ($path.TrimStart("/"))
  if (Test-Path $file -PathType Leaf) {
    $ext = [System.IO.Path]::GetExtension($file).ToLower()
    $ct = if ($mime.ContainsKey($ext)) { $mime[$ext] } else { "application/octet-stream" }
    $bytes = [System.IO.File]::ReadAllBytes($file)
    $res.ContentType = $ct
    $res.OutputStream.Write($bytes, 0, $bytes.Length)
  } else {
    $res.StatusCode = 404
    $b = [System.Text.Encoding]::UTF8.GetBytes("404")
    $res.OutputStream.Write($b, 0, $b.Length)
  }
  $res.Close()
}
