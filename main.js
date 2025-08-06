const navLinks = document.getElementById("nav-links")
const menuBtn = document.getElementById("menu-btn")
const menuBtnIcon = menuBtn.querySelector("i")

menuBtn.addEventListener("click", ()=>{
     navLinks.classList.toggle("open")

    
     const isOpen = navLinks.classList.contains("open")
     menuBtnIcon.setAttribute("class", isOpen ? "ri-close-line" : "ri-menu-line")

})

navLinks.addEventListener("click", (e) =>{
    navLinks.classList.remove("open")
    menuBtnIcon.setAttribute("class", "ri-menu-3-line")
})

// swiper & slider





// window.addEventListener('scroll', () => {
    //   const scrollY = window.scrollY;
    //   console.log("Scrolled to: ", scrollY);
    
    //   if (scrollY > 10) {
        //     header.classList.add('scrolled');
        //     header.style.filter = "brightness(0.5)";
        // } else {
            //     header.classList.remove('scrolled');
            //     header.style.filter = "brightness(1)";
            //   }
            // });

            
//scroll activated animation              
const header = document.querySelector("header")
const headerText = header.querySelector("h1")

window.addEventListener('scroll', () => {
  const scrollY = window.scrollY;

    //header node
  if (scrollY > 80) {
    header.classList.add('scrolled');
  } else {
    header.classList.remove('scrolled');
  }

  // h1 node
  if (scrollY > 10) {
    headerText.classList.add('scrolled');
    // headerText.style.textShadow = "0 0 10px rgba(255, 255, 255, 0.4)"
  } else {
    headerText.classList.remove('scrolled');
  }
});

// for the testimonials slider

 import Swiper from 'https://cdn.jsdelivr.net/npm/swiper@11/swiper-bundle.min.mjs';

  const swiper = new Swiper('.swiper', {
    loop: true,
    spaceBetween: 30,
    grabCursor: true,
    autoplay: {
      delay: 4000,
      disableOnInteraction: false,
    },
    pagination: {
      el: '.swiper-pagination',
      clickable: true,
    },
  });


  // SCROLL REVEAL ANIMATION

  const scrollRevealOption = {
  distance: "50px",
  origin: "bottom",
  duration: 1000,
};

ScrollReveal().reveal(".header__image img", {
  duration: 500,
});
ScrollReveal().reveal(".header__content h1", {
  ...scrollRevealOption,
  delay: 500,
});

ScrollReveal().reveal(".header__content .header__btn", {
  ...scrollRevealOption,
  delay: 1000,
});

ScrollReveal().reveal(".products__container .section__header", {
  ...scrollRevealOption,
  delay: 500,
  distance:"200px"
});


// const productItem = document.querySelector("products__container .products__grid .product__item");
// Planning to add reveal effect for each product item


ScrollReveal().reveal(".products__container .products__grid", {
  ...scrollRevealOption,
  delay: 1000,
});

// Artist section reveal


ScrollReveal().reveal(".artist__container .artist__hero__image", {
  ...scrollRevealOption,
  delay: 500,
});

ScrollReveal().reveal(".artist__container .artist__content", {
  ...scrollRevealOption,
  delay: 700,
});

ScrollReveal().reveal(".artist__container .artist__hero__image", {
  ...scrollRevealOption,
  delay: 500,
});


ScrollReveal().reveal(".artist__container .artist__grid", {
  ...scrollRevealOption,
  delay: 1000,
});

// Clients section reveal

ScrollReveal().reveal(".client__container :is(.section__description, .section__header)", {
  ...scrollRevealOption,
  delay: 500,
});


ScrollReveal().reveal(".client__container .section__header", {
  ...scrollRevealOption,
  delay: 500,
});


ScrollReveal().reveal(".client__container .swiper", {
  ...scrollRevealOption,
  delay: 500,
});

// subscribe section reveal

ScrollReveal().reveal(".subscribe__container .subscribe__content", {
  ...scrollRevealOption,
  delay: 500,
  origin:"left",
});

// footer section reveal

ScrollReveal().reveal("footer .footer__col", {
  ...scrollRevealOption,
  delay: 800,
});


ScrollReveal().reveal("footer .footer__bar", {
  ...scrollRevealOption,
  delay: 800,
  origin: "right",
});



