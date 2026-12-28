# 27.1 Waiting for an elevator

Source pages 1026–1030 · [中文](../zh/clrs-27-1.md) · [目录](../目录.md)

<a id="b0"></a>

Our first example of an online algorithm models a problem that you likely have encountered yourself: whether you should wait for an elevator to arrive or just take the stairs. Suppose that you enter a building and wish to visit an office that is <em>k</em> floors up. You have two choices: walk up the stairs or take the elevator. Let’s assume, for convenience, that you can climb the stairs at the rate of one floor per minute. The elevator travels much faster than you can climb the stairs: it can ascend all <em>k</em> floors in just one minute. Your dilemma is that you do not know how long it will take for the elevator to arrive at the ground floor and pick you up. Should you take the elevator or the stairs? How do you decide?

<a id="b1"></a>

Let’s analyze the problem. Taking the stairs takes <em>k</em> minutes, no matter what. Suppose you know that the elevator takes at most <em>B</em> − 1 minutes to arrive for some value of <em>B</em> that is considerably higher than <em>k</em>. (The elevator could be going up when you call for it and then stop at several floors on its way down.) To keep things simple, let’s also assume that the number of minutes for the elevator to arrive is an integer. Therefore, waiting for the elevator and taking it <em>k</em> floors up takes anywhere from one minute (if the elevator is already at the ground floor) to (<em>B</em> − 1) + 1 = <em>B</em> minutes (the worst case). Although you know <em>B</em> and <em>k</em>, you don’t know how long the elevator will take to arrive this time. You can use competitive analysis to inform your decision regarding whether to take the stairs or elevator. In the spirit of competitive analysis, you want to be sure that, no matter what the future brings (i.e., how long the elevator takes to arrive), you will not wait much longer than a seer who knows when the elevator will arrive.

<a id="b2"></a>

Let us first consider what the seer would do. If the seer knows that the elevator is going to arrive in at most <em>k</em> − 1 minutes, the seer waits for the elevator, and otherwise, the seer takes the stairs. Letting <em>m</em> denote the number of minutes it takes for the elevator to arrive at the ground floor, we can express the time that the seer spends as the function

<a id="b3"></a>

$$
t(m)=\begin{cases}m+1&\text{if }m\le k-1,\\k&\text{if }m\ge k.\end{cases}\tag{27.1}
$$

<a id="b4"></a>

We typically evaluate online algorithms by their <strong><em>competitive ratio</em></strong>. Let <em>U</em> denote the set (universe) of all possible inputs, and consider some input <em>I</em> ∈ <em>U</em>. For a minimization problem, such as the stairs-versus-elevator problem, if an online algorithm <em>A</em> produces a solution with value <em>A</em>(<em>I</em>) on input <em>I</em> and the solution from an algorithm <em>F</em> that knows the future has value <em>F</em>(<em>I</em>) on the same input, then the competitive ratio of algorithm <em>A</em> is

<a id="b5"></a>

max {<em>A</em>(<em>I</em>)/<em>F</em>(<em>I</em>) : <em>I</em> ∈ <em>U</em>}.

<a id="b6"></a>

If an online algorithm has a competitive ratio of <em>c</em>, we say that it is <strong><em>c-competitive</em></strong>. The competitive ratio is always at least 1, so that we want an online algorithm with a competitive ratio as close to 1 as possible.

<a id="b7"></a>

In the stairs-versus-elevator problem, the only input is the time for the elevator to arrive. Algorithm <em>F</em> knows this information, but an online algorithm has to make a decision without knowing when the elevator will arrive. Consider the algorithm “always take the stairs,” which always takes exactly <em>k</em> minutes. Using equation (27.1), the competitive ratio is

<a id="b8"></a>

max {k/t(m) : 0 ≤ m ≤ B − 1}.  (27.2)

<a id="b9"></a>

Enumerating the terms in equation (27.2) gives the competitive ratio as

<a id="b10"></a>

$$
\max\left\{\frac{k}{1},\frac{k}{2},\frac{k}{3},\ldots,\frac{k}{(k-1)},\frac{k}{k},\frac{k}{k},\ldots,\frac{k}{k}\right\}=k,
$$

<a id="b11"></a>

so that the competitive ratio is <em>k</em>. The maximum is achieved when the elevator arrives immediately. In this case, taking the stairs requires <em>k</em> minutes, but the optimal solution takes just 1 minute.

<a id="b12"></a>

Now let’s consider the opposite approach: “always take the elevator.” If it takes <em>m</em> minutes for the elevator to arrive at the ground floor, then this algorithm will always take <em>m</em> + 1 minutes. Thus the competitive ratio becomes

<a id="b13"></a>

max {(<em>m</em> + 1)/<em>t</em>(<em>m</em>) : 0 ≤ <em>m</em> ≤ <em>B</em> − 1},

