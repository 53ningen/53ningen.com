---
title: "Amazon Web Services"
date: "2023-03-30T22:07:12+09:00"
updated: "2024-11-08T13:03:56+09:00"
---
AWS 全般に関する情報を羅列するページ。込み入ってきたらそれぞれ個別のページに切り出す。

# AWS 全般
## ネットワーク
### VPC から AWS サービスへの通信経路にについて知りたい

下記ドキュメント[1] に記載があるように以下のように分類できる

* VPC 内に VPC エンドポイントが作成されている場合: VPC エンドポイント経由の通信
* VPC 内に VPC エンドポイントが存在しない場合: 
  * AWS でホストされているインスタンスとサービス間の通信: IGW を経由し AWS のプライベートネットワークに閉じた通信
  * AWS ネットワークから AWS ネットワークへの通信: IGW を経由し AWS グローバルネットワークに閉じた通信（中国リージョンとのトラフィックを除く）

> [1] [よくある質問 - Amazon VPC | AWS](https://aws.amazon.com/jp/vpc/faqs/)  
> 2 つのインスタンスがパブリック IP アドレスを使用して通信する場合、またはインスタンスがパブリックな AWS のサービスエンドポイントと通信する場合、トラフィックはインターネットを経由しますか?
いいえ。パブリック IP アドレスを使用する場合、AWS でホストされているインスタンスとサービス間のすべての通信は AWS のプライベートネットワークを使用します。AWS ネットワークから発信され、AWS ネットワーク上の送信先を持つパケットは、AWS 中国リージョンとの間のトラフィックを除いて、AWS グローバルネットワークにとどまります。

# Amazon Redshift

- [Amazon Redshift Serverless 入門ガイド](https://docs.aws.amazon.com/ja_jp/redshift/latest/gsg/new-user-serverless.html)
- [Amazon Redshift 管理ガイド](https://docs.aws.amazon.com/ja_jp/redshift/latest/mgmt/welcome.html)
- [Amazon Redshift Overview【AWS Black Belt】 - YouTube](https://www.youtube.com/watch?v=xTDHFeUtYCg)


## Amazon Redshift とは

- ペタバイト規模のフルマネージドデータウェアハウスサービス
