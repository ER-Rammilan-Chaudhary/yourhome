jQuery(document).ready(function ($) {
  /** Sticky Header **/
  $(window).on('scroll', function () {
    if ($(window).scrollTop() > 60) {
      $('.header').addClass('sticky');
    } else {
      $('.header').removeClass('sticky');
    }
  });

  /** Accordion **/
  $(document).on('click', '.accordian .acc-items .acc-title', function () {
    let $this = $(this);
    $('.acc-title').not($this).removeClass('active')
      .next('.acc-content').slideUp()
      .parent('.acc-items').removeClass('active');
    $this.toggleClass('active')
      .next('.acc-content').stop(true, true).slideToggle()
      .parent('.acc-items').toggleClass('active');
  });


  // mobile list toggle
  $('.mobile-bar').click(function () {
    $(this).toggleClass('active');
    $('body').toggleClass('scroll-stop');
    $('.mobile_menu_slide').toggleClass('show');
  });

  $('.mobile_menu_slide .navigation li').each(function () {
    const $li = $(this);
    const $submenu = $li.children('ul');

    if ($submenu.length > 0) {
      $('<span class="arrow"></span>').insertBefore($submenu);
      $submenu.hide();

      // Click event on arrow
      $li.children('.arrow').on('click', function (e) {
        e.stopPropagation();
        const $arrow = $(this);
        const $targetSubmenu = $arrow.siblings('ul');
        $targetSubmenu.slideToggle(200);
        $arrow.toggleClass('open');
      });
    }
  });

  $('.mobile_menu_slide .close-btn').on('click', function (e) {
    e.preventDefault();
    e.stopPropagation();
    $(this).closest('.mobile_menu_slide').removeClass('show');
  });


  /** Load More Text **/
  $('.text .load-more').on('click', function () {
    const $wrapper = $(this).parents('.text');
    $wrapper.removeClass('fix_height').addClass('expanded');
    $(this).hide();
  });


//  filter category 
// Initialize multiple card-swiper instances with filters
document.querySelectorAll('.offer_sec').forEach((wrapper) => {
  const swiperEl = wrapper.querySelector('.card-swiper');
  const nextBtn = wrapper.querySelector('.swiper_card_next');
  const prevBtn = wrapper.querySelector('.swiper_card_prev');
  const filterButtons = wrapper.querySelectorAll('.filter-btn');
  const cards = wrapper.querySelectorAll('.card-swiper .swiper-slide');

  // Initialize Swiper instance
  const swiper = new Swiper(swiperEl, {
    slidesPerView: 'auto',
     slidesPerGroup: 1, 
    spaceBetween: 20,
    loop: false,
    navigation: {
      nextEl: nextBtn,
      prevEl: prevBtn,
    },
  });

  // Filter logic
  filterButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      filterButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.getAttribute('data-filter');

      cards.forEach(card => {
        const category = card.getAttribute('data-category');
        const show = filter === 'all' || category === filter;
        card.classList.toggle('hidden', !show);
      });

      swiper.update(); 
    });
  });
});




/** review-slider-two **/
new Swiper('.review-slider-two', {
  slidesPerView: 3,
  spaceBetween: 28,
  loop: false,
  navigation: {
    nextEl: '.review-next',
    prevEl: '.review-prev',
  },
  breakpoints: {
    0: {
      slidesPerView: 1.2,
      spaceBetween: 16,
    },
    768: {
      slidesPerView: 2.4,
      spaceBetween: 20,
    },
    1024: {
      slidesPerView: 3,
      spaceBetween: 28,
    },
  },
  on: {
    init: function (swiper) {
      const next = document.querySelector('.review-next');
      const prev = document.querySelector('.review-prev');

      // Check if there’s anything to scroll
      if (swiper.isBeginning && swiper.isEnd) {
        next.style.display = 'none';
        prev.style.display = 'none';
      } else {
        next.style.display = 'flex';
        prev.style.display = 'flex';
      }
    }
  }
});


