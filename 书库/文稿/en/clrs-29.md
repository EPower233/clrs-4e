# 29 Linear Programming

原版第 1098–1101 页 · [中文](../zh/clrs-29.md) · [目录](../目录.md)

[参校 · 中文第 3 版 · 第29章 线性规划](../../references/clrs.pdf#page=509)

<a id="b0"></a>

Many problems take the form of maximizing or minimizing an objective, given limited resources and competing constraints. If you can specify the objective as a linear function of certain variables, and if you can specify the constraints on resources as equalities or inequalities on those variables, then you have a <strong><em>linear-programming problem</em></strong>. Linear programs arise in a variety of practical applications. We begin by studying an application in electoral politics.

<a id="b1"></a>

### A political problem

<a id="b2"></a>

Suppose that you are a politician trying to win an election. Your district has three different types of areas—urban, suburban, and rural. These areas have, respectively, 100,000, 200,000, and 50,000 registered voters. Although not all the registered voters actually go to the polls, you decide that to govern effectively, you would like at least half the registered voters in each of the three regions to vote for you. You are honorable and would never consider supporting policies you don’t believe in. You realize, however, that certain issues may be more effective in winning votes in certain places. Your primary issues are preparing for a zombie apocalypse, equipping sharks with lasers, building highways for flying cars, and allowing dolphins to vote.

<a id="b3"></a>

According to your campaign staff’s research, you can estimate how many votes you win or lose from each population segment by spending $1,000 on advertising on each issue. This information appears in the table of [Figure 29.1](clrs-29.md#b5). In this table, each entry indicates the number of thousands of either urban, suburban, or rural voters who would be won over by spending $1,000 on advertising in support of a particular issue. Negative entries denote votes that would be lost. Your task is to figure out the minimum amount of money that you need to spend in order to win 50,000 urban votes, 100,000 suburban votes, and 25,000 rural votes.

<a id="b4"></a>

You could, by trial and error, devise a strategy that wins the required number of votes, but the strategy you come up with might not be the least expensive one. For example, you could devote $20,000 of advertising to preparing for a zombie apocalypse, $0 to equipping sharks with lasers, $4,000 to building highways for flying cars, and $9,000 to allowing dolphins to vote. In this case, you would win (20 · −2) + (0 · 8) + (4 · 0) + (9 · 10) = 50 thousand urban votes, (20 · 5) + (0 · 2) + (4 · 0) + (9 · 0) = 100 thousand suburban votes, and (20 · 3) + (0 · −5) + (4 · 10) + (9 · −2) = 82 thousand rural votes. You would win the exact number of votes desired in the urban and suburban areas and more than enough votes in the rural area. (In fact, according to your model, in the rural area you would receive more votes than there are voters.) In order to garner these votes, you would have paid for 20 + 0 + 4 + 9 = 33 thousand dollars of advertising.

<a id="b5"></a>

| policy | urban | suburban | rural |
| --- | --- | --- | --- |
| zombie apocalypse | −2 | 5 | 3 |
| sharks with lasers | 8 | 2 | −5 |
| highways for flying cars | 0 | 0 | 10 |
| dolphins voting | 10 | 0 | −2 |

<a id="b6"></a>

<strong>[Figure 29.1](clrs-29.md#b5)</strong> The effects of policies on voters. Each entry describes the number of thousands of urban, suburban, or rural voters who could be won over by spending $1,000 on advertising support of a policy on a particular issue. Negative entries denote votes that would be lost.

<a id="b7"></a>

It’s natural to wonder whether this strategy is the best possible. That is, can you achieve your goals while spending less on advertising? Additional trial and error might help you to answer this question, but a better approach is to formulate (or <strong><em>model</em></strong>) this question mathematically.

<a id="b8"></a>

The first step is to decide what decisions you have to make and to introduce variables that capture these decisions. Since you have four decisions, you introduce four <strong><em>decision variables</em></strong>:

<a id="b9"></a>

- <em>x</em><sub>1</sub> is the number of thousands of dollars spent on advertising on preparing for a zombie apocalypse,

<a id="b10"></a>

- <em>x</em><sub>2</sub> is the number of thousands of dollars spent on advertising on equipping sharks with lasers,

<a id="b11"></a>

- <em>x</em><sub>3</sub> is the number of thousands of dollars spent on advertising on building highways for flying cars, and

<a id="b12"></a>

- <em>x</em><sub>4</sub> is the number of thousands of dollars spent on advertising on allowing dolphins to vote.

<a id="b13"></a>

You then think about <strong><em>constraints</em></strong>, which are limits, or restrictions, on the values that the decision variables can take. You can write the requirement that you win at least 50,000 urban votes as

<a id="b14"></a>

−2x<sub>1</sub> + 8x<sub>2</sub> + 0x<sub>3</sub> + 10x<sub>4</sub> ≥ 50.  (29.1)

<a id="b15"></a>

Similarly, you can write the requirements that you win at least 100,000 suburban votes and 25,000 rural votes as

<a id="b16"></a>

5x<sub>1</sub> + 2x<sub>2</sub> + 0x<sub>3</sub> + 0x<sub>4</sub> ≥ 100  (29.2)

<a id="b17"></a>

and

<a id="b18"></a>

3x<sub>1</sub> − 5x<sub>2</sub> + 10x<sub>3</sub> − 2x<sub>4</sub> ≥ 25.  (29.3)

<a id="b19"></a>

Any setting of the variables <em>x</em><sub>1</sub>, <em>x</em><sub>2</sub>, <em>x</em><sub>3</sub>, <em>x</em><sub>4</sub> that satisfies inequalities (29.1)–(29.3) yields a strategy that wins a sufficient number of each type of vote.

<a id="b20"></a>

Finally, you think about your <strong><em>objective</em></strong>, which is the quantity that you wish to either minimize or maximize. In order to keep costs as small as possible, you would like to minimize the amount spent on advertising. That is, you want to minimize the expression

<a id="b21"></a>

x<sub>1</sub> + x<sub>2</sub> + x<sub>3</sub> + x<sub>4</sub>.  (29.4)

<a id="b22"></a>

Although negative advertising often occurs in political campaigns, there is no such thing as negative-cost advertising. Consequently, you require that

<a id="b23"></a>

$x_1\ge 0,\ x_2\ge 0,\ x_3\ge 0,\ \text{and}\ x_4\ge 0\,.\tag{29.5}$

<a id="b24"></a>

Combining inequalities (29.1)–(29.3) and (29.5) with the objective of minimizing (29.4) produces what is known as a “linear program.” We can format this problem tabularly as

<a id="b25"></a>

minimize x<sub>1</sub> + x<sub>2</sub> + x<sub>3</sub> + x<sub>4</sub>  (29.6)

<a id="b26"></a>

subject to

<a id="b27"></a>

−2x<sub>1</sub> + 8x<sub>2</sub> + 0x<sub>3</sub> + 10x<sub>4</sub> ≥ 50  (29.7)<br>5x<sub>1</sub> + 2x<sub>2</sub> + 0x<sub>3</sub> + 0x<sub>4</sub> ≥ 100  (29.8)<br>3x<sub>1</sub> − 5x<sub>2</sub> + 10x<sub>3</sub> − 2x<sub>4</sub> ≥ 25  (29.9)<br>x<sub>1</sub>, x<sub>2</sub>, x<sub>3</sub>, x<sub>4</sub> ≥ 0.  (29.10)

<a id="b28"></a>

The solution to this linear program yields your optimal strategy.

<a id="b29"></a>

The remainder of this chapter covers how to formulate linear programs and is an introduction to modeling in general. Modeling refers to the general process of converting a problem into a mathematical form amenable to solution by an algorithm. [Section 29.1](clrs-29-1.md) discusses briefly the algorithmic aspects of linear programming, although it does not include the details of a linear-programming algorithm. Throughout this book, we have seen ways to model problems, such as by shortest paths and connectivity in a graph. When modeling a problem as a linear program, you go through the steps used in this political example—identifying the decision variables, specifying the constraints, and formulating the objective function. In order to model a problem as a linear program, the constraints and objectives must be linear. In [Section 29.2](clrs-29-2.md), we will see several other examples of modeling via linear programs. [Section 29.3](clrs-29-3.md) discusses duality, an important concept in linear programming and other optimization algorithms.
