# 本章注记

原版第 416–417 页 · [English](../en/clrs-11-notes.md) · [目录](../目录.md)

<a id="b0"></a>

Knuth [\[261\]](clrs-bibliography-251.md#b10) 以及 Gonnet 和 Baeza-Yates [\[193\]](clrs-bibliography-151.md#b42) 的著作是分析散列算法的优秀参考书。Knuth 认为 H. P. Luhn (1953) 发明了散列表以及用来解决冲突的链接法。大约在同一时期，G. M. Amdahl 提出了开放寻址的思想。随机预言机的概念由 Bellare 等人 [\[43\]](clrs-bibliography.md#b42) 提出。Carter 和 Wegman [\[80\]](clrs-bibliography-51.md#b29) 于 1979 年提出了全域散列函数族的概念。

<a id="b1"></a>

Dietzfelbinger 等人 [\[113\]](clrs-bibliography-101.md#b12) 发明了乘移散列函数，并给出了[定理 11.5](clrs-11-3.md#b85) 的证明。Thorup [\[437\]](clrs-bibliography-401.md#b36) 作了推广和进一步的分析。Thorup [\[438\]](clrs-bibliography-401.md#b37) 给出了一个简单的证明，说明采用 5 重独立散列的线性探查每次操作只需要常量的期望时间。Thorup 还介绍了如何在采用线性探查的散列表中进行删除。

<a id="b2"></a>

Fredman、Komlós 和 Szemerédi [\[154\]](clrs-bibliography-151.md#b3) 为静态集合设计了一种完全散列方案。之所以称为“完全”，是因为它避免了所有冲突。Dietzfelbinger 等人 [\[114\]](clrs-bibliography-101.md#b13) 将这一方法推广到动态集合，使插入和删除操作的摊还期望时间为 <em>O</em>(1)。

<a id="b3"></a>

wee 散列函数以 RC6 加密算法 [\[379\]](clrs-bibliography-351.md#b28) 为基础。Leiserson 等人 [\[292\]](clrs-bibliography-251.md#b41) 提出了一种“RC6MIX”函数，与 wee 散列函数基本相同。他们给出了实验依据，表明这个函数具有良好的随机性，并给出了一种用于处理变长输入的“DOTMIX”函数。Bellare 等人 [\[42\]](clrs-bibliography.md#b41) 分析了密码分组链接消息认证码的安全性。由这一分析可推知，wee 散列函数具有所需的伪随机性。

<a id="b4"></a>

> [<sup>1</sup>](../../original/0.pdf#page=372) 定义“平均情况”时需要谨慎。我们是在假定键服从某种输入分布，还是在随机选择散列函数本身？这两种做法我们都会考虑，但重点放在使用随机选取的散列函数上。

<a id="b5"></a>

> [<sup>2</sup>](../../original/0.pdf#page=387) 在文献中，(<em>c</em>/<em>m</em>)-全域散列函数有时称为 <em>c</em>-全域散列函数或 <em>c</em>-近似全域散列函数。本书统一使用 (<em>c</em>/<em>m</em>)-全域的记法。
