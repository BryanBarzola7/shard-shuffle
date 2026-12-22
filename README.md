# Shard Shuffle

[Try the browser simulator](https://bryanbarzola7.github.io/shard-shuffle/)

Remove one cache node and see how many keys need a new home. Compare modulo placement with highest-random-weight (rendezvous) hashing while holding the key set constant.

The interesting part is that removal under rendezvous hashing affects only keys assigned to the removed node. Adding a node moves only the keys it wins. Modulo placement can also change assignments among the surviving nodes.

Each key has one owner. Nodes have equal weight, and the toy hash is deterministic. There are no actual caches or data transfers.

Open `index.html` locally. Run `node --test test.js` with Node 20+.
