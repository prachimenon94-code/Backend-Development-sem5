-- Experiment 14: PostgreSQL Student Management Database (Relational + JSONB)

CREATE DATABASE student_management;
\c student_management

-- 1. Create students table
CREATE TABLE students (
    id INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    branch VARCHAR(50),
    email VARCHAR(255) UNIQUE,
    enrollment_date DATE DEFAULT CURRENT_DATE
);

-- 2. Insert at least 5 student records
INSERT INTO students (name, branch, email, enrollment_date)
VALUES
    ('Alice Sharma',  'CSE', 'alice@example.com',  '2024-01-15'),
    ('Bilal Khan',    'ECE', 'bilal@example.com',  '2023-08-10'),
    ('Carla Gomez',   'CSE', 'carla@example.com',  '2024-03-02'),
    ('Divya Nair',    'ME',  'divya@example.com',  '2023-11-20'),
    ('Ethan Brooks',  'CSE', 'ethan@example.com',  '2024-02-18');

-- 3. Read queries
SELECT * FROM students WHERE branch = 'CSE';
SELECT * FROM students WHERE enrollment_date > '2024-01-31';
SELECT * FROM students WHERE name ILIKE 'a%';

-- 4. Update query
UPDATE students
SET branch = 'AI/ML'
WHERE email = 'bilal@example.com';

-- 5. Delete query
SELECT * FROM students WHERE email = 'divya@example.com';
DELETE FROM students WHERE email = 'divya@example.com';

-- 6. Bonus aggregation
SELECT branch, COUNT(*) AS total
FROM students
GROUP BY branch
ORDER BY total DESC;

-- 7. Module 5: JSONB support in PostgreSQL
ALTER TABLE students ADD COLUMN profile JSONB;

UPDATE students
SET profile = '{"skills": ["python", "sql"], "clubs": {"robotics": true}}'
WHERE email = 'alice@example.com';

SELECT profile -> 'skills' AS skills_json FROM students WHERE email = 'alice@example.com';
SELECT profile ->> 'clubs' AS clubs_text FROM students WHERE email = 'alice@example.com';
SELECT * FROM students WHERE profile @> '{"clubs": {"robotics": true}}';

CREATE INDEX idx_students_profile ON students USING GIN (profile);
