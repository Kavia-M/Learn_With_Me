A DSA problem helped me revisit an important Core Java concept: the equals() and hashCode() contract.

While solving the Number of Distinct Islands problem, I used a HashSet\<List\<Node>> to store unique island shapes, where each Node contained relative row and column coordinates.

However, the HashSet was treating identical shapes as distinct.

The reason?

Node a = new Node(1, 2);\
Node b = new Node(1, 2);

a.equals(b); // false

By default, the equals() method inherited from the Object class compares object identity rather than field values.

To achieve value-based equality, I needed to override both methods:

@Override\
public boolean equals(Object obj) {\
    if (this == obj) return true;\
    if (!(obj instanceof Node)) return false;

    Node other = (Node) obj;\
    return row == other.row && col == other.col;\
}

@Override\
public int hashCode() {\
    return Objects.hash(row, col);\
}

But why override both?

🔹 Overriding only equals():\
Two logically equal objects may have different hash codes. HashSet may search different buckets and fail to identify duplicates.

🔹 Overriding only hashCode():\
Two objects with identical values will have the same hash code, but the default equals() will still treat them as different objects.

🔹 Overriding both:\
HashSet can correctly identify logically equal objects and eliminate duplicates.

The Java contract:

• Equal objects must have equal hash codes.

• Objects with equal hash codes need not be equal (hash collisions).

Another interesting learning was that even when storing a List\<Node> inside a HashSet, the list's equality and hash code depend on its individual elements.

A good reminder that solving DSA problems is not just about algorithms — it also strengthens our understanding of the programming language and its underlying mechanisms.

\#Java #CoreJava #DSA #DataStructures #HashSet #CodingInterview #LearningInPublic