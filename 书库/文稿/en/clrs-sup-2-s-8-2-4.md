# Solution to Exercise 8.2-4

Source page 180 · [中文](../zh/clrs-sup-2-s-8-2-4.md) · [目录](../目录.md)

[Question](clrs-8-2.md#b17)

<a id="b0"></a>

> <strong>Loop invariant:</strong> At the start of each iteration of the <strong>for</strong> loop of lines 11–13, the last element in A with value i that has not yet been copied into B belongs in B\[C\[i\]\].

<a id="b1"></a>

<strong>Initialization:</strong> Initially, no elements in A have been copied into B, so that the last element in A with value i that has not been copied into B is just the last element in A with value i. Since there are C\[i\] elements in A with value less than or equal to i, this last element in A with value i belongs in B\[C\[i\]\].

<a id="b2"></a>

<strong>Maintenance:</strong> Let A\[j\] = i in a given iteration of the <strong>for</strong> loop of lines 11–13. By the loop invariant, A\[j\] belongs in B\[C\[i\]\]. Let m = max{l: l &lt; j and A\[l\] = i} be the index of the rightmost element of A with value i that occurs before A\[j\]. Then A\[m\] should go into the position of B immediately before where A\[j\] goes, that is, A\[m\] should go into position C\[i\] − 1. Decrementing C\[A\[j\]\] in line 13 causes that to happen in the later iteration when j = m.

<a id="b3"></a>

<strong>Termination:</strong> The loop terminates after n iterations. At that time, each element of A has been copied into its correct location in B.
