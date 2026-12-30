---
title: "GenAI 関連メモ"
date: "2025-05-10T02:11:14+09:00"
updated: "2025-05-12T17:22:47+09:00"
---
- GenAI についての情報量が死ぬほど多くて結局何もわからない
- ブックマークしてるだけでは自分のなかに知識が蓄積されない
- 各サイトにどんなことが書いてあって、どんなことを思ったのかを分野別にメモっていくことにより将来疑問が生じたときにすぐに参照できる状態としておく

# LLM そのものに関するトピック
## そもそも LLM とはなにか

```twitter
1908019258631881051
```

## RAG とはなにか

[What is RAG · AutoRAG](https://developers.cloudflare.com/autorag/concepts/what-is-rag/?ref=voluntas.ghost.io)

## MCP とはなにか

- なにか的情報
  - [Introduction - Model Context Protocol](https://modelcontextprotocol.io/introduction)
  - [awslabs/mcp: AWS MCP Servers — specialized MCP servers that bring AWS best practices directly to your development workflow](https://github.com/awslabs/mcp)
  - [AI エージェントを仕組みから理解する](https://zenn.dev/dinii/articles/ai-agent-demystified)
- 使い方的情報
  - [AppleのMCPでClaudeやCursorからMacを動かす？｜ryosan💪](https://note.com/kyonoryosan/n/ne1144eaecb77)

## 最小の MCP 実装

[最小限のMCP Host/Client/Serverをスクラッチで実装する](https://zenn.dev/razokulover/articles/9a0aee8ceb9f3f)

### MCP とはなにか

- MCP は Model Context Protocol の略
- LLM アプリケーションにおける**Host、Client、Server 間のやり取り**を管理する**プロトコル**
- メッセージフォーマットとして**JSON-RPC**を用い、**stdio や Streamable HTTP**などの通信手段を推奨
- Client と Server 間の通信には、**Initialization、Operation、Shutdown**の 3 つのフェーズがある
- Host はユーザー入力と LLM とのやり取りを管理し、その結果をユーザーに示す役割を担う
- MCP Client は MCP Server に対してリクエストを送り Host に結果を返す
- MCP Server は Client からのリクエストを受けて所定の処理を行い Client に結果を返す
- 初期化フェーズが完了するまで、PING/LOGGING 以外のメッセージ送信は制限される

### MCP はなんの役に立つのか

- LLM が**外部の機能（Tool）を実行**することを可能にする。例として、指定された面数の**サイコロを振る**といった機能の実装がある
- LLM アプリケーションが、ユーザー入力に基づき LLM に次に何をすべきかを判断させ、その結果として**MCP サーバーの Tool を実行**するといった処理の流れを実現する
- **コーディングエージェント**のように、LLM が外部システムと連携して特定のタスクを行うアプリケーションで利用される
- LLM アプリケーション（Host/Client）が、外部サービス（MCP Server）が提供する利用可能な Tool を**一覧取得（list_tools）**したり、特定の Tool を**呼び出して実行（call_tool）**したりするための**標準的な仕組み**を提供する
- SDK を利用する場合、開発者は低レベルな Client/Server 間の通信処理を自身で実装する必要がなく、**Tool の定義に集中**できるようになる
- 最新の仕様では**Authorization**に関する機能も追加されており、セキュリティの側面も考慮されている
- 仕様に基づいた実装レベルでの学習を通じて、MCP の理解を深めることができる





## 言語処理について学びたい

- [言語処理100本ノック 2025 (Rev 1) — 言語処理100本ノック 2025](https://nlp100.github.io/2025/ja/index.html)



# ソフトウェア開発への応用に関するトピック
## Claude Code による Agentic Coding

[Claude Code Best Practices \ Anthropic](https://www.anthropic.com/engineering/claude-code-best-practices)

- Claude Code とは
  - Anthropic が開発した、agentic coding のためのコマンドラインツール
- この記事に書かれてることのさわり
  - ツールのセットアップ方法
  - bashツールの活用/MCPの活用/カスタムスラッシュコマンドの作成 など外部との連携
  - ツールを使った一般的なワークフロー
    - 探求、計画、コード、コミット
    - テストを書く、コミット；コード、反復、コミット
    - コードを書く、結果をスクリーンショット、反復 etc...
  - ほか、高度な話題が続く

@t_wada さんのツイートから発見した記事: [Takuto Wada on X: "過去に何回も「死んだ」と言われてきた（その都度生き残ってきた）テスト駆動開発が、 agentic coding 時代になって AI の暴走を防ぐガードレール技術としてさらに脚光を浴びることになるとは https://t.co/0OaD6n3mf5" / X](https://x.com/t_wada/status/1920762347741737416)


## Figma がそのままウェブサイトになる

[Figma on X: "Introducing Figma Sites Take your designs straight to the web. With code and AI coming soon. Source: us #Config2025 https://t.co/S7Gc3cyvPJ" / X](https://x.com/figma/status/1920156302090908143)

## 3D モデルの作成

- [【MCPのトリセツ #12】Blender MCP Server: 会話で Blender を操作し3Dモデルを作成](https://zenn.dev/takna/articles/mcp-server-tutorial-12-blender)
- [MCP 3Dプリンターサーバー | Glama](https://glama.ai/mcp/servers/@DMontgomery40/mcp-3D-printer-server?locale=ja-JP)

# 業務活用に関するトピック
## ドキュメントのデータベース化

[製品ドキュメントは読むのではなく質問する時代](https://voluntas.ghost.io/ask-instead-of-read-product-docs/)

> [V on X: "製品ドキュメントは読むのではなく質問する時代 https://t.co/mcknGjUJ3z シンプルな RAG を作って、MCP 経由で VS Code の GitHub Copilot から自社製品ドキュメントについて質問できるようにする仕組みを作っている話を書きました。2 分で読めます。とても良い感じです。" / X](https://x.com/voluntas/status/1909839918421229751)

## 資料作成

https://x.com/hAru_mAki_ch/status/1896533569968984546

## 旅行

[LLM時代の海外旅行 - ML_BearのKaggleな日常](https://naotaka1128.hatenadiary.jp/entry/trip_with_llm)



## 活用事例リンク集

- [生成AI、どう使う？ プレイド社内LT会で活用のヒントを探ってみた！](https://tech.plaid.co.jp/plaid-generative-ai-lt-report)
  - 採用面談の日程調整
  - お客さんの商品データを検索
  - Cline + ChatGPT 4o 画像生成を使ったOSS開発
  - 生成AIにサポートサイトドキュメントを書かせて公開
  - ボランティアのイベント告知サイトの更新をClineを使ってほぼ自動化
  - AI開発基盤
  - セキュリティレビュー
  - 組織サーベイの分析




# プロンプトに関するトピック
## LLM サービスのベースとなるプロンプト

[jujumilk3/leaked-system-prompts: Collection of leaked system prompts](https://github.com/jujumilk3/leaked-system-prompts)

本当かどうかは知らないが LLM サービスのベースとなるプロンプトがたくさん転がってるリポジトリ

## 出力形式の制御について

[LLMにJSONやソースコードを出力させるStructured Generationの技術 - NTT Communications Engineers' Blog](https://engineers.ntt.com/entry/202503-structured-generation/entry)


# サービスに関するトピック
## Bedrock における RAG 評価機能と LLM-as-a-Judge 機能

[Amazon Bedrock の新しい RAG 評価機能と LLM-as-a-Judge 機能 | Amazon Web Services ブログ](https://aws.amazon.com/jp/blogs/news/new-rag-evaluation-and-llm-as-a-judge-capabilities-in-amazon-bedrock/)

# 評価手法に関するトピック
## LLM アプリケーションの評価手法入門

[LLMアプリケーションの評価入門〜基礎から運用まで徹底解説〜](https://zenn.dev/pharmax/articles/df59290ba875ff)

* プログラミングは明確なルール・条件に基づいて動作するが、生成 AI はプロンプトベースの指示による意図しない出力やハルシネーションなどが発生しうるため **目的を達成できているかどうかの評価が実用上必要
* 評価対象には LLM モデルそのものファインチューニングしたモデルなどがあるが、LLM アプリケーションを作成する上では「目的を達成できているかどうか」が評価対象となる
  * 分類→分類に応じた出力といったようにプロンプトが別れていればそれぞれのモジュールを評価できる
* 評価方法にはオンライン評価とオフライン評価がある
  * **オフライン評価**: 事前準備したデータセットで評価
  * **オンライン評価**: 機能稼働後、実ユーザーの反応やトラフィックで評価
* 評価指標はいくつかのレイヤーに分けることができる
  * **レベル1**: LLM 機能・アプリケーションそのものの評価
    * 出力の評価（Grand Truth 比較、妥当性評価）
    * レイテンシーなどの非機能要件の評価
* **レベル2**: ユーザーの反応や挙動の評価（Good/Bad ボタン、クリック率など）
  * LLM 機能以外の UX にも影響され、KPI の先行指標となりうる
* **レベル3**: **KPI 向上評価（購入率、継続率、生産性向上など）**

see also: [LLMプロダクト開発における独自評価基準とデータセットの作り方の考察](https://zenn.dev/gaudiy_blog/articles/ba06e37d226182)


## Bedrock における MCP の活用

[Amazon Bedrock Agents で MCP サーバーを活用する | Amazon Web Services ブログ](https://aws.amazon.com/jp/blogs/news/harness-the-power-of-mcp-servers-with-amazon-bedrock-agents/)



## LLM-as-a-Judge を利用した LLM の評価

[LLMによるLLMの評価「LLM-as-a-Judge」入門〜基礎から運用まで徹底解説](https://zenn.dev/pharmax/articles/2d07bf0498e212)

* LLM の評価観点 _(TrustLLM: Trustworthiness in Large Language Models より)_
  * 真実性
  * 安全性
  * 公平性
  * 堅牢性
  * プライバシー
  * 機械倫理
  * アプリケーションにあった品質評価
* LLM-as-a-Judge は LLM アプリの出力に対して例えば下記のような評価を LLM に行わせる
  * **ニ値分類**: ある条件を満たしているか Yes/No で判断させる
  * **回帰**: 条件 A を満たしていれば +X 点、条件 B を満たしていれば +Y 点というような形で点数評価させる


## promptfoo を利用した LLM アプリの評価

[Intro | promptfoo](https://www.promptfoo.dev/docs/intro/)
