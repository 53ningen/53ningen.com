---
title: "多段SSHがうまく通らないとき"
date: "2017-12-26T04:52:33+09:00"
category: "Programming"
tags: ["ssh"]
---
```
# 鍵の確認（1段目で確認）
ssh-add -L

# 想定してない鍵だったらlocalで追加して、SSHしなおす
ssh-add -L ~/.ssh/hoge_id_rsa
ssh -A target-host
```
