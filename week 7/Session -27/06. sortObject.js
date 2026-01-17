let student=[
    {"name":"Nikhil kumar", marks:80},
    {"name":"Aman",marks:60},
    {"name":"Raj sinha",marks:90},
];

//student.sort((a,b)=>a.marks-b.marks);// ascending
student.sort((a,b)=>b.marks-a.marks);// descending
console.log(student);