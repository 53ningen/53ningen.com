---
title: "Google Sheets API"
date: "2023-10-12T13:24:03+09:00"
updated: "2023-10-12T13:35:40+09:00"
---
# Q&A
## 値の抽出に関する Q&A
### 当該シートの値と他のシートの特定列の値をマッチさせ、そのシートの他の列の値を取得したい（JOIN）

```
# 当該シートEvent
eventId	eventDate	eventTitle
# 参照シートEvent
eventId	eventTitle

# eventTitle から Event!eventId を引く
=INDEX(Event!A:A, MATCH(C2, Event!B:B, 0), 0)
=IFERROR(INDEX(Event!A:A, MATCH(C2, Event!B:B, 0), 0), "")
```

## 配列に関する Q&A
### 配列を定義したい

```
# row 方向の配列
={"Kanami", "Julia"}
// ["Kanami", Julia"]

# column 方向の配列
={"Kanami"; "Julia"}
// [
//     "Kanami",
//     "Julia"
// ]
```

### 配列の n 番目の要素を取得する

```
=Index({"Kanami", "Julia"}, 1)
//=> "Kanami"

=Index({"Kanami"; "Julia"}, 1)
//=> "Kanami"
```
