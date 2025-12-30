let search = document.querySelector('.search-box');

document.querySelector('#search-btn').onclick = () => {
    search.classList.toggle('active');
    navbar.classList.remove('active');
}

let navbar = document.querySelector('.navbar');

document.querySelector('#menu-icon').onclick = () => {
    navbar.classList.toggle('active');
    search.classList.remove('active');
}

window.onscroll = () => {
     navbar.classList.remove('active');
    search.classList.remove('active');
}


let header = document.querySelector('headre');

window.addEventListener('scroll' , () => {
    header.classList.toggle('shadow' , window.scrollY >0);
});

function validateForm() {
  let name = document.getElementById("name").value;
  let email = document.getElementById("email").value;
  let number = document.getElementById("number").value;

  if (name === "") {
    alert("Name is required");
    return false;
  }

  if (email === "") {
    alert("Email is required");
    return false;
  }
  
  if (number === "") {
    alert("Number is required");
    return false;
  }

  alert("Form submitted successfully!");
  return true;
}