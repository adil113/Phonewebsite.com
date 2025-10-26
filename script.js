let menulist = document.getElementById("menulist")
menulist.style.maxHeight ="0px";

function toggleMenu(){
    if(menulist.style.maxHeight == "0px")
    {
        menulist.style.maxHeight = "300px";
    }
    else{
        menulist.style.maxHeight ="0px"
    }
}




    var swiper = new Swiper(".mySwiper", {
      slidesPerView: 4,   // show 4 slides at once
      spaceBetween: 20,   // space between slides
      loop: true,         // infinite loop
      navigation: {
        nextEl: ".swiper-button-next",
        prevEl: ".swiper-button-prev",
      },
      pagination: {
        el: ".swiper-pagination",
        clickable: true,
      },
      breakpoints: {
        320: { slidesPerView: 1 },
        640: { slidesPerView: 2 },
        992: { slidesPerView: 3 },
        1200: { slidesPerView: 4 }
      }
    });


