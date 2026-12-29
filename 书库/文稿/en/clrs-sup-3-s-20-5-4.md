# Solution to Exercise 20.5-4

Source page 296 · [中文](../zh/clrs-sup-3-s-20-5-4.md) · [目录](../目录.md)

[Question](clrs-20-5.md#b33)

<a id="b0"></a>

Since G and G<sup>T</sup> have the same SCCs, the vertices of G<sup>SCC</sup> and (G<sup>T</sup>)<sup>SCC</sup> are the same. The only difference between G<sup>SCC</sup> and (G<sup>T</sup>)<sup>SCC</sup> is that the edge directions are reversed. Taking the transpose of (G<sup>T</sup>)<sup>SCC</sup> reverses the reversed edge directions, so that ((G<sup>T</sup>)<sup>SCC</sup>)<sup>T</sup> is the same as G<sup>SCC</sup>.
