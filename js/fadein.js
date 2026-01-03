document.addEventListener('DOMContentLoaded', function() {
  const fadeEls = document.querySelectorAll('.fade-in-on-scroll');
  const options = {
    threshold: 0.5
  };

  const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if(entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, options);

  fadeEls.forEach(el => observer.observe(el));
});

document.addEventListener("DOMContentLoaded", () => {
    const svgs = document.querySelectorAll(".svg-draw");
    const observer = "IntersectionObserver" in window
      ? new IntersectionObserver(handle, {
          threshold: 0.1,
          rootMargin: "0px 0px 0px 0px"
        })
      : null;
  
    function handle(entries) {
      entries.forEach(entry => {
        const lines = entry.target.querySelectorAll(".stroke");
        if (entry.isIntersecting) {
          lines.forEach(el => {
            el.classList.remove("animate");
            void el.getBoundingClientRect();
            el.classList.add("animate");
          });
        } else {
          lines.forEach(el => {
            const len = parseFloat(el.style.strokeDasharray) || 1000;
            el.classList.remove("animate");
            el.style.strokeDashoffset = String(len);
          });
        }
      });
    }
  
    svgs.forEach(svg => {
      if (observer) {
        observer.observe(svg);
      } else {
        svg.querySelectorAll(".stroke").forEach(el => el.classList.add("animate"));
      }
    });
  });
