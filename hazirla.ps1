# === Usta Eller Android WebView Projesi Kurucu ===
# HTML, CSS, JS ve resim klasörünü hazırlar.

$root = "C:\Users\$env:USERNAME\Desktop\UstaEllerApp"
$assets = "$root\app\src\main\assets"
$java = "$root\app\src\main\java\com\example\ustaellerapp"
$res = "$root\app\src\main\res\layout"

# Dizinleri oluştur
New-Item -ItemType Directory -Force -Path $assets, "$assets\images", $java, $res | Out-Null

# Ana HTML dosyasını yaz
$html = @"
<!DOCTYPE html>
<html lang="tr">
<head>
<meta charset="UTF-8">
<title>Kartal A.Ş | Usta Eller</title>
<link rel="stylesheet" href="style.css">
</head>
<body>
<header>
  <h1>Kartal A.Ş | Usta Eller</h1>
  <a href="https://wa.me/905394193117?text=Merhaba%2C%20Kartal%20A.%C5%9E%20|%20Usta%20Eller%20sitesinden%20yaz%C4%B1yorum" target="_blank">📞 Teklif Al</a>
</header>
<section>
  <h2>Hizmetler</h2>
  <p>Profesyonel tamirat ve tadilat çözümleri.</p>
</section>
<script src="script.js"></script>
</body>
</html>
"@
Set-Content "$assets\index.html" -Value $html -Encoding UTF8

# Basit CSS
$css = @"
body{font-family:'Poppins',sans-serif;background:#0f172a;color:#e0e0e0;text-align:center}
header{background:#1e293b;padding:40px;color:#00bcd4}
a{display:inline-block;margin-top:15px;background:#00bcd4;color:#fff;padding:10px 20px;border-radius:8px;text-decoration:none}
a:hover{background:#0097a7}
"@
Set-Content "$assets\style.css" -Value $css -Encoding UTF8

# JavaScript
$js = 'console.log("Kartal A.Ş | Usta Eller yüklendi 💪");'
Set-Content "$assets\script.js" -Value $js -Encoding UTF8

# Java kodu
$javaCode = @"
package com.example.ustaellerapp;

import androidx.appcompat.app.AppCompatActivity;
import android.os.Bundle;
import android.webkit.WebView;
import android.webkit.WebViewClient;

public class MainActivity extends AppCompatActivity {
    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        setContentView(R.layout.activity_main);
        WebView wv = findViewById(R.id.webView);
        wv.setWebViewClient(new WebViewClient());
        wv.getSettings().setJavaScriptEnabled(true);
        wv.loadUrl("file:///android_asset/index.html");
    }
}
"@
Set-Content "$java\MainActivity.java" -Value $javaCode -Encoding UTF8

# Layout XML
$xml = @"
<?xml version="1.0" encoding="utf-8"?>
<LinearLayout xmlns:android="http://schemas.android.com/apk/res/android"
    android:layout_width="match_parent"
    android:layout_height="match_parent"
    android:orientation="vertical">
    <WebView
        android:id="@+id/webView"
        android:layout_width="match_parent"
        android:layout_height="match_parent" />
</LinearLayout>
"@
Set-Content "$res\activity_main.xml" -Value $xml -Encoding UTF8

Write-Host "✅ UstaEllerApp klasörü masaüstüne hazırlandı. Android Studio'da File > Open ile açabilirsin." -ForegroundColor Green