# Exact bounded graph matching

Each graph is a 16-bit nonnegative integer mask 0..65535. Bit position4i+j defines edge L(i+1)–R(j+1). Invalid or null returns null. The model enumerates left positions in increasing order, visiting each available right neighbor not yet used, then the skip branch. At depth4 retain a strictly larger witness, giving a deterministic maximum. Two edges cannot share a left vertex because of recursion depth, or share right vertex because of used-bit guard. Every valid matching occurs in one traversal branch.

The independent oracle builds all permutations of four right positions and sixteen left-position subsets, deduplicates 209 witness masks, sorts by descending cardinality and checks graph containment. All65536 graph masks checked for count, unmatched8−2count, disjoint endpoints, edge membership and actual edge array reconstruction.

SVG fixed vertex coordinates (36,32+45i) and (204,32+45j), real line endpoints, chosen class only on witness. All present edges drawn, including crossing connections; crossing does not imply a graph vertex. Witness table gives symbolic pairs. Draft and applied separate masks, valid changed Apply pushes prior snapshot, Undo restores, Reset clears history; history cap32.
