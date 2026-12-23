const student = [
    {
        id:1,name:"Rahul Patil"
        ,email: "rahul@gmail.com",
        course : "Mern Stack", marks : 85,
        city:"Pune",isActive: true
    },
        {
        id:2,name:"Suhas Patil"
        ,email: "suhas@gmail.com",
        course : "MERN Stack", marks : 70,
        city:"Mumbai",isActive: true
    },    {
        id:3,name:"Ravi Patil"
        ,email: "ravi@gmail.com",
        course : "DataScience", marks : 75,
        city:"Pune",isActive: true
    },
]

console.log(student)

console.log(student[0])

const result = student.map(student => ({
    name: student.name,
    email: student.email,
    course: student.course
}));

console.log(result);

const results = student.filter((student) => {
    return student.course === "MERN Stack";
});

console.log(results);

const score = student.filter((student) =>{
    return student.marks > 75;
});

console.log(score);
const res = student.find((student) => {
    return student.id === 3;
});

console.log(res);

const sorting = student.sort((a, b) => {
    return b.marks - a.marks;
});

console.log(sorting);

const re = student.map((student) => {
    return student.name.toUpperCase();
});

console.log(re);