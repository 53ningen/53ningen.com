---
title: "Amazon Q CLI"
date: "2025-07-28T16:20:34+09:00"
updated: "2025-07-30T02:21:24+09:00"
---
official document: [Using Amazon Q Developer on the command line](https://docs.aws.amazon.com/amazonq/latest/qdeveloper-ug/command-line.html)


## サポートされている言語

2025-08 現在、標準中国語、フランス後、ドイツ語、イタリア語、日本語、スペイン語、韓国語、ヒンディー語、ポルトガル語 などをサポートしている

> Amazon Q Developer provides multi-natural-language support for the Amazon Q Developer command-line interface (CLI). Some of the supported natural languages include Mandarin, French, German, Italian, Japanese, Spanish, Korean, Hindi, and Portuguese, with more languages available.

### プロファイルとコンテキスト

see also: [コンテキスト管理とプロファイル](https://docs.aws.amazon.com/ja_jp/amazonq/latest/qdeveloper-ug/command-line-context-profiles.html)

- **コンテキスト**
  - Q CLI がユーザーやシステムとやり取りする際に自動的に読みこんでおくファイル群を指す
  - 以下の 2 種類に分類できる
    - **グローバルコンテキスト**: すべてのプロファイルに適用されるファイル
    - **ワークスペースコンテキスト**: 現在のプロファイル固有のファイル
- **プロファイル**: 独自のワークスペースコンテキストを指定でき、作業時に切り替えることが可能
  - `/profile list`: プロファイルをリストできる
  - `/profile create/delete/rename`: プロファイルを作成・削除・リネームできる
  - `/profile set`: プロファイルを切り替えできる



## 利用できるコマンドラインオプション
### q translate

```
% q translate 現在時刻を ISO8601 形式で出力してください

  Shell · date -u +"%Y-%m-%dT%H:%M:%SZ"

% date -u +"%Y-%m-%dT%H:%M:%SZ"
2025-07-28T07:42:48Z
```


## 利用できるスラッシュコマンド

[Chat commands](https://docs.aws.amazon.com/amazonq/latest/qdeveloper-ug/command-line-chat-commands.html) に書かれているが一部をメモ

- `!`: シェルコマンド実行
- `/usage`: コンテキストウィンドウの使用状況を確認できる
- `/edit`: エディタでプロンプトを入力でき複数行のプロンプト入力に便利
- `/context`: 



## 設定ファイル

see also: [Understanding MCP configuration files](https://docs.aws.amazon.com/amazonq/latest/qdeveloper-ug/command-line-mcp-understanding-config.html)

- Global Configuration: ~/.aws/amazonq/mcp.json - Applies to all workspaces
- Workspace Configuration: .amazonq/mcp.json - Specific to the current workspace
