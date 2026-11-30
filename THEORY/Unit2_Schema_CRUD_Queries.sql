-- Unit 2 (Lectures 13-17):
-- Database Schema Design, 3NF Normalization, CRUD Operations, and Query Optimization

-- 1. Normalized 3NF Tables (departments -> students -> enrollments <- courses)
CREATE TABLE departments (
    dept_id INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    dept_code VARCHAR(10) NOT NULL UNIQUE,
    dept_name VARCHAR(100) NOT NULL
);

CREATE TABLE students (
    student_id INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    full_name VARCHAR(100) NOT NULL,
    email VARCHAR(255) NOT NULL UNIQUE,
    dept_id INTEGER NOT NULL REFERENCES departments(dept_id),
    enrollment_year INTEGER NOT NULL CHECK (enrollment_year >= 2020)
);

CREATE TABLE courses (
    course_id INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    course_code VARCHAR(16) NOT NULL UNIQUE,
    title VARCHAR(120) NOT NULL,
    credits INTEGER NOT NULL CHECK (credits BETWEEN 1 AND 6)
);

CREATE TABLE enrollments (
    enrollment_id INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    student_id INTEGER NOT NULL REFERENCES students(student_id) ON DELETE CASCADE,
    course_id INTEGER NOT NULL REFERENCES courses(course_id) ON DELETE CASCADE,
    grade CHAR(2),
    UNIQUE (student_id, course_id)
);

-- 2. Seed Data (CREATE)
INSERT INTO departments (dept_code, dept_name) VALUES
('CSE', 'Computer Science and Engineering'),
('IT', 'Information Technology');

INSERT INTO students (full_name, email, dept_id, enrollment_year) VALUES
('Prachi Menon', 'prachi@university.edu', 1, 2024),
('Meera Nair', 'meera@university.edu', 2, 2024);

INSERT INTO courses (course_code, title, credits) VALUES
('CSFS3008P', 'Backend Development Lab', 2),
('CSDB2004', 'Database Management Systems', 4);

INSERT INTO enrollments (student_id, course_id, grade) VALUES
(1, 1, 'A+'),
(1, 2, 'A'),
(2, 1, 'A');

-- 3. Join Read Query (READ)
SELECT s.full_name, d.dept_code, c.course_code, c.title, e.grade
FROM enrollments e
JOIN students s ON s.student_id = e.student_id
JOIN departments d ON d.dept_id = s.dept_id
JOIN courses c ON c.course_id = e.course_id
WHERE d.dept_code = 'CSE';

-- 4. Update & Delete (UPDATE / DELETE)
UPDATE enrollments SET grade = 'O' WHERE student_id = 1 AND course_id = 1;
DELETE FROM enrollments WHERE student_id = 2 AND course_id = 1;

-- 5. Query Optimization (Indexes + EXPLAIN ANALYZE)
CREATE INDEX idx_students_dept_id ON students(dept_id);
CREATE INDEX idx_enrollments_student_course ON enrollments(student_id, course_id);

EXPLAIN ANALYZE
SELECT full_name, email FROM students WHERE dept_id = 1;
