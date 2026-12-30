---
title: "PHPのスコープについて"
date: "2016-05-12T03:39:03+09:00"
updated: "2024-12-31T02:52:22+09:00"
category: "Programming"
tags: ["PHP"]
---
自分用メモ。PHP の block はスコープの単位とならない。この特徴を示す単純なコードは以下のようなもの。

```php
try {
    $a = "a";
} catch(Exception $e) {
    // do something
}

echo $a;
```

つまり以下のようなコードは冗長だということになる（ただ、個人的には上のコードわかりづらいと思う...）。

```php
$a;
try {
    $a = "a"
} catch (Exception $e) {
    // do something
}
echo $a;
```

他言語を書きながら、ふと PHP を書くと混乱するのでメモ。
