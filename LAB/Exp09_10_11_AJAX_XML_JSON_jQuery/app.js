const tableBody = document.querySelector('#studentTable');
const courseBody = document.querySelector('#courseTable');
const statusMessage = document.querySelector('#status');
const searchInput = document.querySelector('#searchInput');

let loadedStudents = [];

// Safe DOM rendering helper using textContent
function displayStudents(students) {
  tableBody.replaceChildren();

  students.forEach((student) => {
    const row = document.createElement('tr');
    [student.id, student.name, student.course, student.email, student.semester].forEach((value) => {
      const cell = document.createElement('td');
      cell.textContent = value;
      row.appendChild(cell);
    });
    tableBody.appendChild(row);
  });
}

function displayCourses(courses) {
  courseBody.replaceChildren();

  courses.forEach((course) => {
    const row = document.createElement('tr');
    [course.code, course.title, course.credits, course.instructor].forEach((value) => {
      const cell = document.createElement('td');
      cell.textContent = value;
      row.appendChild(cell);
    });
    courseBody.appendChild(row);
  });
}

// Part E: Load JSON via jQuery AJAX
$('#loadJson').on('click', function () {
  $('#status').text('Loading JSON data...');

  $.ajax({
    url: 'students.json',
    method: 'GET',
    dataType: 'json',
    success: function (data) {
      loadedStudents = data.students;
      displayStudents(loadedStudents);
      $('#status').text('JSON data loaded using jQuery.');
    },
    error: function (xhr, status, error) {
      $('#status').text(`Request failed: ${error || status}`);
    }
  });
});

// Part D: Load XML via Fetch API + DOMParser
document.querySelector('#loadXml').addEventListener('click', async () => {
  statusMessage.textContent = 'Loading XML data...';

  try {
    const response = await fetch('students.xml');
    if (!response.ok) {
      throw new Error(`HTTP error: ${response.status}`);
    }

    const xmlText = await response.text();
    const xmlDocument = new DOMParser().parseFromString(xmlText, 'application/xml');

    if (xmlDocument.querySelector('parsererror')) {
      throw new Error('The XML document is invalid.');
    }

    loadedStudents = Array.from(xmlDocument.querySelectorAll('student')).map((student) => ({
      id: student.getAttribute('id'),
      name: student.querySelector('name').textContent,
      course: student.querySelector('course').textContent,
      email: student.querySelector('email').textContent,
      semester: student.querySelector('semester').textContent
    }));

    displayStudents(loadedStudents);
    statusMessage.textContent = 'XML data loaded successfully.';
  } catch (error) {
    statusMessage.textContent = `Error: ${error.message}`;
  }
});

// Practice Task 2: Client-side name search without another request
searchInput.addEventListener('input', (e) => {
  const query = e.target.value.trim().toLowerCase();
  const filtered = loadedStudents.filter((s) =>
    s.name.toLowerCase().includes(query)
  );
  displayStudents(filtered);
});

// Practice Task 3: Filter students by selected course using jQuery AJAX
$('#filterCourseBtn').on('click', function () {
  const selectedCourse = $('#courseSelect').val();
  $('#status').text('Filtering students...');

  $.ajax({
    url: 'students.json',
    method: 'GET',
    dataType: 'json',
    success: function (data) {
      loadedStudents = selectedCourse
        ? data.students.filter((s) => s.course === selectedCourse)
        : data.students;
      displayStudents(loadedStudents);
      $('#status').text(
        selectedCourse
          ? `Loaded students for ${selectedCourse}.`
          : 'Loaded all students.'
      );
    },
    error: function (xhr, status, error) {
      $('#status').text(`Request failed: ${error || status}`);
    }
  });
});

// Practice Task 4: Load Course Directory via Fetch API
document.querySelector('#loadCourses').addEventListener('click', async () => {
  statusMessage.textContent = 'Loading course directory...';

  try {
    const response = await fetch('courses.json');
    if (!response.ok) {
      throw new Error(`HTTP error: ${response.status}`);
    }
    const data = await response.json();
    displayCourses(data.courses);
    statusMessage.textContent = 'Course directory loaded successfully.';
  } catch (error) {
    statusMessage.textContent = `Error: ${error.message}`;
  }
});
