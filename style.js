const navbarContainer =  document.getElementById("navbar-container");
const heroContent = document.querySelector('.hero-content')
const dropDownmenu = document.querySelector('.dropdown-menu1')


window.addEventListener("scroll", () => {
  if (window.scrollY > 10) {
  navbarContainer.classList.add ("scrolled");
  heroContent.classList.add("scrolled")
  dropDownmenu.classList.add("scrolled")

  } else {
  navbarContainer.classList.remove ("scrolled");
  heroContent.classList.remove("scrolled")
  dropDownmenu.classList.remove("scrolled")

  }
});
