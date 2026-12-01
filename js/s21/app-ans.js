// function salary(hour, payPerHour) {
//     var s = hour * payPerHour;
//     return s;
// }

// var employee = [
//     { name: "ali", hour: 5, wage: 10 },
//     { name: "ali2", hour: 8, wage: 15 },
//     { name: "ali3", hour: 2, wage: 100 },
//     { name: "ali4", hour: 3, wage: 50 },
// ];

// for (var i = 0; i < employee.length; i++) {
//     var result = salary(employee[i].hour, employee[i].wage);
//     console.log(`${employee[i].name}: ${result}`);
// }

const students = [
    {
        id: 1,
        firstName: "James",
        lastName: "Anderson",
        age: 20,
        city: "London",
        grade: 18,
        course: "JavaScript",
        attendance: 92,
    },
    {
        id: 2,
        firstName: "Emma",
        lastName: "Williams",
        age: 21,
        city: "Manchester",
        grade: 15,
        course: "React",
        attendance: 85,
    },
    {
        id: 3,
        firstName: "Oliver",
        lastName: "Brown",
        age: 19,
        city: "Birmingham",
        grade: 12,
        course: "JavaScript",
        attendance: 78,
    },
    {
        id: 4,
        firstName: "Sophia",
        lastName: "Taylor",
        age: 22,
        city: "Liverpool",
        grade: 19,
        course: "React",
        attendance: 96,
    },
    {
        id: 5,
        firstName: "William",
        lastName: "Wilson",
        age: 20,
        city: "Leeds",
        grade: 9,
        course: "HTML & CSS",
        attendance: 72,
    },
    {
        id: 6,
        firstName: "Ava",
        lastName: "Davies",
        age: 18,
        city: "Bristol",
        grade: 17,
        course: "JavaScript",
        attendance: 91,
    },
    {
        id: 7,
        firstName: "George",
        lastName: "Evans",
        age: 23,
        city: "Sheffield",
        grade: 14,
        course: "React",
        attendance: 88,
    },
    {
        id: 8,
        firstName: "Isabella",
        lastName: "Thomas",
        age: 21,
        city: "Oxford",
        grade: 20,
        course: "React",
        attendance: 98,
    },
    {
        id: 9,
        firstName: "Harry",
        lastName: "Roberts",
        age: 19,
        city: "Cambridge",
        grade: 11,
        course: "HTML & CSS",
        attendance: 75,
    },
    {
        id: 10,
        firstName: "Mia",
        lastName: "Johnson",
        age: 20,
        city: "Nottingham",
        grade: 16,
        course: "JavaScript",
        attendance: 89,
    },
    {
        id: 11,
        firstName: "Jack",
        lastName: "Walker",
        age: 22,
        city: "York",
        grade: 8,
        course: "HTML & CSS",
        attendance: 68,
    },
    {
        id: 12,
        firstName: "Emily",
        lastName: "Thompson",
        age: 19,
        city: "Bath",
        grade: 13,
        course: "JavaScript",
        attendance: 82,
    },
    {
        id: 13,
        firstName: "Charlie",
        lastName: "White",
        age: 21,
        city: "Brighton",
        grade: 18,
        course: "React",
        attendance: 94,
    },
    {
        id: 14,
        firstName: "Grace",
        lastName: "Hughes",
        age: 20,
        city: "Reading",
        grade: 10,
        course: "HTML & CSS",
        attendance: 70,
    },
    {
        id: 15,
        firstName: "Thomas",
        lastName: "Green",
        age: 23,
        city: "Glasgow",
        grade: 16,
        course: "JavaScript",
        attendance: 87,
    },
];

function fullName(firstName, lastName) {
    return `${firstName} ${lastName}`;
}

function isPass(grade) {
    if (grade > 10) {
        return true;
    }
    return false;
}

// for (var i = 0; i < students.length; i++) {
//     var pass = isPass(students[i].grade);
//     var fName = fullName(students[i].firstName, students[i].lastName);
//     console.log(`${fName}: ${pass ? "passed" : "not passed"}`);
// }

// function avg(list) {
//     var sum = 0;
//     for (var i = 0; i < list.length; i++) {
//         sum += list[i].grade;
//     }
//     return sum / list.length;
// }
// console.log(avg(students));

function hasCourse(student, course) {
    if (student.course === course) {
        return true;
    }
    return false;
}

// for (var i = 0; i < students.length; i++) {
//     var hs = hasCourse(students[i], "JavaScript");
//     if (hs) {
//         console.log(fullName(students[i].firstName, students[i].lastName));
//     }
// }

const users = [
    {
        username: "john123",
        password: "john@123",
    },
    {
        username: "sarah22",
        password: "sarah@456",
    },
    {
        username: "mike_dev",
        password: "mike@789",
    },
    {
        username: "anna99",
        password: "anna@321",
    },
    {
        username: "david007",
        password: "david@654",
    },
    {
        username: "emma_dev",
        password: "emma@111",
    },
    {
        username: "alex2026",
        password: "alex@222",
    },
    {
        username: "oliver12",
        password: "oliver@333",
    },
];

// function getUser(username, password, userList) {
//     for (var i = 0; i < userList.length; i++) {
//         if (
//             userList[i].username === username &&
//             userList[i].password === password
//         ) {
//             return "login";
//         }
//     }
//     return "username or pass is not valid";
// }
// console.log(getUser("oliver12", "oliver@3333", users));
