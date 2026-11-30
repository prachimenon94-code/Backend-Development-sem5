# Experiment 14: Relational vs Document Databases — PostgreSQL & MongoDB

Implements the `student_management` database assignment in both PostgreSQL (`psql` + SQL + `JSONB`) and MongoDB (`mongosh`).

## Files

- [postgres_student_management.sql](./postgres_student_management.sql) — Database & `students` table creation, 5 student inserts, filtered reads, update, delete, `GROUP BY` aggregation, and `JSONB` queries with GIN index.
- [mongo_student_management.js](./mongo_student_management.js) — `mongosh` script with `insertMany`, `find`, `updateOne`, and `deleteOne`.

## Comparison: PostgreSQL (`jsonb`) vs MongoDB

| Aspect | PostgreSQL (`students` + `jsonb`) | MongoDB (`students` collection) |
|---|---|---|
| Schema | Strict typed columns (`id`, `name`, `email`, `enrollment_date`) with optional flexible `jsonb` | Schemaless JSON/BSON documents |
| Query Language | SQL + JSON operators (`->`, `->>`, `@>`) | MQL (`find`, `$set`, aggregation pipeline) |
| Indexing | B-tree for columns, GIN index for `jsonb` | `_id` index + secondary indexes |
| Transactions & Joins | Full ACID by default + native SQL `JOIN` | Multi-document transactions; `$lookup` instead of relational joins |
| Experience | Strong integrity & validation at the database layer; `INSERT` catches bad dates or duplicate emails immediately | Very fast to insert nested/varying records without migrations |