/** Teams Slider — Multiple Instances with Breakpoints **/
document.querySelectorAll('.teams-slider').forEach((sliderEl) => {
  const container = sliderEl.closest('.team_meet');

  new Swiper(sliderEl, {
    slidesPerView: 3,
    spaceBetween: 33,
    loop: false,
    navigation: {
      nextEl: container.querySelector('.teams-next'),
      prevEl: container.querySelector('.teams-prev'),
    },
    breakpoints: {
      0: {
        slidesPerView: 1.4,
        spaceBetween: 20,
      },
      600: {
        slidesPerView: 1.5,
        spaceBetween:20,
      },
      768: {
        slidesPerView: 2.5,
       
      },
      1024: {
        slidesPerView: 3.5,
      },
    },
  });
});


  // uitgelicht_slider 
  const uitgelichtSlider = new Swiper('.uitgelicht_slider', {
    slidesPerView: 2,
    spaceBetween: 20,
    loop: false,
    navigation: {
      nextEl: '.uitgelicht-next',
      prevEl: '.uitgelicht-prev',
    },
    breakpoints: {
      1024: { slidesPerView: 2 },
      768: { slidesPerView: 2 },
      600: { slidesPerView: 1.5 },
      0: { slidesPerView: 1.4 },
    },
    on: {
      init: function (swiper) {
        const next = document.querySelector('.uitgelicht-next');
        const prev = document.querySelector('.uitgelicht-prev');

        if (swiper.isBeginning && swiper.isEnd) {
          next.style.display = 'none';
          prev.style.display = 'none';
        } else {
          next.style.display = 'flex';
          prev.style.display = 'flex';
        }
      }
    }
  });


  // uitgelicht_slider slider 
document.querySelectorAll('.uitgelicht_slider').forEach((sliderEl) => {
  const container = sliderEl.closest('.uitgelicht_sec');

  new Swiper(sliderEl, {
    spaceBetween: 20,
    slidesPerView: 2,
    navigation: {
      nextEl: container.querySelector('.uitgelicht-next'),
      prevEl: container.querySelector('.uitgelicht-prev'),
    },
    breakpoints: {
      0: { slidesPerView: 1.4, spaceBetween: 16 },
      601: { slidesPerView: 1.5, spaceBetween: 16 },
      768: { slidesPerView: 2 },
      1024: { slidesPerView: 2 },
    },
    on: {
      init(swiper) {
        const next = container.querySelector('.uitgelicht-next');
        const prev = container.querySelector('.uitgelicht-prev');
        const hide = swiper.isBeginning && swiper.isEnd;
        next.style.display = hide ? 'none' : 'flex';
        prev.style.display = hide ? 'none' : 'flex';
      }
    }
  });
});



// Review Swiper (without grid layout)
document.querySelectorAll('.reviewSlider').forEach((sliderEl) => {
  const container = sliderEl.closest('.review-info-box');
  new Swiper(sliderEl, {
    slidesPerView: 3,
    spaceBetween: 28,
    navigation: {
      nextEl: container.querySelector('.review-next'),
      prevEl: container.querySelector('.review-prev'),
    },
    breakpoints: {
      
      768: {
        slidesPerView: 3,
         
      },
      601: {
        slidesPerView: 2,
         spaceBetween: 20,
      },

        0: {
        slidesPerView: 1.4,
         spaceBetween: 20,
      },
     
    },

    on: {
      init() {
        const total = this.slides.length;
        const visible = this.params.slidesPerView;
        if (total <= visible) {
          container.querySelector('.swiper-controls').classList.add('hide');
        } else {
          container.querySelector('.swiper-controls').classList.remove('hide');
        }
      },
      resize() {
        const total = this.slides.length;
        const visible = this.params.slidesPerView;
        if (total <= visible) {
          container.querySelector('.swiper-controls').classList.add('hide');
        } else {
          container.querySelector('.swiper-controls').classList.remove('hide');
        }
      }
    }
  });
});


 

  /** Custom Arrow Icons **/
  const leftArrowSVG = `
  <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
    <g clip-path="url(#clip0_60_3536)">
      <path d="M0.380758 5.52708L4.84505 1.06278C5.05505 0.852782 5.39623 0.852415 5.60578 1.06197C5.81534 1.27152 5.81497 1.6127 5.60497 1.8227L2.06145 5.36621L11.0415 5.35771C11.3389 5.35739 11.5796 5.59803 11.5792 5.89541C11.5789 6.19278 11.3378 6.43394 11.0404 6.43426L2.0603 6.44276L5.5962 9.97866C5.80575 10.1882 5.80538 10.5294 5.59538 10.7394C5.38538 10.9494 5.0442 10.9498 4.83465 10.7402L0.381094 6.28666C0.170389 6.07826 0.170755 5.73708 0.380758 5.52708Z" fill="black"/>
    </g>
    <defs>
      <clipPath id="clip0_60_3536">
        <rect width="8.35486" height="8.33691" fill="white" transform="matrix(-0.707107 0.707107 0.707107 0.707107 5.90771 0)"/>
      </clipPath>
    </defs>
  </svg>`;

  const rightArrowSVG = `
  <svg width="12" height="11" viewBox="0 0 12 11" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M11.422 5.52708L6.95768 1.06278C6.74768 0.852782 6.4065 0.852415 6.19695 1.06197C5.9874 1.27152 5.98777 1.6127 6.19777 1.8227L9.74128 5.36621L0.761193 5.35771C0.463816 5.35739 0.223177 5.59803 0.223497 5.89541C0.223816 6.19278 0.464973 6.43394 0.76235 6.43426L9.74244 6.44276L6.20654 9.97866C5.99698 10.1882 5.99735 10.5294 6.20735 10.7394C6.41736 10.9494 6.75853 10.9498 6.96809 10.7402L11.4216 6.28666C11.6323 6.07826 11.632 5.73708 11.422 5.52708Z" fill="black"/>
  </svg>`;

  document.querySelectorAll('.swiper_prev').forEach(btn => btn.innerHTML = leftArrowSVG);
  document.querySelectorAll('.swiper_next').forEach(btn => btn.innerHTML = rightArrowSVG);

  /** Hover Effects **/
  document.querySelectorAll('.swiper-slide.card').forEach(card => {
    card.addEventListener('mouseenter', () => card.classList.add('active'));
    card.addEventListener('mouseleave', () => card.classList.remove('active'));
  });



  /** Vertical Scrolling Swiper **/
