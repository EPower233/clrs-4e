# 25.2 The stable-marriage problem

Source pages 927–936 · [中文](../zh/clrs-25-2.md) · [目录](../目录.md)

[Lecture notes](clrs-sup-1-l-25-2.md#b0) · [Manual](clrs-sup-2-l-25-2.md#b0)

<a id="b0"></a>

In [Section 25.1](clrs-25-1.md), the goal was to find a maximum matching in an undirected bipartite graph. If you know that the graph <em>G</em> = (<em>V</em>, <em>E</em>) with vertex partition <em>V</em> = <em>L</em> ∪ <em>R</em> is a <strong><em>complete bipartite graph</em></strong>[<sup>1</sup>](clrs-25-notes.md#b5)—containing an edge from every vertex in <em>L</em> to every vertex in <em>R</em>—then you can find a maximum matching by a simple greedy algorithm.

<a id="b1"></a>

When a graph can have several matchings, you might want to decide which matchings are most desirable. In [Section 25.3](clrs-25-3.md), we’ll add weights to the edges and find a matching of maximum weight. In this section, we will instead add some information to each vertex in a complete bipartite graph: a ranking of the vertices in the other side. That is, each vertex in <em>L</em> has an ordered list of all the vertices in <em>R</em>, and vice-versa. To keep things simple, let’s assume that <em>L</em> and <em>R</em> each contain <em>n</em> vertices. The goal here is to match each vertex in <em>L</em> with a vertex in <em>R</em> in a “stable” way.

<a id="b2"></a>

This problem derives its name, the <strong><em>stable-marriage problem</em></strong>, from the notion of heterosexual marriage, viewing <em>L</em> as a set of women and <em>R</em> as a set of men.[<sup>2</sup>](clrs-25-notes.md#b6) Each woman ranks all the men in terms of desirability, and each man does the same with all the women. The goal is to pair up women and men (a matching) so that if a woman and a man are not matched to each other, then at least one of them prefers their assigned partner.

<a id="b3"></a>

If a woman and a man are not matched to each other but each prefers the other over their assigned partner, they form a <strong><em>blocking pair</em></strong>. A blocking pair has incentive to opt out of the assigned pairing and get together on their own. If that were to occur, then this pair would block the matching from being “stable.” A <strong><em>stable matching</em></strong>, therefore, is a matching that has no blocking pair. If there is a blocking pair, then the matching is <strong><em>unstable</em></strong>.

<a id="b4"></a>

Let’s look at an example with four women—Wanda, Emma, Lacey, and Karen—and four men—Oscar, Davis, Brent, and Hank—having the following preferences:

<a id="b5"></a>

|   |   |
| --- | --- |
| Wanda: | Brent, Hank, Oscar, Davis |
| Emma: | Davis, Hank, Oscar, Brent |
| Lacey: | Brent, Davis, Hank, Oscar |
| Karen: | Brent, Hank, Davis, Oscar |
| Oscar: | Wanda, Karen, Lacey, Emma |
| Davis: | Wanda, Lacey, Karen, Emma |
| Brent: | Lacey, Karen, Wanda, Emma |
| Hank: | Lacey, Wanda, Emma, Karen |

<a id="b6"></a>

A stable matching comprises the following pairs:

<a id="b7"></a>

Lacey and Brent

<a id="b8"></a>

Wanda and Hank

<a id="b9"></a>

Karen and Davis

<a id="b10"></a>

Emma and Oscar

<a id="b11"></a>

You can verify that this matching has no blocking pair. For example, even though Karen prefers Brent and Hank to her partner Davis, Brent prefers his partner Lacey to Karen, and Hank prefers his partner Wanda to Karen, so that neither Karen and Brent nor Karen and Hank form a blocking pair. In fact, this stable matching is unique. Suppose instead that the last two pairs were

<a id="b12"></a>

Emma and Davis

<a id="b13"></a>

Karen and Oscar

<a id="b14"></a>

Then Karen and Davis would be a blocking pair, because they were not paired together, Karen prefers Davis to Oscar, and Davis prefers Karen to Emma. Therefore, this matching is not stable.

<a id="b15"></a>

Stable matchings need not be unique. For example, suppose that there are three women—Monica, Phoebe, and Rachel—and three men—Chandler, Joey, and Ross—with these preferences:

<a id="b16"></a>

|   |   |
| --- | --- |
| Monica: | Chandler, Joey, Ross |
| Phoebe: | Joey, Ross, Chandler |
| Rachel: | Ross, Chandler, Joey |
| Chandler: | Phoebe, Rachel, Monica |
| Joey: | Rachel, Monica, Phoebe |
| Ross: | Monica, Phoebe, Rachel |

<a id="b17"></a>

In this case, there are three stable matchings:

<a id="b18"></a>

| Matching 1 | Matching 2 | Matching 3 |
| --- | --- | --- |
| Monica and Chandler | Phoebe and Chandler | Rachel and Chandler |
| Phoebe and Joey | Rachel and Joey | Monica and Joey |
| Rachel and Ross | Monica and Ross | Phoebe and Ross |

<a id="b19"></a>

In matching 1, all women get their first choice and all men get their last choice. Matching 2 is the opposite, with all men getting their first choice and all women getting their last choice. When all the women or all the men get their first choice, there plainly cannot be a blocking pair. In matching 3, everyone gets their second choice. You can verify that there are no blocking pairs.

<a id="b20"></a>

You might wonder whether it is always possible to come up with a stable matching no matter what rankings each participant provides. The answer is yes. ([Exercise 25.2-3](clrs-25-2.md#b58) asks you to show that even in the scenario of the National Resident Matching Program, where each hospital takes on multiple students, it is always possible to devise a stable assignment.) A simple algorithm known as the Gale-Shapley algorithm always finds a stable matching. The algorithm has two variants, which mirror each other: “woman-oriented” and “man-oriented.” Let’s examine the woman-oriented version. Each participant is either “free” or “engaged.” Everyone starts out free. Engagements occur when a free woman proposes to a man. When a man is first proposed to, he goes from free to engaged, and he always stays engaged, though not necessarily to the same woman. If an engaged man receives a proposal from a woman whom he prefers to the woman he’s currently engaged to, that engagement is broken, the woman to whom he had been engaged becomes free, and the man and the woman whom he prefers become engaged. Each woman proposes to the men in her preference list, in order, until the last time she becomes engaged. When a woman is engaged, she temporarily stops proposing, but if she becomes free again, she continues down her list. Once everyone is engaged, the algorithm terminates. The procedure [GALE-SHAPLEY](clrs-25-2.md#b31) makes this process more concrete. The procedure allows for some choice: any free woman may be selected in line 2. We’ll see that the procedure produces a stable matching regardless of the order in which line 2 chooses free women. For the man-oriented version, just reverse the roles of men and women in the procedure.

<a id="b21"></a>

Let’s see how the GALE-SHAPLEY procedure executes on the example with Wanda, Emma, Lacey, Karen, Oscar, Davis, Brent, and Hank. After everyone is initialized to free, here is one possible version of what can occur in successive iterations of the <strong>while</strong> loop of lines 2–9:

<a id="b22"></a>

1\. Wanda proposes to Brent. Brent is free, so that Wanda and Brent become engaged and no longer free.

<a id="b23"></a>

2\. Emma proposes to Davis. Davis is free, so that Emma and Davis become engaged and no longer free.

<a id="b24"></a>

3\. Lacey proposes to Brent. Brent is engaged to Wanda, but he prefers Lacey. Brent breaks the engagement to Wanda, who becomes free. Lacey and Brent become engaged, with Lacey no longer free.

<a id="b25"></a>

4\. Karen proposes to Brent. Brent is engaged to Lacey, whom he prefers to Karen. Brent rejects Karen, who remains free.

<a id="b26"></a>

5\. Karen proposes to Hank. Hank is free, so that Karen and Hank become engaged and no longer free.

<a id="b27"></a>

6\. Wanda proposes to Hank. Hank is engaged to Karen, but he prefers Wanda. Hank breaks the engagement with Karen, who becomes free. Wanda and Hank become engaged, with Wanda no longer free.

<a id="b28"></a>

7\. Karen proposes to Davis. Davis is engaged to Emma, but he prefers Karen. Davis breaks the engagement to Emma, who becomes free. Karen and Davis become engaged, with Karen no longer free.

<a id="b29"></a>

8\. Emma proposes to Hank. Hank is engaged to Wanda, whom he prefers to Emma. Hank rejects Emma, who remains free.

<a id="b30"></a>

9\. Emma proposes to Oscar. Oscar is free, so that Emma and Oscar become engaged and no longer free.

<a id="b31"></a>

```
GALE-SHAPLEY (men, women, rankings)
 1  assign each woman and man as free
 2  while some woman w is free
 3      let m be the first man on w’s ranked list to whom she has not proposed
 4      if m is free
 5          w and m become engaged to each other (and not free)
 6      elseif m ranks w higher than the woman w′ he is currently engaged to
 7          m breaks the engagement to w′, who becomes free
 8          w and m become engaged to each other (and not free)
 9      else m rejects w, with w remaining free
10  return the stable matching consisting of the engaged pairs
```

<a id="b32"></a>

At this point, everyone is engaged and nobody is free, so the <strong>while</strong> loop terminates. The procedure returns the stable matching we saw earlier.

<a id="b33"></a>

The following theorem shows that not only does GALE-SHAPLEY terminate, but that it always returns a stable matching, thereby proving that a stable matching always exists.

<a id="b34"></a>

> <strong><em>Theorem 25.9</em></strong>

<a id="b35"></a>

The procedure GALE-SHAPLEY always terminates and returns a stable matching.

<a id="b36"></a>

<strong><em>Proof</em></strong> Let’s first show that the <strong>while</strong> loop of lines 2–9 always terminates, so that the procedure terminates. The proof is by contradiction. If the loop fails to terminate, it is because some woman remains free. In order for a woman to remain free, she must have proposed to all the men and been rejected by each one. In order for a man to reject a woman, he must be already engaged. Therefore, all the men are engaged. Once engaged, a man stays engaged (though not necessarily to the same woman). There are an equal number <em>n</em> of women and men, however, which means that every woman is engaged, leading to the contradiction that no women are free. We must also show that the <strong>while</strong> loop makes a bounded number of iterations. Since each of the <em>n</em> women goes through her ranking of the <em>n</em> men in order, possibly not reaching the end of her list, the total number of iterations is at most <em>n</em><sup>2</sup>. Therefore, the <strong>while</strong> loop always terminates, and the procedure returns a matching.

<a id="b37"></a>

We need to show that there are no blocking pairs. We first observe that once a man <em>m</em> is engaged to a woman <em>w</em>, all subsequent actions for <em>m</em> occur in lines 6–8. Therefore, once a man is engaged, he stays engaged, and any time he breaks an engagement to a woman <em>w</em>, it’s for a woman whom he prefers to <em>w</em>. Suppose that a woman <em>w</em> is matched with a man <em>m</em>, but she prefers man <em>m</em>′. We’ll show that <em>w</em> and <em>m</em>′ is not a blocking pair, because <em>m</em>′ does not prefer <em>w</em> to his partner. Because <em>w</em> ranks <em>m</em>′ higher than <em>m</em>, she must have proposed to <em>m</em>′ before proposing to <em>m</em>, and <em>m</em>′ either rejected her proposal or accepted it and later broke the engagement. If <em>m</em>′ rejected the proposal from <em>w</em>, it is because he was already engaged to some woman he prefers to <em>w</em>. If <em>m</em>′ accepted and later broke the engagement, he was at some point engaged to <em>w</em> but later accepted a proposal from a woman he prefers to <em>w</em>. In either case, he ultimately ends up with a partner whom he prefers to <em>w</em>. We conclude that even though <em>w</em> might prefer <em>m</em>′ to her partner <em>m</em>, it is not also the case that <em>m</em>′ prefers <em>w</em> to his partner. Therefore, the procedure returns a matching containing no blocking pairs. ▪

<a id="b38"></a>

[Exercise 25.2-1](clrs-25-2.md#b56) asks you to provide the proof of the following corollary.

<a id="b39"></a>

> <strong><em>Corollary 25.10</em></strong>

<a id="b40"></a>

Given preference rankings for <em>n</em> women and <em>n</em> men, the Gale-Shapley algorithm can be implemented to run in <em>O</em>(<em>n</em><sup>2</sup>) time. ▪

<a id="b41"></a>

Because line 2 can choose any free woman, you might wonder whether different choices can produce different stable matchings. The answer is no: as the following theorem shows, every execution of the GALE-SHAPLEY produces exactly the same result. Moreover, the stable matching returned is optimal for the women.

<a id="b42"></a>

> <strong><em>Theorem 25.11</em></strong>

<a id="b43"></a>

Regardless of how women are chosen in line 2 of GALE-SHAPLEY, the procedure always returns the same stable matching, and in this stable matching, each woman has the best partner possible in any stable matching.

<a id="b44"></a>

<strong><em>Proof</em></strong> The proof that each woman has the best partner possible in any stable matching is by contradiction. Suppose that the GALE-SHAPLEY procedure returns a stable matching <em>M</em>, but that there is a different stable matching <em>M</em>′ in which some woman <em>w</em> prefers her partner <em>m</em>′ to the partner <em>m</em> she has in <em>M</em>. Because <em>w</em> ranks <em>m</em>′ higher than <em>m</em>, she must have proposed to <em>m</em>′ before proposing to <em>m</em>. Then there is a woman <em>w</em>′ whom <em>m</em>′ prefers to <em>w</em>, and <em>m</em>′ was already engaged to <em>w</em>′ when <em>w</em> proposed or <em>m</em>′ accepted the proposal from <em>w</em> and later broke the engagement in favor of <em>w</em>′. Either way, there is a moment when <em>m</em>′ decided against <em>w</em> in favor of <em>w</em>′. Now suppose, without loss of generality, that this moment was the first time that any man rejected a partner who belongs to some stable matching.

<a id="b45"></a>

We claim that <em>w</em>′ cannot have a partner <em>m</em>″ in a stable matching whom she prefers to <em>m</em>′. If there were such a man <em>m</em>″, then in order for <em>w</em>′ to propose to <em>m</em>′, she would have proposed to <em>m</em>″ and been rejected at some point before proposing to <em>m</em>′. If <em>m</em>′ accepted the proposal from <em>w</em> and later broke it to accept <em>w</em>′, then since this was the first rejection in a stable matching, we get the contradiction that <em>m</em>″ could not have rejected <em>w</em>′ beforehand. If <em>m</em>″ was already engaged to <em>w</em>′ when <em>w</em> proposed, then again, <em>m</em>″ could not have rejected <em>w</em>′ beforehand, thus proving the claim.

<a id="b46"></a>

Since <em>w</em>′ does not prefer anyone to <em>m</em>′ in a stable matching and <em>w</em>′ is not matched with <em>m</em>′ in <em>M</em>′ (because <em>m</em>′ is matched with <em>w</em> in <em>M</em>′), <em>w</em>′ prefers <em>m</em>′ to her partner in <em>M</em>′. Since <em>w</em>′ prefers <em>m</em>′ over her partner in <em>M</em>′ and <em>m</em>′ prefers <em>w</em>′ over his partner <em>w</em> in <em>M</em>′, the pair <em>w</em>′ and <em>m</em>′ is a blocking pair in <em>M</em>′. Because <em>M</em>′ has a blocking pair, it cannot be a stable matching, thereby contradicting the assumption that there exists some stable matching in which each woman has the best partner possible other than the matching <em>M</em> returned by GALE-SHAPLEY.

<a id="b47"></a>

We put no condition on the execution of the procedure, which means that all possible orders in which line 2 selects women result in the same stable matching being returned. ▪

<a id="b48"></a>

> <strong><em>Corollary 25.12</em></strong>

<a id="b49"></a>

There can be stable matchings that the GALE-SHAPLEY procedure does not return.

<a id="b50"></a>

<strong><em>Proof</em></strong> [Theorem 25.11](clrs-25-2.md#b42) says that for a given set of rankings, GALE-SHAPLEY returns just one matching, no matter how it chooses women in line 2. The earlier example of three women and three men with three different stable matchings shows that there can be multiple stable matchings for a given set of rankings. A call of GALE-SHAPLEY is capable of returning only one of these stable matchings. ▪

<a id="b51"></a>

Although the GALE-SHAPLEY procedure gives the best possible outcome for the women, the following corollary shows that it also produces the worst possible outcome for the men.

<a id="b52"></a>

> <strong><em>Corollary 25.13</em></strong>

<a id="b53"></a>

In the stable matching returned by the procedure GALE-SHAPLEY, each man has the worst partner possible in any stable matching.

<a id="b54"></a>

<strong><em>Proof</em></strong> Let <em>M</em> be the matching returned by a call to GALE-SHAPLEY. Suppose that there is another stable matching <em>M</em>′ and a man <em>m</em> who prefers his partner <em>w</em> in <em>M</em> to his partner <em>w</em>′ in <em>M</em>′. Let the partner of <em>w</em> in <em>M</em>′ be <em>m</em>′. By [Theorem 25.11](clrs-25-2.md#b42), <em>m</em> is the best partner that <em>w</em> can have in any stable matching, which means that <em>w</em> prefers <em>m</em> to <em>m</em>′. Since <em>m</em> prefers <em>w</em> to <em>w</em>′, the pair <em>w</em> and <em>m</em> is a blocking pair in <em>M</em>′, contradicting the assumption that <em>M</em>′ is a stable matching. ▪

<a id="b55"></a>

### Exercises

<a id="b56"></a>

<strong>25.2-1</strong> Describe how to implement the Gale-Shapley algorithm so that it runs in <em>O</em>(<em>n</em><sup>2</sup>) time.

<a id="b57"></a>

<strong>25.2-2</strong> Is it possible to have an unstable matching with just two women and two men? If so, provide and justify an example. If not, argue why not.

[Solution](clrs-sup-3-s-25-2-2.md#b0) · [Manual](clrs-sup-2-s-25-2-2.md#b0)

<a id="b58"></a>

<strong>25.2-3</strong> The National Resident Matching Program differs from the scenario for the stable-marriage problem set out in this section in two ways. First, a hospital may be matched with more than one student, so that hospital <em>h</em> takes <em>r</em><sub><em>h</em></sub> ≥ 1 students. Second, the number of students might not equal the number of hospitals. Describe how to modify the Gale-Shapley algorithm to fit the requirements of the National Resident Matching Program.

[Solution](clrs-sup-3-s-25-2-3.md#b0) · [Manual](clrs-sup-2-s-25-2-3.md#b0)

<a id="b59"></a>

<strong>25.2-4</strong> Prove the following property, which is known as <strong><em>weak Pareto optimality</em></strong>:

[Solution](clrs-sup-3-s-25-2-4.md#b0) · [Manual](clrs-sup-2-s-25-2-4.md#b0)

<a id="b60"></a>

> Let <em>M</em> be the stable matching produced by the GALE-SHAPLEY procedure, with women proposing to men. Then, for a given instance of the stable-marriage problem there is no matching—stable or unstable—such that every woman has a partner whom she prefers to her partner in the stable matching <em>M</em>.

<a id="b61"></a>

<strong>25.2-5</strong> The <strong><em>stable-roommates problem</em></strong> is similar to the stable-marriage problem, except that the graph is a complete graph, not bipartite, with an even number of vertices. Each vertex represents a person, and each person ranks all the other people. The definitions of blocking pairs and stable matching extend in the natural way: a blocking pair comprises two people who both prefer each other to their current partner, and a matching is stable if there are no blocking pairs. For example, consider four people—Wendy, Xenia, Yolanda, and Zelda—with the following preference lists:

[Solution](clrs-sup-3-s-25-2-5.md#b0) · [Manual](clrs-sup-2-s-25-2-5.md#b0)

<a id="b62"></a>

|   |   |
| --- | --- |
| Wendy: | Xenia, Yolanda, Zelda |
| Xenia: | Wendy, Zelda, Yolanda |
| Yolanda: | Wendy, Zelda, Xenia |
| Zelda: | Xenia, Yolanda, Wendy |

<a id="b63"></a>

You can verify that the following matching is stable:

<a id="b64"></a>

Wendy and Xenia

<a id="b65"></a>

Yolanda and Zelda

<a id="b66"></a>

Unlike the stable-marriage problem, the stable-roommates problem can have inputs for which no stable matching exists. Find such an input and explain why no stable matching exists.
