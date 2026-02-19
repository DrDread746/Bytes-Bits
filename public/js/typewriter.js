document.addEventListener("DOMContentLoaded", () => {
  const heading = document.getElementById("typewriter-text");
  if (!heading) return;

  const text = heading.getAttribute("data-text");
  heading.textContent = ""; 

  let index = 0;

  function typeWriter() {
    if (index < text.length) {
      const span = document.createElement("span");
      span.textContent = text.charAt(index);
      span.style.opacity = 0; 
      span.style.transition = "opacity 0.3s ease";
      heading.appendChild(span);
      setTimeout(() => {
        span.style.opacity = 1;
      }, 20);

      index++;
      setTimeout(typeWriter, 150); 
    } else {
      setTimeout(() => {
        heading.textContent = "";
        index = 0;
        typeWriter();
      }, 2000);
    }
  }

  typeWriter();
});
