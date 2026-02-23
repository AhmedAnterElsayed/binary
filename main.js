import { Tree } from "./bst.js";

function randomArray(size = 15) {
    return Array.from({ length: size }, () =>
        Math.floor(Math.random() * 100)
    );
}

const tree = new Tree(randomArray());

console.log("Balanced?", tree.isBalanced());

console.log("Level Order:");
tree.levelOrderForEach((v) => console.log(v));

console.log("Pre Order:");
tree.preOrderForEach((v) => console.log(v));

console.log("Post Order:");
tree.postOrderForEach((v) => console.log(v));

console.log("In Order:");
tree.inOrderForEach((v) => console.log(v));

// Unbalance tree
tree.insert(150);
tree.insert(160);
tree.insert(170);
tree.insert(180);

console.log("Balanced after inserts?", tree.isBalanced());

tree.rebalance();

console.log("Balanced after rebalance?", tree.isBalanced());

console.log("Level Order After Rebalance:");
tree.levelOrderForEach((v) => console.log(v));