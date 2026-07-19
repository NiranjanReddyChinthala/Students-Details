const search = document.getElementById('search');
const StudentDetails = document.getElementById('StudentDetails');
const AllStudents = document.getElementById('AllStudents');
const clear = document.getElementById('clear');

let students = [];
document.addEventListener('DOMContentLoaded',async ()=>{
    let data = await fetch('http://localhost:3000/',{
        method:'GET',
        headers:{'Content-Type':'application/json'},
    });
    let originalFormat = await data.json();
    console.log(originalFormat);

    originalFormat.map(item=>{
        students.push({studentId:item.StudentId,StudentName:item.StudentName,StudentFather:item.StudentFather,StudentRollNo:item.StudentRollNo,StudentEmail:item.StudentEmail,StudentBranch:item.StudentBranch,StudentCollege:item.StudentCollege,StudentMobileNo:item.StudentMobileNo});
        return students;
    })
    console.log("students",students)
});

count=0;
result=[]
document.getElementById("search").onclick = function(){
    count++;
    let RollNo = document.getElementById("RollNo").value;
    console.log("RollNo:",RollNo)
    if(count == 1){
        const student_details =`<h3>Student Details</h3>`;
        StudentDetails.insertAdjacentHTML("beforeend",student_details);
        let i = students.find(student => student.StudentRollNo == RollNo);
        console.log(i)
        console.log(result.push(i));
        for(let obj of result){
            for(let key in obj){
                console.log(key +" : "+obj[key])
            const student_Details =`<li>${key +":"+obj[key]}</li>`;
            StudentDetails.insertAdjacentHTML("beforeend",student_Details);
            }
        }
        let btn2 = document.createElement("button");
        btn2.innerText = "clear";
        StudentDetails.appendChild(btn2);
            

        btn2.onclick = function() {
            document.getElementById("StudentDetails").innerHTML=""; 
            count=0;
        }
    }
}

sum=0;
AllStudents.addEventListener('click',()=>{
    sum++;
    if(sum == 1){
        const student_details =`<h3>Student Details</h3>`;
        StudentDetails.insertAdjacentHTML("beforeend",student_details);
        for(let obj of students){
            for(let key in obj){
                console.log(key +" : "+obj[key])
            const student_Details =`<li>${key +":"+obj[key]}</li>`;
            StudentDetails.insertAdjacentHTML("beforeend",student_Details);
            }
            const br =`<br><br><br>`;
            StudentDetails.insertAdjacentHTML("beforeend",br);

            let btn2 = document.createElement("button");
            btn2.innerText = "delete";
            btn2.style.backgroundColor = "red";
            StudentDetails.appendChild(btn2);
                
            btn2.onclick = function() {
                value = students[i].studentId;
                console.log(value);
                fetch("http://localhost:3000/delete",{
                   method:'DELETE',
                   headers:{'Content-Type':'application/json'},
                   body:JSON.stringify({value})
                });
            }
        }
        let btn2 = document.createElement("button");
        btn2.innerText = "clear";
        StudentDetails.appendChild(btn2);

        btn2.onclick = function() {
            document.getElementById("StudentDetails").innerHTML=""; 
            sum=0;
        }
    }
});