$base64Images = @{
    'parke1.jpg' = '[BASE64_STRING_1]'
    'boya1.jpg' = '[BASE64_STRING_2]'
    'su1.jpg' = '[BASE64_STRING_3]'
    'elektrik1.jpg' = '[BASE64_STRING_4]'
    'cati1.jpg' = '[BASE64_STRING_5]'
}

foreach ($name in $base64Images.Keys) {
    [System.Convert]::FromBase64String($base64Images[$name]) | Set-Content -Path $name -Encoding Byte
}