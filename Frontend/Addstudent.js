const Submit = document.getElementById("Submit");

Submit.addEventListener('click',function(){
    let Name = document.getElementById("name").value;
    let FatherName = document.getElementById("father_Name").value;
    let Roll_No = document.getElementById("RollNo").value;
    let Email = document.getElementById("email").value;
    let Branch = document.getElementById("branch").value;
    let College = document.getElementById("college").value;
    let mobileNo = document.getElementById("mobileNo").value;

    fetch('http://localhost:3000/add-item',{
        method:'POST',
        headers:{'Content-Type':'application/json'},
        body:JSON.stringify({Name,FatherName,Roll_No,Email,Branch,College,mobileNo})
    })

    console.log("Name:",Name);
    console.log("FatherName:",FatherName);
    console.log("Roll_No:",Roll_No);
    console.log("Email:",Email);
    console.log("Branch:",Branch);
    console.log("college:",College);
    console.log("Mobile:",mobileNo);
});