# Appendix notes

原版第 1555–1556 页 · [中文](../zh/clrs-c-notes.md) · [目录](../目录.md)

<a id="b0"></a>

The first general methods for solving probability problems were discussed in a famous correspondence between B. Pascal and P. de Fermat, which began in 1654, and in a book by C. Huygens in 1657. Rigorous probability theory began with the work of J. Bernoulli in 1713 and A. De Moivre in 1730. Further developments of the theory were provided by P.-S. Laplace, S.-D. Poisson, and C. F. Gauss.

<a id="b1"></a>

Sums of random variables were originally studied by P. L. Chebyshev and A. A. Markov. A. N. Kolmogorov axiomatized probability theory in 1933. Chernoff [\[91\]](clrs-bibliography-51.md#b40) and Hoeffding [\[222\]](clrs-bibliography-201.md#b21) provided bounds on the tails of distributions. Seminal work in random combinatorial structures was done by P. Erdős.

<a id="b2"></a>

Knuth [\[259\]](clrs-bibliography-251.md#b8) and Liu [\[302\]](clrs-bibliography-301.md#b1) are good references for elementary combinatorics and counting. Standard textbooks such as Billingsley [\[56\]](clrs-bibliography-51.md#b5), Chung [\[93\]](clrs-bibliography-51.md#b42), Drake [\[125\]](clrs-bibliography-101.md#b24), Feller [\[139\]](clrs-bibliography-101.md#b38), and Rozanov [\[390\]](clrs-bibliography-351.md#b39) offer comprehensive introductions to probability.

<a id="b3"></a>

> [<sup>1</sup>](../../original/0.pdf#page=1522) For a general probability distribution, there may be some subsets of the sample space <em>S</em> that are not considered to be events. This situation usually arises when the sample space is uncountably infinite. The main requirement for what subsets are events is that the set of events of a sample space must be closed under the operations of taking the complement of an event, forming the union of a finite or countable number of events, and taking the intersection of a finite or countable number of events. Most of the probability distributions we see in this book are over finite or countable sample spaces, and we generally consider all subsets of a sample space to be events. A notable exception is the continuous uniform probability distribution, which we’ll see shortly.
