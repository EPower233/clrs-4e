# Stable-marriage problem

Source pages 278–282 · [中文](../zh/clrs-sup-1-l-25-2.md) · [目录](../目录.md)

[Textbook](clrs-25-2.md#b0)

<a id="b0"></a>

Input is a <strong><em>complete bipartite graph</em></strong>: contains an edge from every vertex in L to every vertex in R. Assume that |L| = |R| = n.

<a id="b1"></a>

Each vertex in L ranks all vertices in R, and vice-versa.

<a id="b2"></a>

<strong><em>Goal:</em></strong> Match each vertex in L with a vertex in R in a way that avoids a <strong><em>blocking pair</em></strong>: a vertex in L and a vertex in R that are not matched with each other but each prefers the other to their matched vertex. Want a <strong><em>stable matching</em></strong>: no blocking pair. Otherwise, the matching is <strong><em>unstable</em></strong>.

<a id="b3"></a>

Because |L| = |R|, can match every vertex.

<a id="b4"></a>

#### Example:

<a id="b5"></a>

Women: Ann, Bea, Carol, Deb Men: Ed, Fred, Greg, Henry

<a id="b6"></a>

Preferences:

<a id="b7"></a>

Ann: Greg, Henry, Ed, Fred Bea: Fred, Henry, Ed, Greg Carol: Greg, Fred, Henry, Ed Deb: Greg, Henry, Fred, Ed

<a id="b8"></a>

Ed: Ann, Deb, Carol, Bea Fred: Ann, Carol, Deb, Bea Greg: Carol, Deb, Ann, Bea Henry: Carol, Ann, Bea, Deb

<a id="b9"></a>

A stable matching:

<a id="b10"></a>

Carol and Greg Ann and Henry Deb and Fred Bea and Ed

<a id="b11"></a>

> \[This example is just a renaming of the example in the textbook. Leave the preference lists on board—will need them for example later.\]

<a id="b12"></a>

No blocking pair in this matching. If the last 2 pairs were

<a id="b13"></a>

Bea and Fred Deb and Ed

<a id="b14"></a>

then Deb and Fred would be a blocking pair, because they were not paired together, Deb prefers Fred to Ed, and Fred prefers Deb to Bea.

<a id="b15"></a>

Stable matchings might not be unique.

<a id="b16"></a>

#### Example:

<a id="b17"></a>

Women: Inez, Jill, Kate Men: Leo, Mike, Neil

<a id="b18"></a>

Preferences:

<a id="b19"></a>

Inez: Leo, Mike, Neil Jill: Mike, Neil, Leo Kate: Neil, Leo, Mike

<a id="b20"></a>

Leo: Jill, Kate, Inez Mike: Kate, Inez, Jill Neil: Inez, Jill, Kate

<a id="b21"></a>

3 stable matchings:

<a id="b22"></a>

| Matching 1 | Matching 2 | Matching 3 |
| --- | --- | --- |
| Inez and Leo | Jill and Leo | Kate and Leo |
| Jill and Mike | Kate and Mike | Inez and Mike |
| Kate and Neil | Inez and Neil | Jill and Neil |

<a id="b23"></a>

> \[Also a renaming of the example in the textbook.\]

<a id="b24"></a>

- Matching 1: All women get first choice, all men get last choice.

<a id="b25"></a>

- Matching 2: All men get first choice, all women get last choice.

<a id="b26"></a>

- Matching 3: Everyone gets second choice.

<a id="b27"></a>

### Gale-Shapley algorithm

<a id="b28"></a>

Can always devise a stable matching, regardless of the rankings. Gale-Shapley algorithm always produces a stable matching.

<a id="b29"></a>

Two variants: “woman-oriented” and “man-oriented.” They mirror each other.

<a id="b30"></a>

Woman-oriented version:

<a id="b31"></a>

- Each woman or man is either “free” or “engaged.”

<a id="b32"></a>

- Everyone starts out free.

<a id="b33"></a>

- Engagement occurs when a woman proposes to a man.

<a id="b34"></a>

- When a man is first proposed to, goes from free to engaged. Always stays engaged, but possibly to someone else later on.

<a id="b35"></a>

- If an engaged man receives a proposal from a woman he prefers to the woman he’s currently engaged to, he breaks the engagement, the woman he was engaged to becomes free, and the man and woman he prefers become engaged.

<a id="b36"></a>

- Each woman proposes to the men in her preference list, in order, until the last time she becomes engaged.

<a id="b37"></a>

- When a woman is engaged, temporarily stops proposing, but resumes if she becomes free, continuing down her list.

<a id="b38"></a>

- Procedure stops once everyone is engaged.

<a id="b39"></a>

- Allows for choice: next proposal may come from any free woman.

<a id="b40"></a>

Man-oriented version swaps the roles.

<a id="b41"></a>

```
GALE-SHAPLEY(men, women, rankings)
  assign each woman and man as free
  while some woman w is free
    let m be the first man on w’s ranked list to whom she has not proposed
    if m is free
      w and m become engaged to each other (and not free)
    elseif m ranks w higher than the woman w′ he is currently engaged to
      m breaks the engagement to w′, who becomes free
      w and m become engaged to each other (and not free)
    else m rejects w, with w remaining free
  return the stable matching comprising the engaged pairs
```

<a id="b42"></a>

<strong><em>Example:</em></strong> With 4 women and 4 men from before:

<a id="b43"></a>

1\. Ann proposes to Greg. Greg is free. Ann and Greg become engaged.

<a id="b44"></a>

2\. Bea proposes to Fred. Fred is free. Bea and Fred become engaged.

<a id="b45"></a>

3\. Carol proposes to Greg. Greg is engaged to Ann, but prefers Carol. Greg breaks the engagement to Ann, who becomes free. Carol and Greg become engaged.

<a id="b46"></a>

4\. Deb proposes to Greg. Greg is engaged to Carol, whom he prefers to Deb. Greg rejects Deb, who remains free.

<a id="b47"></a>

5\. Deb proposes to Henry. Henry is free. Deb and Henry become engaged.

<a id="b48"></a>

6\. Ann proposes to Henry. Henry is engaged to Deb, but prefers Ann. Henry breaks the engagement with Deb, who becomes free. Ann and Henry become engaged.

<a id="b49"></a>

7\. Deb proposes to Fred. Fred is engaged to Bea, but prefers Deb. Fred breaks the engagement to Bea, who becomes free. Deb and Fred become engaged.

<a id="b50"></a>

8\. Bea proposes to Henry. Henry is engaged to Ann, whom he prefers to Bea. Henry rejects Bea, who remains free.

<a id="b51"></a>

9\. Bea proposes to Ed. Ed is free. Bea and Ed become engaged.

<a id="b52"></a>

At this point, everyone is engaged and nobody is free, so that the <strong>while</strong> loop terminates. Get the stable matching from before.

<a id="b53"></a>

#### Proof of Gale-Shapley algorithm

<a id="b54"></a>

#### Theorem

<a id="b55"></a>

`GALE-SHAPLEY` always terminates with a stable matching.

<a id="b56"></a>

<strong><em>Note:</em></strong> Since `GALE-SHAPLEY` always terminates with a stable matching, a stable matching is always possible.

<a id="b57"></a>

<strong><em>Proof</em></strong> First show that the <strong>while</strong> loop always terminates. Show by contradiction. Suppose that the loop fails to terminate.

<a id="b58"></a>

Loop fails to terminate. ⇒ Some woman remains free. ⇒ That woman proposed to all the men and was rejected by each one. For a man to reject, he must already be engaged. ⇒ All men are engaged. Once a man is engaged, he stays engaged. Equal number of men and women. ⇒ All women are engaged. ⇒ <strong>while</strong> loop terminates.

<a id="b59"></a>

Show that the <strong>while</strong> loop makes a bounded number of iterations: Each of n women proposes to ≤ n men. ⇒ ≤ n<sup>2</sup> iterations.

<a id="b60"></a>

Show no blocking pairs: Suppose woman w is matched with man m, but she prefers man m′. Will show that m′ does not prefer w to his partner, so that w and m′ is not a blocking pair. w ranks m′ higher than m. ⇒ w proposes to m′ before m. ⇒ m′ either rejected at the time or accepted and broke the engagement later. If m′ rejected, m′ was engaged to another woman w′ whom he preferred to w. If m′ accepted, m′ was engaged to w but ended up with a partner he prefers to w. Either way, m′ prefers his partner to w. ⇒ w and m′ is not a blocking pair. ∎

<a id="b61"></a>

Can implement `GALE-SHAPLEY` to run in O(n<sup>2</sup>) time ([Exercise 25.2-1](clrs-25-2.md#b56)).

<a id="b62"></a>

Since the <strong>while</strong> loop can choose any free woman as the next proposer, can different choices produce different stable matchings? No.

<a id="b63"></a>

#### Theorem

<a id="b64"></a>

For a given input, `GALE-SHAPLEY` always returns the same stable matching, regardless of which free woman it chooses. In this stable matching, each woman has the best partner possible.

<a id="b65"></a>

<strong><em>Proof</em></strong> By contradiction. Suppose `GALE-SHAPLEY` returns stable matching M, but that there is another stable matching M′. ⇒ Some woman w is matched with man m in M, but is matched with some other man m′ she prefers in M′. ⇒ w proposed to m′ before proposing to m. m′ either rejected w or accepted and later broke the engagement.

<a id="b66"></a>

Either way, at some moment, m′ decided on some other woman w′ over w. Without loss of generality, let this moment be the first time this happens (any man rejects a partner who belongs in some stable matching).

<a id="b67"></a>

> <strong><em>Claim:</em></strong> w′ cannot have a partner in a stable matching that she prefers to m′.

<a id="b68"></a>

<strong><em>Proof of claim:</em></strong> Suppose w′ has a partner m′′ in a stable matching whom she prefers to m′. Then w′ would have proposed to m′′ and been rejected at some point before proposing to m′. Since the moment that m′ rejected w was the first rejection in some stable matching and w′ proposed to m′′ before proposing to m′, m′′ could not have rejected w′ before m′ rejected w. This is a contradiction that proves the claim.

<a id="b69"></a>

By the claim, w′ prefers m′ to her partner in M′. w′ prefers m′ to her partner in M′ and m′ prefers w′ to his partner w in M′. ⇒ w′ and m′ is a blocking pair in M′. ⇒ M′ is not a stable matching. Contradicts the assumption that `GALE-SHAPLEY` returns some other stable matching. There was no condition on the order in which free women proposed. ⇒ All possible orders result in the same matching. ∎

<a id="b70"></a>

#### Corollary

<a id="b71"></a>

There can be matchings not found by `GALE-SHAPLEY`.

<a id="b72"></a>

<strong><em>Proof</em></strong> Earlier example with 3 women and 3 men had 3 stable matchings. `GALE-SHAPLEY` would return only 1 of them. ∎

<a id="b73"></a>

The woman-oriented version produces the best partner for each woman, but the worst partner for each man:

<a id="b74"></a>

#### Corollary

<a id="b75"></a>

In the stable matching found by woman-oriented `GALE-SHAPLEY`, each man has the worst possible partner in any stable matching.

<a id="b76"></a>

<strong><em>Proof</em></strong> Let `GALE-SHAPLEY` find stable matching M. Suppose there is another stable matching M′ and a man m who prefers his partner w in M to his partner w′ in M′. Let the partner of w in M′ be m′. By the theorem, m is the best partner w can have in any stable matching. ⇒ w prefers m to m′. In M′, w prefers m to m′ and m prefers w to w′. ⇒ w and m is a blocking pair in M′. ⇒ M′ is not a stable matching. ∎
