# Bipartite Match Register

An independent classroom graph workbench with eight abstract symbols and sixteen possible edges. Edit a four-by-four adjacency board, inspect the exact maximum matching and a concrete witness, compare a draft with the applied graph, and restore earlier snapshots. No people, jobs, resources, real allocation, scheduling, security or network data.

![Original paired graph study](site/art/register.svg)

[Open the register](https://brajesh31-dev.github.io/bipartite-match-register/) · [Model](docs/MODEL.md) · [Sources](docs/PROVENANCE.md) · [Accessibility](docs/ACCESSIBILITY.md) · [Testing](docs/TESTING.md)

## Draw connections

There are four left vertices L1–L4 and four right vertices R1–R4. Each native checkbox independently toggles one possible inter-side edge. Both diagrams show all eight vertices and every present edge. Thin lines show edges; thick purple lines show the selected maximum matching. The witness table lists the selected pairs and unmatched symbols separately. Applying a changed draft replaces the applied graph; Undo restores the previous graph and synchronizes its checkboxes; Reset restores the initial graph.

The initial study has edges L1–R1, L1–R2, L2–R1, L3–R3 and L4–R4. Choosing L1–R1 first would prevent L2 from getting its sole neighbor. A maximum matching instead uses L1–R2 and L2–R1 alongside L3–R3 and L4–R4. Remove L1–R2 and the maximum count falls from four to three. This demonstrates why independently choosing local edges does not necessarily achieve a global maximum.

| Preset | Edges | Maximum count | Unmatched vertices |
|---|---:|---:|---:|
| Reroute study | 5 | 4 | 0 |
| Complete | 16 | 4 | 0 |
| Empty | 0 | 0 | 8 |
| One right vertex | 4 | 1 | 6 |
| Crossed pairs | 4 | 4 | 0 |

## Exact bounded search

The mask range 0..65535 encodes each edge in bit position 4i+j, where i and j are zero-based vertex indices. A recursive enumeration walks left vertices in increasing index: try every currently available right neighbor in increasing index, then the option to leave this left vertex unmatched. A bitset tracks the used right vertices. At the final left vertex boundary, retain a candidate only if its size exceeds the largest witness seen so far. This explores every valid matching, so the greatest retained size is exact. Deterministic traversal chooses a specific witness when multiple maximum matchings exist; it does not assert uniqueness. Unmatched count equals 8−2×matching count.

The independent oracle constructs all 24 permutations of right vertices and all 16 subsets of left positions; each permutation/subset yields a valid disjoint-edge witness. Deduplicating gives 209 possible matching masks including the empty one. Sorting by size and finding the first mask contained in the graph determines the independent maximum count. The oracle verifies every one of 65,536 graphs, checks witness uniqueness of endpoints, edge membership, reconstructs the input mask from actual edges and checks counts.

SVG coordinates are x36 and204, y32+45i or y32+45j for the fixed vertices. Each line is drawn between the corresponding actual centers. Every matching edge is a present graph edge, with thick stroke; the table gives exact symbolic witness, independent of overlapping lines in the graphic.

```mermaid
flowchart TD
 A[Draft sixteen edge checkboxes] --> B[Encode graph mask]
 B --> C[Enumerate disjoint neighbor choices]
 C --> D[Retain largest witness]
 D --> E[Draw selected real edges and count]
 E --> F[Apply / undo / reset]
```

## Run and verify

Serve site directory over HTTP; runtime has no dependencies. Node24 npm test verifies all 65,536 bounded graphs, all 209 independent matching witnesses, exact deterministic presets, invalid masks and snapshot behavior. Hosted browser checks actual graph edges and selected line coordinates, native checkbox keyboard and touch, draft isolation, maximum counts for all presets, apply/undo/reset, four widths × two motion preferences, strict whole-page overflow, local table scroll, custom404 and no browser errors. These tests remain intended gates until actual hosted evidence.

## Sources and limits

MIT mathematics [lecture notes on bipartite matching](https://math.mit.edu/~goemans/18453S17/matching-notes.pdf), 2017, support the factual concept of disjoint graph edges and maximum matching. Source, artwork and symbolic examples are original; no copied problems, code or visuals. NASA Space Apps Create Your Own Challenge is broad independent educational inspiration only, not affiliation or entry. No private data, external runtime, persistence, real allocation or audio.

[Security](SECURITY.md) · [Contributing](CONTRIBUTING.md) · [Support](SUPPORT.md) · [Notice](NOTICE.md). Public source availability does not grant a distribution license.

## Observed hosted verification (2026-12-29 UTC)
Exact original source commit `c50afcda90dffee2e2337f6c46d5c7c7597cd881` passed [GitHub Pages](https://github.com/brajesh31-dev/bipartite-match-register/actions/runs/52546741924) (all three Node tests including every 65,536 graph, full browser fixture, and deployment) and [CodeQL](https://github.com/brajesh31-dev/bipartite-match-register/actions/runs/52546741993), with four of four JavaScript files, two of two Actions files and one of one HTML file scanned. A second independent maximum-size oracle enumerated sixteen possible subsets of left vertices per graph, requiring every right neighbor of an excluded left vertex to be in the vertex cover. The minimum cover size equals maximum matching size for bipartite graphs. All 1,048,576 candidate covers and 524,288 assertion groups passed, with 755,596 present/selected edge checks. The distribution of maximum counts 0 through 4 was 1, 104, 2,912, 24,696, 37,823.

Direct deployed browser confirmed 16 native checkboxes, initial five edges/four matches, exact first chosen SVG endpoints (36,32) to (204,77), Space on L1–R2 leaves the draft at three matches while applied remains four and focus stays on the checkbox, Apply updates witness and Undo restores it. Complete/empty/one-right/crossed presets returned exactly 4/0/1/4 matches; Reset restores initial selections/history zero. Artwork loaded and no application console errors or horizontal overflow were observed. At inspection time GitHub had main only, zero open PRs/issues and zero open code-scanning, Dependabot, malware and secret-scanning alerts. These are observed checks, not a guarantee of future security.
