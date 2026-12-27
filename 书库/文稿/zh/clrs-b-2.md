# B.2 关系

原版第 1490–1493 页 · [English](../en/clrs-b-2.md) · [目录](../目录.md)

[参校 · 中文第 3 版 · B.2 关系](../../references/clrs.pdf#page=696)

<a id="b0"></a>

两个集合 <em>A</em> 和 <em>B</em> 上的二元关系 <em>R</em> 是笛卡儿积 <em>A</em>×<em>B</em> 的一个子集。若 (<em>a</em>, <em>b</em>) ∈ <em>R</em>，有时就写作 <em>a R b</em>。说 <em>R</em> 是集合 <em>A</em> 上的二元关系，是指 <em>R</em> 是 <em>A</em> × <em>A</em> 的子集。例如，自然数集上的“小于”关系就是集合 {(<em>a</em>, <em>b</em>) : <em>a, b</em> ∈ ℕ 且 <em>a</em> &lt; <em>b</em>}。集合 <em>A</em><sub>1</sub>, <em>A</em><sub>2</sub>，…，<em>A</em><sub><em>n</em></sub> 上的 <em>n</em> 元关系是 <em>A</em><sub>1</sub> × <em>A</em><sub>2</sub> × … × <em>A</em><sub><em>n</em></sub> 的一个子集。

<a id="b1"></a>

称二元关系 <em>R</em> ⊆ <em>A</em> × <em>A</em> 具有自反性，如果 <em>a R a</em>

<a id="b2"></a>

对所有 <em>a</em> ∈ <em>A</em> 都成立。例如，“=”和“≤”都是 ℕ 上的自反关系，而“&lt;”不是。称关系 <em>R</em> 具有对称性，如果以下蕴含关系

<a id="b3"></a>

由 <em>a R b</em> 可推出 <em>b R a</em>

<a id="b4"></a>

对所有 <em>a, b</em> ∈ <em>A</em> 都成立。例如，“=”具有对称性，而“&lt;”和“≤”都不具有对称性。称关系 <em>R</em> 具有传递性，如果以下蕴含关系

<a id="b5"></a>

由 <em>a R b</em> 和 <em>b R c</em> 可推出 <em>a R c</em>

<a id="b6"></a>

对所有 <em>a, b, c</em> ∈ <em>A</em> 都成立。例如，“&lt;”“≤”和“=”都是传递关系，而关系 <em>R</em> = {(<em>a</em>, <em>b</em>) : <em>a, b</em> ∈ ℕ 且 <em>a</em> = <em>b</em> − 1} 不具有传递性，因为由 3 <em>R</em> 4 和 4 <em>R</em> 5 不能推出 3 <em>R</em> 5。

<a id="b7"></a>

具有自反性、对称性和传递性的关系称为等价关系。例如，“=”是自然数集上的等价关系，而“&lt;”不是。若 <em>R</em> 是集合 <em>A</em> 上的等价关系，则对 <em>a</em> ∈ <em>A</em>，<em>a</em> 的等价类是集合 \[<em>a</em>\] = {<em>b</em> ∈ <em>A</em> : <em>a R b</em>}，即与 <em>a</em> 等价的所有元素的集合。例如，若定义 <em>R</em> = {(<em>a</em>, <em>b</em>) : <em>a, b</em> ∈ ℕ 且 <em>a</em> + <em>b</em> 是偶数}，则 <em>R</em> 是等价关系，因为 <em>a</em> + <em>a</em> 是偶数（自反性），由 <em>a</em> + <em>b</em> 是偶数可推出 <em>b</em> + <em>a</em> 是偶数（对称性），由 <em>a</em> + <em>b</em> 和 <em>b</em> + <em>c</em> 均为偶数可推出 <em>a</em> + <em>c</em> 是偶数（传递性）。4 的等价类是 [\[4\]](clrs-bibliography.md#b3) = {0, 2, 4, 6,…}，3 的等价类是 [\[3\]](clrs-bibliography.md#b2) = {1, 3, 5, 7,…}。下面给出关于等价类的一条基本定理。

<a id="b8"></a>

> 定理 B.1（等价关系与划分等价）

<a id="b9"></a>

集合 <em>A</em> 上任意等价关系 <em>R</em> 的各个等价类构成 <em>A</em> 的一个划分，而 <em>A</em> 的任意一个划分都确定了 <em>A</em> 上的一个等价关系，该划分中的各个集合就是这个等价关系的等价类。

<a id="b10"></a>

证明　先证第一部分。需要证明 <em>R</em> 的各个等价类非空、两两不相交，且其并为 <em>A</em>。由于 <em>R</em> 具有自反性，故 <em>a</em> ∈ \[<em>a</em>\]，因此各等价类都非空。此外，由于每个元素 <em>a</em> ∈ <em>A</em> 都属于等价类 \[<em>a</em>\]，所有等价类的并就是 <em>A</em>。剩下只需证明各等价类两两不相交，即如果两个等价类 \[<em>a</em>\] 和 \[<em>b</em>\] 有一个公共元素 <em>c</em>，那么它们实际上是同一个集合。假设 <em>a R c</em> 且 <em>b R c</em>。由对称性得 <em>c R b</em>，再由传递性得 <em>a R b</em>。于是对任意元素 <em>x</em> ∈ \[<em>a</em>\]，都有 <em>x R a</em>，再由传递性得 <em>x R b</em>，因此 \[<em>a</em>\] ⊆ \[<em>b</em>\]。类似地，\[<em>b</em>\] ⊆ \[<em>a</em>\]，故 \[<em>a</em>\] = \[<em>b</em>\]。

<a id="b11"></a>

再证第二部分。设 A = {<em>A</em><sub><em>i</em></sub>} 是 <em>A</em> 的一个划分，定义 <em>R</em> = {(<em>a</em>, <em>b</em>): 存在 <em>i</em>，使得 <em>a</em> ∈ <em>A</em><sub><em>i</em></sub> 且 <em>b</em> ∈ <em>A</em><sub><em>i</em></sub>}。我们断言，<em>R</em> 是 <em>A</em> 上的等价关系。由于 <em>a</em> ∈ <em>A</em><sub><em>i</em></sub> 可推出 <em>a R a</em>，自反性成立。若 <em>a R b</em>，则 <em>a</em> 和 <em>b</em> 属于同一集合 <em>A</em><sub><em>i</em></sub>，因而 <em>b R a</em>，所以对称性成立。若 <em>a R b</em> 且 <em>b R c</em>，则这三个元素都在同一集合 <em>A</em><sub><em>i</em></sub> 中，所以 <em>a R c</em>，传递性成立。要说明该划分中的各个集合就是 <em>R</em> 的等价类，只需注意，若 <em>a</em> ∈ <em>A</em><sub><em>i</em></sub>，则由 <em>x</em> ∈ \[<em>a</em>\] 可推出 <em>x</em> ∈ <em>A</em><sub><em>i</em></sub>，由 <em>x</em> ∈ <em>A</em><sub><em>i</em></sub> 又可推出 <em>x</em> ∈ \[<em>a</em>\]。▪

<a id="b12"></a>

若以下条件成立，就称集合 <em>A</em> 上的二元关系 <em>R</em> 具有反对称性。

<a id="b13"></a>

由 <em>a R b</em> 和 <em>b R a</em> 可推出 <em>a</em> = <em>b</em>。

<a id="b14"></a>

例如，自然数集上的“≤”关系具有反对称性，因为由 <em>a</em> ≤ <em>b</em> 和 <em>b</em> ≤ <em>a</em> 可推出 <em>a</em> = <em>b</em>。具有自反性、反对称性和传递性的关系称为偏序，定义了偏序的集合称为偏序集。例如，若把每个人也视为自己的后代，那么“是……的后代”就是全体人构成的集合上的一个偏序。

<a id="b15"></a>

偏序集 <em>A</em> 中可能不存在这样一个“最大”元素 <em>a</em>，使得对所有 <em>b</em> ∈ <em>A</em> 都有 <em>b R a</em>。相反，集合中可能有多个极大元素 <em>a</em>，对每个这样的元素，都不存在满足 <em>b</em> ≠ <em>a</em> 且使 <em>a R b</em> 成立的 <em>b</em> ∈ <em>A</em>。例如，一批大小各异的箱子中可能有好几个极大箱子，它们都装不进其他任何一个箱子里，却没有一个“最大”箱子能装下其他任意一个箱子。<sup>3</sup>

<a id="b16"></a>

若对所有 <em>a, b</em> ∈ <em>A</em> 都有 <em>a R b</em> 或 <em>b R a</em>（或两者都成立），即 <em>A</em> 中任意两个元素之间都有关系 <em>R</em>，就称集合 <em>A</em> 上的关系 <em>R</em> 是完全关系。兼为完全关系的偏序称为全序或线性序。例如，“≤”是自然数集上的全序，而“是……的后代”这一关系并非全体人构成的集合上的全序，因为有些人彼此都不是对方的后代。具有传递性但未必具有对称性或反对称性的完全关系称为全预序。

<a id="b17"></a>

### 练习

<a id="b18"></a>

<strong>B.2-1</strong> 证明 ℤ 的所有子集上的子集关系“⊆”是偏序，但不是全序。

<a id="b19"></a>

<strong>B.2-2</strong> 证明对任意正整数 <em>n</em>，“模 <em>n</em> 同余”都是整数集上的等价关系。（若存在整数 <em>q</em> 使得 <em>a</em> − <em>b</em> = <em>qn</em>，就称 <em>a</em> = <em>b</em> (mod <em>n</em>)。）这一关系把整数集划分成哪些等价类？

<a id="b20"></a>

<strong>B.2-3</strong> 分别举出满足以下条件的关系的例子。

<a id="b21"></a>

a. 具有自反性和对称性，但不具有传递性，

<a id="b22"></a>

b. 具有自反性和传递性，但不具有对称性，

<a id="b23"></a>

c. 具有对称性和传递性，但不具有自反性。

<a id="b24"></a>

<strong>B.2-4</strong> 设 <em>S</em> 是有限集，<em>R</em> 是 <em>S</em> × <em>S</em> 上的等价关系。证明若 <em>R</em> 还具有反对称性，则 <em>S</em> 关于 <em>R</em> 的等价类都是单元素集。

<a id="b25"></a>

<strong>B.2-5</strong> Narcissus 教授声称，如果关系 <em>R</em> 具有对称性和传递性，那么它也具有自反性。他给出了如下证明。由对称性，<em>a R b</em> 可推出 <em>b R a</em>。因此，由传递性可得 <em>a R a</em>。教授说得对吗？
