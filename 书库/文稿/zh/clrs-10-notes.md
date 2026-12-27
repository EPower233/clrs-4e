# 本章注记

原版第 367 页 · [English](../en/clrs-10-notes.md) · [目录](../目录.md)

<a id="b0"></a>

Aho、Hopcroft 和 Ullman [\[6\]](clrs-bibliography.md#b5) 以及 Knuth [\[259\]](clrs-bibliography-251.md#b8) 的著作都是学习基本数据结构的优秀参考书。还有许多教材既介绍基本数据结构，又介绍如何用某种特定的程序设计语言实现它们。这类教材有 Goodrich 和 Tamassia [\[196\]](clrs-bibliography-151.md#b45)、Main [\[311\]](clrs-bibliography-301.md#b10)、Shaffer [\[406\]](clrs-bibliography-401.md#b5) 以及 Weiss \[452, 453, 454\] 的著作。Gonnet 和 Baeza-Yates [\[193\]](clrs-bibliography-151.md#b42) 的著作提供了许多数据结构操作的性能实验数据。

<a id="b1"></a>

栈和队列作为计算机科学中的数据结构，其起源尚不明确，因为早在数字计算机问世之前，数学和使用纸质文书处理业务的实践中就已有相应的概念。Knuth [\[259\]](clrs-bibliography-251.md#b8) 提到，A. M. Turing 于 1947 年为实现子程序链接而开发了栈。

<a id="b2"></a>

基于指针的数据结构似乎也没有明确的发明人。据 Knuth 记述，早期采用磁鼓存储器的计算机似乎就已使用了指针。G. M. Hopper 于 1951 年开发的 A-1 语言用二叉树表示代数公式。Knuth 认为，A. Newell、J. C. Shaw 和 H. A. Simon 于 1956 年开发的 IPL-II 语言在认识到指针的重要性并推广其使用方面功不可没。1957 年他们开发的 IPL-III 语言包含了显式的栈操作。

<a id="b3"></a>

> [<sup>1</sup>](../../original/0.pdf#page=364) 由于这里定义的可合并堆支持 MINIMUM 和 EXTRACT-MIN，也可以称之为可合并最小堆。如果改为支持 MAXIMUM 和 EXTRACT-MAX，它就是可合并最大堆。
