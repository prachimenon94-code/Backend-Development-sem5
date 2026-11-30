# Assignment 2 — PostgreSQL as SQL + NoSQL: Working with JSONB

**Name:** Prachi Menon  
**SAP ID / Roll No:** `590015329`  
**Course:** Backend Development (`CSFS3008P`)

---

## Part A — Conceptual Questions

### 1. What is `jsonb` in PostgreSQL, and how does it differ from the plain `json` type?

In PostgreSQL, `json` and `jsonb` both store valid JSON payloads, but their internal representations and runtime trade-offs are fundamentally different. The `json` type stores an exact copy of the raw input text verbatim, preserving whitespace, key ordering, and duplicate keys; because it is stored as text, PostgreSQL must re-parse the JSON string every time a query inspects a field inside it. In contrast, `jsonb` parses the input upon write and stores it in a **decomposed binary format**. During conversion, `jsonb` strips insignificant whitespace, does not preserve key order, and deduplicates keys (retaining the last value).

Because `jsonb` performs parsing and binary encoding during `INSERT` or `UPDATE`, **writes are slightly slower** than plain `json`. However, **reads, filtering, and indexing are dramatically faster** because queries navigate binary offsets directly without re-parsing text, and `jsonb` supports **GIN (Generalized Inverted Index)** indexes as well as containment (`@>`) and key-existence (`?`) operators.

```sql
CREATE TABLE api_events (
    id SERIAL PRIMARY KEY,
    raw_log JSON,          -- exact text preserved; slower to query
    payload JSONB NOT NULL -- decomposed binary; supports GIN indexing
);

SELECT payload ->> 'event_type' FROM api_events WHERE payload @> '{"status": 200}';
```

---

### 2. How can PostgreSQL work as both a SQL and a NoSQL database in the same table?

PostgreSQL acts as a hybrid SQL + NoSQL engine by combining **strict, schema-enforced relational columns** with a **flexible `jsonb` column** in a single table. Core business attributes that every record must guarantee—such as primary keys, foreign keys, timestamps, prices, or unique identifiers—stay in typed SQL columns protected by constraints (`NOT NULL`, `CHECK`, `UNIQUE`, `REFERENCES`). Meanwhile, category-specific or rapidly evolving attributes that differ from row to row are stored inside a `jsonb` document column.

This hybrid model eliminates the need to maintain dozens of sparse nullable columns or EAV (Entity-Attribute-Value) join tables whenever a new product type or user preference is introduced, while preserving full ACID transactions and relational joins across the table.

```sql
CREATE TABLE products (
    id INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    category VARCHAR(50) NOT NULL,
    price NUMERIC(10, 2) NOT NULL CHECK (price >= 0),
    attributes JSONB NOT NULL DEFAULT '{}'::jsonb
);
```

---

### 3. Examples of `->`, `->>`, `@>`, and `?` operators, and `->` vs `->>`

- **`->` (Extract JSON object field/element as `jsonb`)**: Keeps JSON typing so nested operators can be chained.
- **`->>` (Extract JSON object field/element as `text`)**: Converts the extracted value to plain PostgreSQL `text` for comparisons, casting, or display.

```sql
-- Assume row: ('ProBook 16', 'laptop', 89999.00, '{"cpu":"Ryzen 7","ram_gb":16,"ports":["USB-C","HDMI"]}')

-- 1. -> returns JSONB: {"cpu": "Ryzen 7"} / "Ryzen 7" (with JSON quotes)
SELECT attributes -> 'ports' FROM products WHERE name = 'ProBook 16';
-- Returns: ["USB-C", "HDMI"] (type: jsonb)

-- 2. ->> returns TEXT (no JSON quotes; can be cast to int/text)
SELECT attributes ->> 'cpu' FROM products WHERE name = 'ProBook 16';
-- Returns: Ryzen 7 (type: text)

-- 3. @> containment: true if left JSONB contains right JSONB structure
SELECT name FROM products WHERE attributes @> '{"ram_gb": 16}';
-- Returns: ProBook 16

-- 4. ? key-exists: true if top-level key exists in the JSONB object
SELECT name FROM products WHERE attributes ? 'ports';
-- Returns: ProBook 16
```

