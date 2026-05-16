const contactForm =document.getElementById("contactForm");
const emailInput =document.getElementById("email");
const emailError =document.getElementById("emailError");
let responses =JSON.parse(
localStorage.getItem("responses")
)
|| [];
function validateEmail(email){
  const regex =
  /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return regex.test(email);
}
contactForm.addEventListener(
"submit",
function(event){
 event.preventDefault();
  const name =document.getElementById("name").value;
  const email =emailInput.value;
  const message =document.getElementById("message").value;
  if(!validateEmail(email)){
    emailError.textContent =
    "Please enter a valid email address";
    return;
  }
  emailError.textContent = "";
  const userData = {
     name:name,
    email:email,
    message:message,
    time:new Date().toLocaleString()
  };
  responses.push(userData);
  localStorage.setItem(
    "responses",
    JSON.stringify(responses)
  );
  alert("Message Sent Successfully");
  contactForm.reset();
});
const adminLink =document.getElementById("adminLink");
const adminSection =document.getElementById("admin-login");
adminLink.addEventListener(
"click",
function(event){
  event.preventDefault();
  adminSection.style.display ="block";
  adminSection.scrollIntoView({
    behavior:"smooth"
  });
});
const loginForm =document.getElementById("loginForm");
const userResponses =document.getElementById("user_responses");
const responsesContainer =document.getElementById("responses_container");
loginForm.addEventListener(
"submit",
function(event){
  event.preventDefault();
  const username =document.getElementById("username").value;
  const password =document.getElementById("password").value;
  if(username === "admin"&&password === "admin123"){
    loginForm.style.display ="none";
    userResponses.style.display ="block";
    displayResponses();
  }
  else{
    alert("Invalid Username or Password");
  }
});
function displayResponses(){
  responsesContainer.innerHTML = "";
  const savedResponses =JSON.parse(
    localStorage.getItem("responses")
  )
  || [];
  if(savedResponses.length === 0){
    responsesContainer.innerHTML ="<p>No Responses Yet</p>";
    return;
  }
  savedResponses.forEach(function(item){
    const card =document.createElement("div");
    card.classList.add("response_card");
    card.innerHTML = `
      <p>
      <strong>Name:</strong>
      ${item.name}
      </p>
      <p>
      <strong>Email:</strong>
      ${item.email}
      </p>
      <p>
      <strong>Message:</strong>
      ${item.message}
      </p>
      <p>
      <strong>Time:</strong>
      ${item.time}
      </p>
    `;
    responsesContainer
    .appendChild(card);
  });
}
const toggleBtn =document.getElementById("toggle_theme");
if(localStorage.getItem("theme")=== "dark"){
  document.body.classList
  .add("dark-mode");
  toggleBtn.innerHTML = "☀️";
}
toggleBtn.addEventListener(
"click",
function(){
  document.body.classList
  .toggle("dark-mode");
  if(
    document.body.classList
    .contains("dark-mode")
  ){
    localStorage.setItem(
      "theme",
      "dark"
    );
    toggleBtn.innerHTML = "☀️";
  }
  else{
    localStorage.setItem(
      "theme",
      "light"
    );
    toggleBtn.innerHTML = "🌙";
  }
});