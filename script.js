// Scroll to pricing
function scrollToSection() {
  document.getElementById("pricing").scrollIntoView({
    behavior: "smooth"
  });
}

function enroll(plan) {
  alert("Great choice! You selected " + plan + " plan 🚀");
  
  document.getElementById("contact").scrollIntoView({
    behavior: "smooth"
  });
}