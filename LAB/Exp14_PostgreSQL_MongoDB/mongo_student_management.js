// Experiment 14: MongoDB Equivalent (mongosh)

use("student_management");

db.students.insertMany([
  {
    name: "Alice Sharma",
    branch: "CSE",
    email: "alice@example.com",
    enrollment_date: new Date("2024-01-15")
  },
  {
    name: "Bilal Khan",
    branch: "ECE",
    email: "bilal@example.com",
    enrollment_date: new Date("2023-08-10")
  },
  {
    name: "Carla Gomez",
    branch: "CSE",
    email: "carla@example.com",
    enrollment_date: new Date("2024-03-02")
  }
]);

// Read students in CSE
printjson(db.students.find({ branch: "CSE" }).toArray());

// Update branch
db.students.updateOne(
  { email: "bilal@example.com" },
  { $set: { branch: "AI/ML" } }
);

// Delete record
db.students.deleteOne({ email: "carla@example.com" });
