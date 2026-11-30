"""
Unit 1 (Lecture 05): RESTful APIs and FastAPI.
Demonstrates Pydantic schema validation, REST endpoints, and HTTP status codes.

Run with:
    pip install fastapi uvicorn
    uvicorn Unit1_FastAPI_REST:app --reload
"""
from typing import Dict, List
from fastapi import FastAPI, HTTPException, status
from pydantic import BaseModel, Field

app = FastAPI(title="Unit 1 Student REST API", version="1.0.0")


class StudentCreate(BaseModel):
    name: str = Field(..., min_length=2, max_length=100)
    branch: str = Field(..., min_length=2, max_length=50)
    semester: int = Field(5, ge=1, le=8)


class StudentOut(StudentCreate):
    id: int


students_db: Dict[int, StudentOut] = {
    1: StudentOut(id=1, name="Prachi Menon", branch="CSE", semester=5),
    2: StudentOut(id=2, name="Meera Nair", branch="IT", semester=5),
}
next_id = 3


@app.get("/students", response_model=List[StudentOut])
def list_students():
    return list(students_db.values())


@app.get("/students/{student_id}", response_model=StudentOut)
def get_student(student_id: int):
    if student_id not in students_db:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Student not found")
    return students_db[student_id]


@app.post("/students", response_model=StudentOut, status_code=status.HTTP_201_CREATED)
def create_student(payload: StudentCreate):
    global next_id
    student = StudentOut(id=next_id, **payload.model_dump())
    students_db[next_id] = student
    next_id += 1
    return student


@app.delete("/students/{student_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_student(student_id: int):
    if student_id not in students_db:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Student not found")
    del students_db[student_id]
