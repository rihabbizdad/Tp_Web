 const links = document.querySelectorAll(".nav-links a");
    const sections = document.querySelectorAll(".cv-section");

    links.forEach(link=>{
      link.addEventListener("click",e=>{
        e.preventDefault();
        const id = link.getAttribute("data-section");
        document.getElementById(id).scrollIntoView({behavior:"smooth",block:"start"});
      });
    });

    const observer = new IntersectionObserver(entries=>{
      entries.forEach(entry=>{
        if(entry.isIntersecting){
          links.forEach(l=>{
            l.classList.toggle("active", l.getAttribute("data-section")===entry.target.id);
          });
        }
      });
    },{threshold:0.5});

    sections.forEach(section=>observer.observe(section));

    const toggleBtn = document.getElementById("themeToggle");

    toggleBtn.addEventListener("click",()=>{
      document.body.classList.toggle("dark");
      toggleBtn.textContent =
        document.body.classList.contains("dark")
        ? " Mode clair"
        : " Mode sombre";
    });