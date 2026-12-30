# 前言

原版第 7–9 页 · [English](../en/clrs-sup-3-preface.md) · [目录](../目录.md)

<a id="b0"></a>

本文档收录了 Thomas H. Cormen、Charles E. Leiserson、Ronald L. Rivest 和 Clifford Stein 所著《算法导论》第 4 版中部分练习和思考题的解答。

<a id="b1"></a>

我们并未收录每一章的解答，所选各章也未囊括每一道练习和思考题的解答。今后修订本文档时可能会补充更多解答。没有收录全部练习和思考题的解答，原因有二。首先，写出全部解答需要很长时间，而我们认为更重要的是尽早发布本文档。其次，如果收录全部解答，本文档的篇幅将远超教材本身。

<a id="b2"></a>

我们采用 CC-PP 的格式编排页码，其中 CC 是教材章号，PP 是该章内的页码。每章开头，PP 都从 1 重新开始。这样编排页码，是为了在增补或改动材料时，仅影响相应章节的页码。此外，如果为目前尚未涉及的章节补充材料，现有页码也会保持不变。

<a id="b3"></a>

### 解答

<a id="b4"></a>

索引列出了本手册中有解答的所有练习和思考题，并附有每篇解答的起始页码。

<a id="b5"></a>

解答中有少数几处旁注。此外，解答中的图更有可能直接复制，很少需要在黑板上绘制，所以我们更愿意在这些图中使用阴影。

<a id="b6"></a>

### 源文件

<a id="b7"></a>

由于多方面的原因，我们无法公布或传送本文档的源文件。由此造成的不便，敬请谅解。

<a id="b8"></a>

您可以使用 `LaTeX2ε` 的 `clrscode4e` 宏包，按与我们相同的方式排印伪代码。可从 `https://mitp-content-server.mit.edu/books/content/sectbyfn/books_pres_0/11599/clrscode4e.sty` 获取该宏包，从 `https://mitp-content-server.mit.edu/books/content/sectbyfn/books_pres_0/11599/clrscode4e.pdf` 获取使用文档。请务必使用 `clrscode4e` 宏包，勿使用为本书早期版本设计的 `clrscode` 或 `clrscode3e` 宏包。

<a id="b9"></a>

### 报告错误与提出建议

<a id="b10"></a>

本文档难免有误。若发现错误，请发电子邮件至 `clrs-manual-bugs@mit.edu` 告知我们。

<a id="b11"></a>

与往常一样，如果您发现教材本身有误，请先查看勘误网页 `https://mitp-content-server.mit.edu/books/content/sectbyfn/books_pres_0/11599/e4-bugs.html`，确认该错误尚未列出后再提交。您也可以通过麻省理工学院出版社为本教材开设的网站 `https://mitpress.mit.edu/books/introduction-algorithms-fourth-edition` 找到勘误网页并提交错误报告。

<a id="b12"></a>

感谢您帮助我们纠正本文档及教材中的错误。

<a id="b13"></a>

### 本文档的制作过程

<a id="b14"></a>

与《算法导论》第 4 版一样，本文档使用 `LaTeX2ε` 制作。我们采用 Times 字体，数学公式使用 MathTime Pro 2 字体排印。与教材的 4 个版本一样，我们使用自己编写的 C 程序 Windex 编制索引。插图用 MacDraw Pro 绘制，图中的部分数学表达式用 `LaTeX2ε` 的 psfrag 宏包嵌入。本文档的 PDF 文件是在一台运行 OS 12.2.1 的 MacBook Pro 上创建的。

<a id="b15"></a>

### 致谢

<a id="b16"></a>

本文档大量借鉴了前 3 版的教师手册。第 1 版教师手册由 Julie Sussman（P.P.A.）撰写。Julie 出色地完成了第 1 版教师手册的编写工作，其间还发现了第 1 版教材中的许多错误。我们非常高兴能请她担任本书后续各版的技术文字编辑。Charles Leiserson 也投入了大量时间，与 Julie 合作编写第 1 版教师手册。

<a id="b17"></a>

第 2 版教师手册由 Tom Cormen、Clara Lee 和 Erica Lin 撰写。Clara 和 Erica 当时是达特茅斯学院计算机科学专业的本科生，她们的工作非常出色。

<a id="b18"></a>

《算法导论》的另外三位作者 Charles Leiserson、Ron Rivest 和 Cliff Stein 为练习和思考题的解答提供了许多有益的意见和建议。部分解答改编自麻省理工学院和达特茅斯学院历年来算法课程助教撰写的解答。时至今日，我们已无法确定每份解答分别出自哪位助教之手，只能在此一并致谢。第 3 版新增的练习和思考题中，有几道的解答由 Sharath Gururaj 和 Priya Natarajan 撰写。Neerja Thakkar 为第 4 版教师手册撰写了大量讲义和解答。

<a id="b19"></a>

我们还要感谢麻省理工学院出版社以及我们的编辑 Marie Lee 和 Elizabeth Swayze 给予的精神支持和经费资助。

<a id="b20"></a>

<strong>Thomas H. Cormen</strong><br>Lebanon, New Hampshire<br>March 2022
