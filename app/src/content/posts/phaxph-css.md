---
title: "phax/ph-cssを使う"
date: "2016-10-09T19:43:08+09:00"
updated: "2024-12-31T02:55:34+09:00"
category: "Programming"
tags: ["Java", "CSS"]
---
[phax/ph-css](https://github.com/phax/ph-css) の使い方

```
// parsing css and get CSSOM
final CascadingStyleSheet css = CSSReader.readFromString(
                ".index h1,
" +
                ".index h2,
" +
                ".index h3,
" +
                ".index h4,
" +
                ".index h5,
" +
                ".index h6 {
" +
                "    font-family: \"ヒラギノ明朝 ProN W3\", \"HiraMinProN-W3\", serif;
" +
                "    font-size: large;
" +
                "}", ECSSVersion.CSS30);

// writing css
final String writtenCss = new CSSWriter(ECSSVersion.CSS30).getCSSAsString(css);
```

<img src="https://static.53ningen.com/wp-content/uploads/2016/10/21013042/b080e264-d67f-11e4-845e-c1f3fdff6678-e1537461042290.png" alt="b080e264-d67f-11e4-845e-c1f3fdff6678" width="828" height="490" class="aligncenter size-full wp-image-670" />

便利
