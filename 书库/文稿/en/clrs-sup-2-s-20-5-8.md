# Solution to Exercise 20.5-8

Source page 521 · [中文](../zh/clrs-sup-2-s-20-5-8.md) · [目录](../目录.md)

[Question](clrs-20-5.md#b37)

<a id="b0"></a>

The algorithm relies on finding the strongly connected components of G and, using [Exercise 20.5-5](clrs-20-5.md#b34), computing its component graph G<sup>SCC</sup>. For each component C, we need to find a path ending in C that achieves the greatest Δ value. To do so, we find a vertex C<sub>max</sub> within C with the maximum label and a vertex C<sub>min</sub> in G that can reach C<sub>max</sub> and has the minimum label. Vertices s and t that achieve Δl(s, t) are those with the greatest difference l(C<sub>max</sub>) − l(C<sub>min</sub>).

<a id="b1"></a>

The asymmetry between C<sub>max</sub> being limited to the vertices in C and C<sub>min</sub> possibly coming from outside C arises because a path ending in C can start in any component that has a path to some vertex in C.

<a id="b2"></a>

The following procedure finds the vertices s and t that achieve the value of Δl(s, t).

<a id="b3"></a>

```
FIND-DELTA(G)
  compute the strongly connected components of G
  compute the component graph G^{SCC}
  topologically sort G^{SCC}
  Δ = −∞
  for each component C in G^{SCC}
    C_{min} = any vertex in C’s component with the minimum label
    C_{max} = any vertex in C’s component with the maximum label
    if l(C_{max}) − l(C_{min}) > Δ
      s = C_{min}
      t = C_{max}
      Δ = l(C_{max}) − l(C_{min})
  for each component C in G^{SCC}, taken in topologically sorted order
    for each edge (C, C′) ∈ E^{SCC}
      if l(C_{min}) < l(C′_{min})
        C′_{min} = C_{min}
        if l(C′_{max}) − l(C′_{min}) > Δ
          s = C′_{min}
          t = C′_{max}
          Δ = l(C′_{max}) − l(C′_{min})
  return s and t
```

<a id="b4"></a>

To see that this algorithm runs in O(V + E) time, it takes O(V + E) time to find the strongly connected components, compute G<sup>SCC</sup>, and topologically sort G<sup>SCC</sup>. The first <strong>for</strong> loop takes O(V) time, and the nested <strong>for</strong> loops take a total of O(V + E) time. The total time comes to O(V + E).
