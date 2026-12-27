# 18.3 从 B 树中删除键

原版第 675–679 页 · [English](../en/clrs-18-3.md) · [目录](../目录.md)

[参校 · 中文第 3 版 · 18.3 从B树中删除关键字](../../references/clrs.pdf#page=300)

<a id="b0"></a>

从 B 树中删除键与插入键类似，但稍微复杂一些，因为可以从任意结点中删除键，并不限于叶结点，而且从内部结点中删除键时必须重新安排该结点的孩子。与插入时一样，必须防止删除操作产生一棵结构上违反 B 树性质的树。正如插入时不能让结点变得太大一样，删除时也不能让结点变得太小（根例外，它所含的键数允许少于规定的最小值 <em>t</em> − 1）。采用简单的插入算法时，如果通往插入位置的路径上有某个结点已满，就可能需要回溯。类似地，采用简单的删除方法时，如果通往删除位置的路径上有某个结点（根除外）的键数已达最小值，也可能需要回溯。

<a id="b1"></a>

过程 B-TREE-DELETE 从以 <em>x</em> 为根的子树中删除键 <em>k</em>。第 325 页的过程 TREE-DELETE 和第 348 页的过程 RB-DELETE 接受的是待删除的结点，这个结点大概是先前查找的结果，而 B-TREE-DELETE 则把对键 <em>k</em> 的查找与删除过程结合起来。为什么要在 B-TREE-DELETE 中将查找和删除结合起来呢？正如 B-TREE-INSERT 只需沿树向下走一趟，就能防止任何结点过满（键数超过 2<em>t</em> − 1）一样，B-TREE-DELETE 也只需沿树向下走一趟，在查找并最终删除该键的同时，防止任何结点的键数不足（少于 <em>t</em> − 1）。

<a id="b2"></a>

为防止任何结点的键数不足，B-TREE-DELETE 在设计上保证，每当它对结点 <em>x</em> 递归调用自身时，调用之际 <em>x</em> 中的键数都至少等于最小度数 <em>t</em>。（尽管根的键数可能少于 <em>t</em>，且可以从根发起递归调用，但递归调用不会以根为对象。）这一条件要求的键数比通常的 B 树条件规定的最少键数多 1，因此在对某个孩子进行递归调用之前，可能必须先从 <em>x</em> 向该孩子移动一个键（同时保证 <em>x</em> 仍至少有规定的最少键数 <em>t</em> − 1）。这样，只需沿树向下走一趟就能完成删除，无须再沿树向上回溯。

<a id="b3"></a>

这里描述过程 B-TREE-DELETE(<em>T</em>, <em>k</em>) 如何从 B 树 <em>T</em> 中删除键 <em>k</em>，省略详细的伪代码。我们考察[图 18.8](clrs-18-3.md#b4) 所示的三种情形，分别对应于查找到达叶结点、含有键 <em>k</em> 的内部结点以及不含键 <em>k</em> 的内部结点。如前所述，在这三种情形下，结点 <em>x</em> 都至少有 <em>t</em> 个键（当 <em>x</em> 为根时可能例外）。情形 2 和 3 中，<em>x</em> 为内部结点，这两种情形的处理保证递归沿 B 树向下进行时始终具备这一性质。

<a id="b4"></a>

![Figure 18.8 Deleting keys from a B-tree. The minimum degree for this B-tree is t = 3, s…](../../assets/clrs/i10321.jpg)

<a id="b5"></a>

![Figure 18.8 (d)–(f) · 重绘 / reconstructed from the English caption](../../assets/verified/clrs-18-8-d-f.svg)

<a id="b6"></a>

<strong>[图 18.8](clrs-18-3.md#b4)</strong> 从 B 树中删除键。这棵 B 树的最小度数为 <em>t</em> = 3，因此除根以外，每个结点都必须至少有 2 个键。蓝色结点是删除过程中被修改的结点。（a）[图 18.7](clrs-18-2.md#b33)(e) 中的 B 树。（b）删除 <em>F</em>，属于情况 1。查找过程中访问的所有结点（根除外）都至少有 <em>t</em> = 3 个键，直接从叶结点删除即可。（c）删除 <em>M</em>，属于情况 2a。<em>M</em> 的前驱 <em>L</em> 上移，占据 <em>M</em> 的位置。（d）删除 <em>G</em>，属于情况 2c。将 <em>G</em> 下移，形成结点 DEGJK，再从这个叶结点删除 <em>G</em>（情况 1）。（e）删除 <em>D</em>，属于情况 3b。由于结点 <em>CL</em> 只有 2 个键，递归不能向下进入该结点，因此将 <em>P</em> 下移，与 <em>CL</em> 和 <em>TX</em> 合并，形成 CLP TX。然后从叶结点删除 <em>D</em>（情况 1）。（e<sup>0</sup>）在 (e) 之后，删除空的根结点。树的高度减 1。（f）删除 <em>B</em>，属于情况 3a。将 <em>C</em> 移到 <em>B</em> 的位置，再将 <em>E</em> 移到 <em>C</em> 的位置。

> 校注　英文原件第 676–677 页重复印了 (a) 至 (c)。下半图 (d) 至 (f) 依据本页图注重绘，并与中文第 3 版 PDF 第 301 页的树结构逐项核对。标为 (e′) 的一步是移除空根。

<a id="b7"></a>

情况 1　查找到达叶结点 x。若 <em>x</em> 中包含键 <em>k</em>，则从 <em>x</em> 中删除 <em>k</em>。若 <em>x</em> 中不含键 <em>k</em>，则 <em>k</em> 原本就不在 B 树中，无须再做任何操作。

<a id="b8"></a>

情况 2　查找到达含键 k 的内部结点 x。设 <em>k</em> = <em>x</em>.<em>key</em><sub><em>i</em></sub>。根据 <em>x</em>.<em>c</em><sub><em>i</em></sub>（<em>x</em> 中位于 <em>k</em> 之前的孩子）和 <em>x</em>.<em>c</em><sub><em>i</em>+1</sub>（<em>x</em> 中位于 <em>k</em> 之后的孩子）所含键的个数，分以下 3 种情况处理。

<a id="b9"></a>

情况 2a　<em>x</em>.<em>c</em><sub><em>i</em></sub> 至少有 t 个键。在以 <em>x</em>.<em>c</em><sub><em>i</em></sub> 为根的子树中找到 <em>k</em> 的前驱 <em>k</em>′。递归地从 <em>x</em>.<em>c</em><sub><em>i</em></sub> 中删除 <em>k</em>′，并在 <em>x</em> 中用 <em>k</em>′ 替换 <em>k</em>。（只需向下走一趟就能找到并删除键 <em>k</em>′。）

<a id="b10"></a>

情况 2b　<em>x</em>.<em>c</em><sub><em>i</em></sub> 有 t − 1 个键，且 x.<em>c</em><sub><em>i</em>+1</sub> 至少有 t 个键。这种情况与情况 2a 对称。在以 <em>x</em>.<em>c</em><sub><em>i</em>+1</sub> 为根的子树中找到 <em>k</em> 的后继 <em>k</em>′。递归地从 <em>x</em>.<em>c</em><sub><em>i</em>+1</sub> 中删除 <em>k</em>′，并在 <em>x</em> 中用 <em>k</em>′ 替换 <em>k</em>。（同样，向下走一趟就能找到并删除 <em>k</em>′。）

<a id="b11"></a>

情况 2c　x.<em>c</em><sub><em>i</em></sub> 和 x.<em>c</em><sub><em>i</em>+1</sub> 都有 t <em>− 1</em> 个键。将 <em>k</em> 以及 <em>x</em>.<em>c</em><sub><em>i</em>+1</sub> 中的全部内容合并到 <em>x</em>.<em>c</em><sub><em>i</em></sub> 中，这样 <em>x</em> 就失去了 <em>k</em> 和指向 <em>x</em>.<em>c</em><sub><em>i</em>+1</sub> 的指针，而 <em>x</em>.<em>c</em><sub><em>i</em></sub> 现在含有 2<em>t</em> − 1 个键。随后释放 <em>x</em>.<em>c</em><sub><em>i</em>+1</sub>，并递归地从 <em>x</em>.<em>c</em><sub><em>i</em></sub> 中删除 <em>k</em>。

<a id="b12"></a>

情况 3　搜索到达一个不含键 <em>k</em> 的内部结点 x。沿树继续向下搜索，同时保证访问的每个结点至少含有 <em>t</em> 个键。为此，先确定相应子树的根 <em>x</em>.<em>c</em><sub><em>i</em></sub>，使得只要 <em>k</em> 在树中，该子树就必定包含 <em>k</em>。如果 <em>x</em>.<em>c</em><sub><em>i</em></sub> 只有 <em>t</em> − 1 个键，则视需要执行情况 3a 或 3b 中的操作，保证向下到达的结点至少含有 <em>t</em> 个键。最后，在 <em>x</em> 的相应孩子上递归，完成余下的工作。

<a id="b13"></a>

情况 3a　<em>x</em>.<em>c</em><sub><em>i</em></sub> 只有 t − 1 个键，但有一个紧邻的兄弟结点至少有 t 个键。按如下方式给 <em>x</em>.<em>c</em><sub><em>i</em></sub> 增加一个键：从 <em>x</em> 中下移一个键到 <em>x</em>.<em>c</em><sub><em>i</em></sub>，从 <em>x</em>.<em>c</em><sub><em>i</em></sub> 紧邻的左兄弟或右兄弟中上移一个键到 <em>x</em>，再把该兄弟结点中相应的孩子指针移入 <em>x</em>.<em>c</em><sub><em>i</em></sub>。

<a id="b14"></a>

情况 3b　<em>x</em>.<em>c</em><sub><em>i</em></sub> 和 x.<em>c</em><sub><em>i</em></sub> 紧邻的每个兄弟结点都只有 t − 1 个键。（<em>x</em>.<em>c</em><sub><em>i</em></sub> 可能有一个或两个紧邻的兄弟结点。）将 <em>x</em>.<em>c</em><sub><em>i</em></sub> 与一个兄弟结点合并，合并时将 <em>x</em> 中的一个键下移到合并而成的新结点中，作为该结点的中位键。

<a id="b15"></a>

在情况 2c 和 3b 中，若结点 <em>x</em> 是根，它最终可能一个键也不剩。此时，删除 <em>x</em>，令 <em>x</em> 唯一的孩子 <em>x</em>.<em>c</em><sub>1</sub> 成为树的新根。这一操作使树的高度减 1，并保持了树根至少包含一个键（除非树为空）的性质。

<a id="b16"></a>

由于 B 树的大多数键都在叶结点中，删除操作往往最终是从叶结点中删除键。此时，B-TREE-DELETE 过程只需沿树向下走一趟，无须回退。但在删除内部结点 <em>x</em> 中的键时，该过程可能要沿树向下走一趟，找出该键的前驱或后继，再返回结点 <em>x</em>，用前驱或后继替换该键（情况 2a 和 2b）。不过，返回结点 <em>x</em> 时，无须逐层经过 <em>x</em> 与包含前驱或后继的结点之间的所有层，因为该过程只要保留指向 <em>x</em> 的指针以及该键在 <em>x</em> 中的位置，就可以把前驱键或后继键直接放到那里。

<a id="b17"></a>

这个过程看起来很复杂，但对于高度为 <em>h</em> 的 B 树，它只涉及 <em>O</em>(<em>h</em>) 次磁盘操作，因为在该过程相邻两次递归调用之间，调用 DISK-READ 和 DISK-WRITE 的次数只有 <em>O</em>(1)。所需的 CPU 时间为 <em>O</em>(<em>th</em>) = <em>O</em>(<em>t</em> log<sub><em>t</em></sub><em>n</em>)。

<a id="b18"></a>

### 练习

<a id="b19"></a>

<strong>18.3-1</strong> 从[图 18.8](clrs-18-3.md#b4)(f) 的树中依次删除 <em>C</em>, <em>P</em> 和 <em>V</em>，画出每次删除后的结果。

<a id="b20"></a>

<strong>18.3-2</strong> 写出 B-TREE-DELETE 的伪代码。
