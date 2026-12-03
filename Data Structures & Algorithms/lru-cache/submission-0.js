class Node {
    constructor (key, value) {
        this.key   = key;
        this.value = value;
        this.prev  = null;
        this.next  = null;
    }
}

class LRUCache {
     constructor(capacity) {
        this.capacity = capacity;
        this.cache    = new Map();

        // Dummy head and tail
        this.head = new Node(0, 0);
        this.tail = new Node(0, 0);

        this.head.next = this.tail;
        this.tail.prev = this.head;
    }

    // Remove a node from the linked list
    remove(node) {
        const prevNode = node.prev;
        const nextNode = node.next;

        prevNode.next = nextNode;
        nextNode.prev = prevNode;
    }

    // Insert a node immediately before the tail
    insertAtTail(node) {
        const prevNode = this.tail.prev;

        prevNode.next = node;
        node.prev = prevNode;

        node.next = this.tail;
        this.tail.prev = node;
    }

    get(key) {
        if (!this.cache.has(key)) {
            return -1;
        }

        const node = this.cache.get(key);

        // Move accessed node to MRU position
        this.remove(node);
        this.insertAtTail(node);

        return node.value;
    }

    put(key, value) {
        // If key already exists
        if (this.cache.has(key)) {
            const existingNode = this.cache.get(key);

            this.remove(existingNode);
        }

        // Create a new node
        const newNode = new Node(key, value);

        // Store node in hashmap
        this.cache.set(key, newNode);

        // Insert at MRU position
        this.insertAtTail(newNode);

        // Check capacity
        if (this.cache.size > this.capacity) {
            // Remove LRU node
            const lruNode = this.head.next;

            this.remove(lruNode);

            // Remove from hashmap
            this.cache.delete(lruNode.key);
        }
    }

}
