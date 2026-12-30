# 算法导论（原书第 4 版）

[在线阅读](https://epower233.github.io/clrs-4e/) · [版本说明与校对记录](https://epower233.github.io/clrs-4e/proof/index.html) · [无脚本版目录](https://epower233.github.io/clrs-4e/书库/静态/index.html) · [Markdown 文稿](./public/书库/文稿/目录.md) · [EPower 的计算机书架](https://github.com/EPower233/EPower-Books)

Thomas H. Cormen、Charles E. Leiserson、Ronald L. Rivest、Clifford Stein 著。英文第 4 版是正文、伪代码和题号的依据。中文为新译，中文第 3 版仅供参校。

## 从一道练习开始

教材含 35 章和附录 A–D。先读 [2.1 插入排序](https://epower233.github.io/clrs-4e/read/clrs-2-1.html)，再试着用循环不变式证明[练习 2.1-2 中的 SUM-ARRAY](https://epower233.github.io/clrs-4e/read/clrs-2-1.html#b46) 正确。可对照[习题解答](https://epower233.github.io/clrs-4e/read/clrs-sup-3-s-2-1-2.html)和[教师手册](https://epower233.github.io/clrs-4e/read/clrs-sup-2-s-2-1-2.html)，也可回看[第 2 章讲义](https://epower233.github.io/clrs-4e/read/clrs-sup-1-l-2-1.html)。全书 1,093 道练习与思考题中，574 道附有解答链接。

## 版本与出处

教材、讲义、教师手册、习题解答分别收录 314、124、704、584 节。按主题查阅[版本对应](https://epower233.github.io/clrs-4e/proof/catalog-1.html)，按原书页码核对 [136 条校注](https://epower233.github.io/clrs-4e/proof/notes-1.html)和 [8 处保留英文的段落](https://epower233.github.io/clrs-4e/proof/kept-1.html)。各册页码分别从第 1 页算起。译文和推导尚未逐项复核。

版权与出版信息见[教材](https://epower233.github.io/clrs-4e/read/clrs-copyright.html)、[讲义](https://epower233.github.io/clrs-4e/read/clrs-sup-1-imprint.html)、[教师手册](https://epower233.github.io/clrs-4e/read/clrs-sup-2-imprint.html)和[习题解答](https://epower233.github.io/clrs-4e/read/clrs-sup-3-imprint.html)。四册均注明 © 2022 Massachusetts Institute of Technology。

## 阅读与检索

有两种语言的章节可选“中文”“English”或“中英对照”。对照时，宽屏左右并排，窄屏上下排列，两种语言随页面一起滚动。

按 `Ctrl+K`、`⌘K` 或 `/` 搜索全书。打开 **Aa** 可调字号、行距和纸色，也可打开“单页与打印版”。用“书签与笔记”标记段落，回到首页可继续阅读。进度、书签和笔记保存在当前浏览器。

## 本地预览

在仓库根目录使用 Node.js 22，以下命令适用于 Bash。

```sh
npm ci
export PAGES_BASE_PATH=/clrs-4e/
npm run build
npm run preview
```

打开终端显示的预览地址。若从网站根路径提供内容，将 `PAGES_BASE_PATH` 设为 `/`。
