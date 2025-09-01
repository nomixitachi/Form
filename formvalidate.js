function validateform(){
 const name=document.getElementById("name").value.trim();
 const email=document.getElementById("email").value.trim();

  const nameerror=document.getElementById("nameerror");
  const emailerror=document.getElementById("emailerror");
  let isValid="true";

  name.innerText="";
  email.innerText="";
  if(name===""){
    nameerror.innerText="Please enter a name*";
    isValid=false;
  }
  if(email===""){
    emailerror.innerText="Please enter an email*";
    isValid=false
  }else if(!email.includes("@")||!email.includes(".")){
    emailerror.innerText="Please enter a correct email address";
    isValid=false;
  }
  return isValid;
};