---

### 4. How can a GIN index on a `jsonb` column change query performance?

Without an index, querying inside a `jsonb` column forces PostgreSQL to execute a **Sequential Scan**, reading and inspecting every row's JSONB payload in the table. Creating a **GIN (Generalized Inverted Index)** on the `jsonb` column builds an inverted index mapping every key and key-value pair inside `attributes` to the table row pointers (`ctid`s). On large tables, this turns `O(N)` full-table scans into fast **Bitmap Index Scans** for containment (`@>`) and key-existence (`?`, `?|`, `?&`) queries.

However, a default `jsonb` GIN index does **not** accelerate range or inequality queries written with `->>` extraction (for example, `WHERE (attributes ->> 'ram_gb')::int >= 16` or `ORDER BY attributes ->> 'cpu'`), because GIN indexes index JSON keys/values for containment/existence rather than B-tree scalar ordering. Scalar `->>` filters require a functional B-tree index on the extracted expression.

```sql
CREATE INDEX idx_products_attributes ON products USING GIN (attributes);

-- Sped up by GIN index:
SELECT name FROM products WHERE attributes @> '{"wireless": true}';

-- NOT sped up by default GIN index (needs B-tree expression index instead):
SELECT name FROM products WHERE (attributes ->> 'ram_gb')::int >= 16;
```

---

### 5. Where could PostgreSQL + `jsonb` replace MongoDB, and where is MongoDB still better?

PostgreSQL with `jsonb` can cleanly replace MongoDB in applications whose **core domain is relational** (users, orders, payments, inventory) while only a subset of fields are semi-structured (product specs, metadata, user settings). PostgreSQL gives **multi-row/multi-table ACID transactions by default**, **native SQL `JOIN`s** between relational tables and `jsonb` fields, and **strict schema enforcement** (`NOT NULL`, foreign keys, `CHECK` constraints) alongside `jsonb` flexibility—reducing operational complexity to a single database engine.

MongoDB remains a better fit when data is **deeply nested and predominantly document-shaped with highly divergent schemas per record**, when developers want direct JSON/BSON object mapping without ORM translation, or when **horizontal write scaling via native auto-sharding** across commodity nodes is a primary requirement—because PostgreSQL scales vertically first and requires extra tooling (like Citus or manual partitioning) for multi-node write sharding.

---

## Part B — Hands-On Exercise: Product Catalog

### Task 1 — Schema

```sql
CREATE TABLE products (
    id INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    category VARCHAR(50) NOT NULL,
    price NUMERIC(10,2) NOT NULL,
    attributes JSONB
);
```

### Task 2 — Insert 5 Products Across 3 Categories

```sql
INSERT INTO products (name, category, price, attributes) VALUES
('Clean Code', 'book', 499.00,
    '{"author": "Robert C. Martin", "pages": 464, "language": "English"}'),
('Designing Data-Intensive Applications', 'book', 899.00,
    '{"author": "Martin Kleppmann", "pages": 616, "edition": 1}'),
('ThinkPad Pro 16', 'laptop', 94999.00,
    '{"cpu": "AMD Ryzen 7", "ram_gb": 16, "storage_gb": 512}'),
('IdeaPad Slim', 'laptop', 52999.00,
    '{"cpu": "Intel Core i5", "ram_gb": 8, "storage_gb": 512}'),
('Wireless Mouse', 'accessory', 1299.00,
    '{"color": "matte black", "wireless": true, "dpi": 1600}');
```

### Task 3 — Query by Category-Specific Attribute

```sql
-- 1. Books with more than 500 pages
SELECT name, attributes ->> 'author' AS author, (attributes ->> 'pages')::int AS pages
FROM products
WHERE category = 'book'
  AND (attributes ->> 'pages')::int > 500;

-- 2. Laptops with at least 16 GB RAM
SELECT name, attributes ->> 'cpu' AS cpu
FROM products
WHERE category = 'laptop'
  AND (attributes ->> 'ram_gb')::int >= 16;

-- 3. Accessories that are matte black
SELECT name, price, attributes ->> 'dpi' AS dpi
FROM products
WHERE category = 'accessory'
  AND attributes ->> 'color' = 'matte black';
```

