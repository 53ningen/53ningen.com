---
title: "バックエンドが S3 の terraform で init 時に profile 指定する"
date: "2018-02-10T20:58:34+09:00"
updated: "2024-12-31T02:54:35+09:00"
category: "Programming"
tags: ["terraform", "AWS", "S3"]
---
複数のクレデンシャルを使っているときに、デフォルトじゃないものに切り替える方法、毎回忘れて history 見てるのでメモ。紛らわしい...。
以下のように [partial configuration](https://www.terraform.io/docs/backends/config.html#partial-configuration) を用いて profile 指定してあげれば良い。

```
terraform init -backend-config="profile=${aws_profile}"
```

ただ、backend に直接記述してしまえば、そもそもあまりこういう心配しなくて良い。

```
terraform {
  backend "s3" {
    bucket         = "******"
    key            = "******"
    dynamodb_table = "******"
    region         = "ap-northeast-1"
    shared_credentials_file = "~/.aws/credentials"
    profile = "53ningen"
  }
}
```

公式ドキュメント的には[このあたり](https://www.terraform.io/docs/backends/types/s3.html#configuration-variables)を参照のこと