<a id="b14"></a>

which we can again enumerate as

<a id="b15"></a>

$$
\max\left\{\frac11,\frac22,\ldots,\frac{k}{k},\frac{k+1}{k},\frac{k+2}{k},\ldots,\frac{B}{k}\right\}=\frac{B}{k}.
$$

<a id="b16"></a>

Now the maximum is achieved when the elevator takes <em>B</em> − 1 minutes to arrive, compared with the optimal approach of taking the stairs, which requires <em>k</em> minutes.

<a id="b17"></a>

Hence, the algorithm “always take the stairs” has competitive ratio <em>k</em>, and the algorithm “always take the elevator” has competitive ratio <em>B</em>/<em>k</em>. Because we prefer the algorithm with smaller competitive ratio, if <em>k</em> = 10 and <em>B</em> = 300, we prefer “always take the stairs,” with competitive ratio 10, over “always take the elevator,” with competitive ratio 30. Taking the stairs is not always better, or necessarily more often better. It’s just that taking the stairs guards better against the worst-case future.

<a id="b18"></a>

These two approaches of always taking the stairs and always taking the elevator are extreme solutions, however. Instead, you can “hedge your bets” and guard even better against a worst-case future. In particular, you can wait for the elevator for a while, and then if it doesn’t arrive, take the stairs. How long is “a while”? Let’s say that “a while” is <em>k</em> minutes. Then the time <em>h</em>(<em>m</em>) required by this hedging strategy, as a function of the number <em>m</em> of minutes before the elevator arrives, is

<a id="b19"></a>

$$
h(m)=\begin{cases}m+1&\text{if }m\le k,\\2k&\text{if }m>k.\end{cases}
$$

<a id="b20"></a>

In the second case, <em>h</em>(<em>m</em>) = 2<em>k</em> because you wait for <em>k</em> minutes and then climb the stairs for <em>k</em> minutes. The competitive ratio is now

<a id="b21"></a>

max {<em>h</em>(<em>m</em>)/<em>t</em>(<em>m</em>) : 0 ≤ <em>m</em> ≤ <em>B</em> − 1}.

<a id="b22"></a>

Enumerating this ratio yields

<a id="b23"></a>

$$
\max\left\{\frac11,\frac22,\ldots,\frac{k}{k},\frac{k+1}{k},\frac{2k}{k},\frac{2k}{k},\frac{2k}{k},\ldots,\frac{2k}{k}\right\}=2.
$$

<a id="b24"></a>

The competitive ratio is now <em>independent</em> of <em>k</em> and <em>B</em>.

<a id="b25"></a>

This example illustrates a common philosophy in online algorithms: we want an algorithm that guards against any possible worst case. Initially, waiting for the elevator guards against the case when the elevator arrives quickly, but eventually switching to the stairs guards against the case when the elevator takes a long time to arrive.

<a id="b26"></a>

### Exercises

<a id="b27"></a>

<strong>27.1-1</strong> Suppose that when hedging your bets, you wait for <em>p</em> minutes, instead of for <em>k</em> minutes, before taking the stairs. What is the competitive ratio as a function of <em>p</em> and <em>k</em>? How should you choose <em>p</em> to minimize the competitive ratio?

<a id="b28"></a>

<strong>27.1-2</strong> Imagine that you decide to take up downhill skiing. Suppose that a pair of skis costs <em>r</em> dollars to rent for a day and <em>b</em> dollars to buy, where <em>b</em> &gt; <em>r</em>. If you knew in advance how many days you would ever ski, your decision whether to rent or buy would be easy. If you’ll ski for at least ⌈<em>b</em>/<em>r</em>⌉ days, then you should buy skis, and otherwise you should rent. This strategy minimizes the total that you ever spend. In reality, you don’t know in advance how many days you’ll eventually ski. Even after you have skied several times, you still don’t know how many more times you’ll ever ski. Yet you don’t want to waste your money. Give and analyze an algorithm that has a competitive ratio of 2, that is, an algorithm guaranteeing that, no matter how many times you ski, you never spend more than twice what you would have spent if you knew from the outset how many times you’ll ski.

<a id="b29"></a>

<strong>27.1-3</strong> In “concentration solitaire,” a game for one person, you have <em>n</em> pairs of matching cards. The backs of the cards are all the same, but the fronts contain pictures of animals. One pair has pictures of aardvarks, one pair has pictures of bears, one pair has pictures of camels, and so on. At the start of the game, the cards are all placed face down. In each round, you can turn two cards face up to reveal their pictures. If the pictures match, then you remove that pair from the game. If they don’t match, then you turn both of them over, hiding their pictures once again. The game ends when you have removed all <em>n</em> pairs, and your score is how many rounds you needed to do so. Suppose that you can remember the picture on every card that you have seen. Give an algorithm to play concentration solitaire that has a competitive ratio of 2.
