// Styling with JavaScript
document.body.style.margin = "0";
document.body.style.height = "100vh";
document.body.style.display = "flex";
document.body.style.justifyContent = "center";
document.body.style.alignItems = "center";
document.body.style.background = "linear-gradient(135deg, #6a11cb, #2575fc)";
document.body.style.fontFamily = "Arial, sans-serif";

const box = document.getElementById("login-box");
box.style.background = "#fff";
box.style.padding = "30px";
box.style.borderRadius = "12px";
box.style.boxShadow = "0 8px 20px rgba(0,0,0,0.2)";
box.style.textAlign = "center";
box.style.width = "250px";

const inputs = document.querySelectorAll("input");
inputs.forEach(input => {
  input.style.width = "100%";
  input.style.padding = "10px";
  input.style.margin = "8px 0";
  input.style.border = "1px solid #ccc";
  input.style.borderRadius = "8px";
});

const btn = document.getElementById("login-btn");
btn.style.width = "100%";
btn.style.padding = "10px";
btn.style.border = "none";
btn.style.borderRadius = "8px";
btn.style.background = "#2575fc";
btn.style.color = "#fff";
btn.style.cursor = "pointer";
btn.style.fontWeight = "bold";
btn.style.transition = "0.3s";

btn.onmouseover = () => {
  btn.style.background = "#6a11cb";
};
btn.onmouseout = () => {
  btn.style.background = "#2575fc";
};