document.querySelectorAll('.mySwiper').forEach((swiperEl) => {
  new Swiper(swiperEl, {
    direction: 'vertical',
    loop: true,
    freeMode: true,
    slidesPerView: 'auto',
    speed: 3000,
    autoplay: {
      delay: 0,
      disableOnInteraction: false,
    },
    freeModeMomentum: false,
    grabCursor: true,
    mousewheel: true,
  });
});





        // On click, add class to target div
     $(document).on("click", "a[href='#popuptrigger']", function(e) {
        e.preventDefault(); 
            $(".pop_sec").addClass("popup-open");
            $('body').addClass("stop_scroll");
        });

     $(".pop_sec .cross_icon").on("click", function() {
            $(".pop_sec").removeClass("popup-open");
            $('body').removeClass("stop_scroll");

        });








// AOS Init
AOS.init({ duration: 800 });

});


// Hover for .service_sec .card
document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.service_sec:not(.contact) .card .bottom_text ').forEach(card => {
    card.addEventListener('mouseenter', () => card.classList.add('active'));
    card.addEventListener('mouseleave', () => card.classList.remove('active'));
  });
});

// Agent Image Slider
document.addEventListener('DOMContentLoaded', () => {
  const swiperSlides = document.querySelectorAll('.agent_slider .swiper-slide');
  if (swiperSlides.length > 1) {
    new Swiper('.agent_slider .swiper', {
      loop: true,
      pagination: {
        el: '.swiper-pagination',
        clickable: true
      }
    });
  }
});

// Image Comparer (before-after)
(function () {
  const comparers = document.querySelectorAll('.comparer');
  comparers.forEach((comparer) => {
    const topImg = comparer.querySelector('.img-top');
    const divider = comparer.querySelector('.divider');
    const handleCircle = comparer.querySelector('.handle-circle');

    let isDragging = false;

    function updateSlider(clientX) {
      const rect = comparer.getBoundingClientRect();
      let x = clientX - rect.left;
      x = Math.max(0, Math.min(x, rect.width));
      topImg.style.width = x + 'px';
      divider.style.left = x + 'px';
      handleCircle.style.left = x + 'px';
    }

    function startDrag(e) {
      e.preventDefault();
      isDragging = true;
      e.target.setPointerCapture?.(e.pointerId);
    }

    function duringDrag(e) {
      if (!isDragging) return;
      updateSlider(e.clientX);
    }

    function stopDrag(e) {
      isDragging = false;
      e.target.releasePointerCapture?.(e.pointerId);
    }

    handleCircle.addEventListener('pointerdown', startDrag);
    handleCircle.addEventListener('pointermove', duringDrag);
    handleCircle.addEventListener('pointerup', stopDrag);
    handleCircle.addEventListener('pointercancel', stopDrag);

    divider.addEventListener('pointerdown', startDrag);
    divider.addEventListener('pointermove', duringDrag);
    divider.addEventListener('pointerup', stopDrag);
    divider.addEventListener('pointercancel', stopDrag);

    comparer.addEventListener('click', e => updateSlider(e.clientX));

    window.addEventListener('load', () => {
      const rect = comparer.getBoundingClientRect();
      updateSlider(rect.left + rect.width / 2);
    });

    window.addEventListener('resize', () => {
      const rect = comparer.getBoundingClientRect();
      updateSlider(rect.left + rect.width / 2);
    });
  });
})();
