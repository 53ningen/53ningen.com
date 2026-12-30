---
title: ".htpasswd ファイルの生成コマンドメモ"
date: "2018-02-03T02:39:57+09:00"
category: "Programming"
tags: ["httpd"]
---
ごくたまにしかやらなすぎて毎回ググってるので、メモっておく

- document: https://httpd.apache.org/docs/2.4/programs/htpasswd.html

```
 htpasswd -n [user_name]
```

- `-n`: Don't update file; display results on stdout.

はい。
