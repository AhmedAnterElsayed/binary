class Node {
    constructor(data, left = null, right = null) {
        this.data = data;
        this.left = left;
        this.right = right;
    }
}

export class Tree {
    constructor(array) {
        const uniqueSorted = [...new Set(array)].sort((a, b) => a - b);
        this.root = this.buildTree(uniqueSorted);
    }

    buildTree(array) {
        if (array.length === 0) return null;

        const mid = Math.floor(array.length / 2);
        const root = new Node(array[mid]);

        root.left = this.buildTree(array.slice(0, mid));
        root.right = this.buildTree(array.slice(mid + 1));

        return root;
    }

    includes(value, node = this.root) {
        if (!node) return false;
        if (value === node.data) return true;
        if (value < node.data) return this.includes(value, node.left);
        return this.includes(value, node.right);
    }

    insert(value, node = this.root) {
        if (!this.root) {
            this.root = new Node(value);
            return;
        }

        if (value === node.data) return;

        if (value < node.data) {
            if (!node.left) node.left = new Node(value);
            else this.insert(value, node.left);
        } else {
            if (!node.right) node.right = new Node(value);
            else this.insert(value, node.right);
        }
    }

    deleteItem(value, node = this.root, parent = null) {
        if (!node) return;

        if (value < node.data)
            return this.deleteItem(value, node.left, node);
        if (value > node.data)
            return this.deleteItem(value, node.right, node);

        // Node found
        if (!node.left && !node.right) {
            if (!parent) this.root = null;
            else if (parent.left === node) parent.left = null;
            else parent.right = null;
        } else if (node.left && node.right) {
            let successor = node.right;
            while (successor.left) successor = successor.left;
            node.data = successor.data;
            this.deleteItem(successor.data, node.right, node);
        } else {
            const child = node.left || node.right;
            if (!parent) this.root = child;
            else if (parent.left === node) parent.left = child;
            else parent.right = child;
        }
    }

    levelOrderForEach(callback) {
        if (!callback) throw new Error("Callback required");
        if (!this.root) return;

        const queue = [this.root];

        while (queue.length) {
            const node = queue.shift();
            callback(node.data);
            if (node.left) queue.push(node.left);
            if (node.right) queue.push(node.right);
        }
    }

    inOrderForEach(callback, node = this.root) {
        if (!callback) throw new Error("Callback required");
        if (!node) return;

        this.inOrderForEach(callback, node.left);
        callback(node.data);
        this.inOrderForEach(callback, node.right);
    }

    preOrderForEach(callback, node = this.root) {
        if (!callback) throw new Error("Callback required");
        if (!node) return;

        callback(node.data);
        this.preOrderForEach(callback, node.left);
        this.preOrderForEach(callback, node.right);
    }

    postOrderForEach(callback, node = this.root) {
        if (!callback) throw new Error("Callback required");
        if (!node) return;

        this.postOrderForEach(callback, node.left);
        this.postOrderForEach(callback, node.right);
        callback(node.data);
    }

    height(value) {
        const node = this._findNode(value);
        if (!node) return undefined;

        const getHeight = (n) => {
            if (!n) return -1;
            return 1 + Math.max(getHeight(n.left), getHeight(n.right));
        };

        return getHeight(node);
    }

    depth(value) {
        let current = this.root;
        let depth = 0;

        while (current) {
            if (value === current.data) return depth;
            if (value < current.data) current = current.left;
            else current = current.right;
            depth++;
        }
        return undefined;
    }

    isBalanced(node = this.root) {
        const check = (n) => {
            if (!n) return { balanced: true, height: -1 };

            const left = check(n.left);
            const right = check(n.right);

            const balanced =
                left.balanced &&
                right.balanced &&
                Math.abs(left.height - right.height) <= 1;

            return {
                balanced,
                height: 1 + Math.max(left.height, right.height),
            };
        };

        return check(node).balanced;
    }

    rebalance() {
        const values = [];
        this.inOrderForEach((v) => values.push(v));
        this.root = this.buildTree(values);
    }

    _findNode(value, node = this.root) {
        if (!node) return null;
        if (value === node.data) return node;
        if (value < node.data) return this._findNode(value, node.left);
        return this._findNode(value, node.right);
    }
}