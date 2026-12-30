---
title: "AWS Lambda"
date: "2023-03-16T16:00:11+09:00"
updated: "2023-12-04T02:22:32+09:00"
---
 # Q&A
## 実行環境に関する Q&A
### ライフサイクルがどのようになっているのか知りたい

see: [Lambda execution environment](https://docs.aws.amazon.com/lambda/latest/dg/lambda-runtime-environment.html)

## 運用に関する Q&A
### 関数実行に要した時間を確認したい

- CloudWatch Logs に出力されるログに各種 Duration が REPORT として出力される
  -  Duration: ハンドラの実行に要した時間
  - Billed Duration: 課金対象の実行時間
  - Init Duration: コールドスタート時のみに出力される初期化に要した時間


```python
import time

time.sleep(1)

def lambda_handler(event, context):
    time.sleep(2)
    return {}
```

ログの例

```
# cold start
REPORT RequestId: ...	Duration: 1.54 ms	Billed Duration: 2 ms	Memory Size: 128 MB	Max Memory Used: 36 MB	Init Duration: 3117.04 ms
# hot start
REPORT RequestId: ... Duration: 1.09 ms	Billed Duration: 2 ms	Memory Size: 128 MB	Max Memory Used: 36 MB
```

### Snap Start が有効化な Java ランタイムでリストア時とそれ以外で実行時間に大きな差がでる

ハンドラ内でしか呼ばれていないコードパスにおいて高負荷なクラスロードが発生していないか切り分けを行う。

例えばハンドラ内の処理のうち可能なかぎり static イニシャライザにて同様の処理をあらかじめダミーで実行し、ひきつづきリストア時とそれ以外で実行時間に差がでるか確認をする。もし、実行時間が改善するならばそのなかにリストア後の初回実行時の実行時間に影響を及ぼすクラスロードなどがおこなわれる要因となる処理があると推定できる。

> SnapStart のメリットを最大限に活用するためにも、起動時のレイテンシーの原因となるクラスは、関数ハンドラーではなく、初期化コードに事前ロードしておくことをお勧めします。そうすることで、高負荷のクラスローディングに関連するレイテンシーが呼び出しパスから排除され、SnapStart での起動パフォーマンスが最適化されます。
> 初期化中にクラスを事前ロードできない場合は、ダミー呼び出しを使用してクラスを事前ロードすることをお勧めします。  
> [Lambda SnapStart を使用するためのベストプラクティス](https://docs.aws.amazon.com/ja_jp/lambda/latest/dg/snapstart-best-practices.html)


## 関連サービスに関する Q&A
### Lambda から RDS にクエリしたい

一般的に Lambda から RDS へ直接クエリする構成と、Lambda〜RDS 間に RDS Proxy を挟む構成が考えられる。

Lambda 関数の同時実行数が想定でき、かつ RDS の最大同時接続数を超えないのであれば単に Lambda から RDS へクエリする形で問題ないだろう。その一方で、次のようなケースにおいては RDS Proxy を利用して RDS の最大同時接続数の超過を防ぐことを検討すると良い。

- Lambda 関数へスパイク性の実行リクエストが想定され RDS 側の最大同時接続数を超えそうな場合
- Lambda 関数内での処理においてクエリ間に他の重い処理が含まれる場合

see also: [Amazon RDS Proxy の使用 - Amazon Relational Database Service](https://docs.aws.amazon.com/ja_jp/AmazonRDS/latest/UserGuide/rds-proxy.html)


# トピックス
## Java ランタイムにおける SnapStart

TODO


# 関連リンク

- [[2022年最新版]Lambdaの裏側教えます！！A closer look at AWS Lambda (SVS404-R) #reinvent | DevelopersIO](https://dev.classmethod.jp/articles/reinvent2020-session-svs404/)
