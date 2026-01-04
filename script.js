if(localStorage.getItem("users")===null){
    let users=[
        {user:"danyl",password:"1234"},
        {user:"nevin",password:"abcd"}
    ];

    localStorage.setItem("users",JSON.stringify(users));
}

function checkUser(){
    let username=document.getElementById("username").value;
    let password=document.getElementById("password").value;

    let users=JSON.parse(localStorage.getItem("users"));
    let found=false;

    for(let i=0;i<users.length;i++){
        
        if(username===users[i].user && password===users[i].password){
            found=true;
            break;

        }
    }
    if(found){
        alert("Login Successful");
    }
    else{
        alert("Wrong Username or Password");

    }
}   

document.getElementById("register").onclick=function(){
    let users=JSON.parse(localStorage.getItem("users"));
    let name=document.getElementById("name").value;
    let username=document.getElementById("new_user").value;
    let pass=document.getElementById("new_pass").value;
    let repass=document.getElementById("re_pass").value;

    for(let i=0;i<users.length;i++){
        if(username==users[i].user){
            alert("Username already exists");
            username="";
            return;
        }
    }
    if(pass!==repass){
        alert("Password not matching");
        return;
    }

    users.push({
        user:username,
        password:pass
    })

    localStorage.setItem("users",JSON.stringify(users));

    alert("Registration Successful");
}   