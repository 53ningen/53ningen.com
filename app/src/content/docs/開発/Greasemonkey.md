---
title: "Greasemonkey"
date: "2023-04-04T16:56:32+09:00"
updated: "2023-10-05T03:10:18+09:00"
---
Greasemonkey に関するメモを集約するページ

# Q&A
## スクリプト作成に関する Q&A
### 特定のコンポーネントがレンダリングされるのを待ちたい

```js
(async function() {
    'use strict';

    const sleep = (ms) => {
        return new Promise(resolve => setTimeout(resolve, ms));
    }

    var elements = undefined
    while(true) {
        const es = document.getElementsByTagName("Table")
        if (!es) {
            await sleep(1000)
            continue
        } else {
            elements = es
            break
        }
    }
    // コンポーネントレンダリング後の処理を記述
    ...
})();

```

### 特定のパスだけで処理を行いたい

`window.location.pathname;` あたりを使って以下のように記述できる

```javascript
(async function() {
    'use strict';

    const currentPath = window.location.pathname;
    if (currentPath === "/path1") {
        ......
        return
    }

    if (currentPath === "/path2") {
        ......
        return
    }

})();
```

### ある要素をスクリプトから操作したい

なんらかの手段で要素を取得して `.click()` などでイベントを発生させればよい

```javascript
// Example:
document.getElementsByTagName("button")[0].click()
```


## スクリプトの設定に関する Q&A
### マッチする FQDN や URL を複数設定したい

単に `@match` を複数個指定すればよいだけ
