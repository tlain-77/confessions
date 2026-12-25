#!/bin/bash
# 在 ChatGPT 目录执行。仅供本地构建，不更改系统字体配置。
set -eu
base=.work/v2/fonts
mkdir -p "$base"
get_font(){
    local name=$1 url=$2 hash=$3
    if ! echo "$hash  $base/$name" | sha256sum -c --status 2>/dev/null; then
        curl --fail --location --retry 3 "$url" -o "$base/$name.tmp"
        echo "$hash  $base/$name.tmp" | sha256sum --check
        mv "$base/$name.tmp" "$base/$name"
    fi
}
get_font LXGWWenKai-Regular.ttf \
 'https://raw.githubusercontent.com/lxgw/LxgwWenKai/4becfb4d5cf0c92cfdb60a6e9b504bda43315325/fonts/TTF/LXGWWenKai-Regular.ttf' \
 '2d73eea94ad808999d90c0000c239a84a33b09d4bc6ab6c5b8bbf1eda8a7fc8b'
get_font CormorantGaramond.ttf \
 'https://raw.githubusercontent.com/google/fonts/5fcfd99f2fa4422991d29f4adae3f2f4b774f058/ofl/cormorantgaramond/CormorantGaramond%5Bwght%5D.ttf' \
 'b20b7d9626dd956b2c5e558692ad328b1f19e3275e2782db4fa07670d83f35e0'
