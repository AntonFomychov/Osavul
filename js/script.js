var swiper1 = new Swiper(".main-page-headline-slider", {
    slidesPerView: 1,
    loop: true,
    speed: 1000,
    // autoplay: {
    //     delay: 10000,
    //     disableOnInteraction: false,
    // },
    pagination: {
      el: ".main-page-headline-slider-wrap .swiper-pagination",
      clickable: true
    },
});

var swiper2 = new Swiper(".projects-bottom-slider", {
  slidesPerView: "auto",
  loop: true,
  autoplay: {
    delay: 0,
    disableOnInteraction: false,
  },
  spaceBetween: 20,
  speed: 5000,
  breakpoints: {
    1281: {
      enabled: false,
      spaceBetween: 18,
    }
  }
});

var swiper3 = new Swiper(".projects-top-slider", {
  slidesPerView: "auto",
  loop: true,
  autoplay: {
    delay: 0,
    disableOnInteraction: false,
    reverseDirection: true,
  },
  spaceBetween: 20,
  speed: 5000,
  breakpoints: {
    1281: {
      enabled: false,
      spaceBetween: 18,
    }
  }
});

var swiper4 = new Swiper(".rewiews-slider", {
  slidesPerView: "auto",
  centeredSlides: true,
  loop: true,
  speed: 1000,
  spaceBetween: 18,
  // autoplay: {
  //     delay: 10000,
  //     disableOnInteraction: false,
  // },
  pagination: {
    el: ".rewiews-slider-wrap .swiper-pagination",
    clickable: true
  },
  breakpoints: {
    992: {
      slidesPerView: 4,
      loop: true,
      speed: 1000,
      spaceBetween: 20,
      // autoplay: {
      //     delay: 10000,
      //     disableOnInteraction: false,
      // },
      centeredSlides: false,
      pagination: {
        el: ".rewiews-slider-wrap .swiper-pagination",
        clickable: true
      },
    },
    768: {
      slidesPerView: 3,
      loop: true,
      speed: 1000,
      spaceBetween: 20,
      // autoplay: {
      //     delay: 10000,
      //     disableOnInteraction: false,
      // },
      centeredSlides: false,
      pagination: {
        el: ".rewiews-slider-wrap .swiper-pagination",
        clickable: true
      },
    },
    641: {
      slidesPerView: 2,
      loop: true,
      speed: 1000,
      spaceBetween: 20,
      // autoplay: {
      //     delay: 10000,
      //     disableOnInteraction: false,
      // },
      centeredSlides: false,
      pagination: {
        el: ".rewiews-slider-wrap .swiper-pagination",
        clickable: true
      },
    },
  }
});

$('.header-burger-menu-close-button').click(function(){
  if($('.header-wrap .nav').hasClass("open")) {
          $('.header-wrap .nav').removeClass('open');
        } else {
           $('.header-wrap .nav').addClass('open');
        }
});

$('.header-burger-menu-button').click(function(){
  if($('.header-wrap .nav').hasClass("open")) {
          $('.header-wrap .nav').removeClass('open');
        } else {
           $('.header-wrap .nav').addClass('open');
        }
});

$(window).scroll(function stickyMenu() {
  var fx = $(window).scrollTop();

  if ($(window).scrollTop() > 700) {
      if (fx > lastScrollTop) {
        $('header .container').removeClass('fixed');
      } else {
        $('header .container').addClass('fixed');
      }

  } else {
    $('header .container').removeClass('fixed');
  }

  lastScrollTop = fx;
})

$('.catalog-on-order-grid__open-button').click(function(){
  if($('.catalog-on-order-grid').hasClass("open")) {
          $('.catalog-on-order-grid').removeClass('open');
        } else {
           $('.catalog-on-order-grid').addClass('open');
        };
  if ($('.catalog-on-order-grid__open-button .text').text() === "Показати більше") {
          $('.catalog-on-order-grid__open-button .text').text("Показати менше");
        } else {
          $('.catalog-on-order-grid__open-button .text').text("Показати більше");
        };
});