### Task 4 — Containment Query

```sql
SELECT name, category, price
FROM products
WHERE attributes @> '{"wireless": true}';
```

### Task 5 — Update JSONB Without `ALTER TABLE`

```sql
UPDATE products
SET attributes = attributes || '{"discount_pct": 10}'
WHERE name = 'Wireless Mouse';

SELECT name, attributes FROM products WHERE name = 'Wireless Mouse';
```

### Task 6 — GIN Index and `EXPLAIN ANALYZE`

```sql
-- Before index: PostgreSQL performs a Seq Scan on products
EXPLAIN ANALYZE
SELECT name FROM products WHERE attributes @> '{"wireless": true}';

-- Create GIN index
CREATE INDEX idx_products_attributes ON products USING GIN (attributes);

-- After index (on larger tables or with enable_seqscan = off):
-- PostgreSQL uses Bitmap Index Scan on idx_products_attributes -> Bitmap Heap Scan on products
EXPLAIN ANALYZE
SELECT name FROM products WHERE attributes @> '{"wireless": true}';
```

*(Note: On a 5-row table, the PostgreSQL query planner may still pick `Seq Scan` because reading 1 heap page is cheaper than probing an index; forcing `SET enable_seqscan = off;` or inserting 10,000+ rows demonstrates the transition from `Seq Scan` to `Bitmap Index Scan` on `idx_products_attributes`.)*

### Task 7 — MongoDB Comparison (`mongosh`)

```javascript
use("product_catalog");

db.products.insertMany([
  { name: "Clean Code", category: "book", price: 499.00, attributes: { author: "Robert C. Martin", pages: 464, language: "English" } },
  { name: "Designing Data-Intensive Applications", category: "book", price: 899.00, attributes: { author: "Martin Kleppmann", pages: 616, edition: 1 } },
  { name: "ThinkPad Pro 16", category: "laptop", price: 94999.00, attributes: { cpu: "AMD Ryzen 7", ram_gb: 16, storage_gb: 512 } },
  { name: "IdeaPad Slim", category: "laptop", price: 52999.00, attributes: { cpu: "Intel Core i5", ram_gb: 8, storage_gb: 512 } },
  { name: "Wireless Mouse", category: "accessory", price: 1299.00, attributes: { color: "matte black", wireless: true, dpi: 1600 } }
]);

// Equivalent Task 3 queries
db.products.find({ category: "book", "attributes.pages": { $gt: 500 } });
db.products.find({ category: "laptop", "attributes.ram_gb": { $gte: 16 } });
db.products.find({ category: "accessory", "attributes.color": "matte black" });

// Equivalent Task 4 & Task 5
db.products.find({ "attributes.wireless": true });
db.products.updateOne({ name: "Wireless Mouse" }, { $set: { "attributes.discount_pct": 10 } });

// Index on nested field in MongoDB
db.products.createIndex({ "attributes.wireless": 1 });
```

**Comparison Notes:**
- **Syntax:** MongoDB dot-notation (`"attributes.ram_gb": { $gte: 16 }`) avoids casting because numeric types are preserved natively in BSON, whereas PostgreSQL `->>` returns `text` and requires `::int` casting for numeric comparisons (or `@>` for exact equality).
- **Indexing:** MongoDB uses targeted B-tree indexes on nested paths (`"attributes.ram_gb"`) which directly speed up range queries (`$gte`), whereas PostgreSQL's single `GIN` index covers arbitrary top-level containment (`@>`) and key checks (`?`) without declaring every nested path beforehand.
- **Ease of Use:** MongoDB feels frictionless for rapid document prototyping, while PostgreSQL gives stronger guarantees (`NOT NULL`, `NUMERIC(10,2)` precision for prices, foreign keys) in the exact same table.
