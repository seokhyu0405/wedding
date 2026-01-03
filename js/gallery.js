// 갤러리 이미지 설정
// 이미지 파일을 img/gallery/ 폴더에 001.webp, 002.webp ... 형식으로 넣어주세요
const totalImages = 9; // 이미지 총 개수 (필요에 따라 수정)

// 모달용 이미지
const imagePaths = [];
for (let i = 1; i <= totalImages; i++) {
  const num = i.toString().padStart(3, "0");
  imagePaths.push(`img/gallery/${num}.webp`);
}

// 슬라이더용 이미지 (썸네일)
const imagePaths2 = [];
for (let i = 1; i <= totalImages; i++) {
  const num = i.toString().padStart(3, "0");
  imagePaths2.push(`img/gallery/${num}.webp`);
}

const pageSize = 9;
const wrapper = document.getElementById("swiperWrapper");
const modalWrapper = document.getElementById("modalSwiperWrapper");

// 메인 슬라이더 이미지 페이지 생성
for (let i = 0; i < imagePaths2.length; i += pageSize) {
  const slide = document.createElement("div");
  slide.className = "swiper-slide main-swiper-slide";

  imagePaths2.slice(i, i + pageSize).forEach((src, index) => {
    const img = document.createElement("img");
    const realIndex = i + index;
    img.src = src;
    img.alt = `Image ${realIndex + 1}`;
    img.addEventListener("click", () => openModal(realIndex));
    slide.appendChild(img);
  });

  wrapper.appendChild(slide);
}

// 모달 내부 이미지 슬라이드 생성
imagePaths.forEach((src, i) => {
  const slide = document.createElement("div");
  slide.className = "swiper-slide";
  const img = document.createElement("img");
  img.src = src;
  img.alt = `Image ${i + 1}`;
  img.loading = "lazy"
  img.className = "modal-image swiper-lazy";
  slide.appendChild(img);

  modalWrapper.appendChild(slide);
});

// 메인 슬라이더 초기화
const swiper = new Swiper('.main-swiper', {
  loop: false,
  grabCursor: true,
  direction: 'horizontal',
  pagination: {
    el: '.swiper-pagination',
    clickable: true,
  },
});

let modalSwiper;

// 모바일 뷰포트 높이 계산
function setModalHeight() {
  const modal = document.getElementById("imageModal");
  if (!modal) return;
  const vh = window.innerHeight * 0.01;
  modal.style.setProperty('--vh', `${vh}px`);
}

let scrollTop = 0;

function openModal(index) {
  document.documentElement.classList.add('modal-open');
  
  const modal = document.getElementById("imageModal");
  modal.style.display = "block";
  
  setModalHeight();
  
  window.removeEventListener('resize', setModalHeight);
  window.addEventListener('resize', setModalHeight);

  if (!modalSwiper) {
    modalSwiper = new Swiper('.modal-swiper', {
      loop: true,
      effect: 'slide',
      speed: 300,
      slidesPerView: 1,
      spaceBetween: 8,

      preloadImages: false,
      lazy: { 
        loadOnTransitionStart: true, 
        loadPrevNext: true, 
        loadPrevNextAmount: 1
      },
      watchSlidesProgress: true,

      initialSlide: index,

      updateOnWindowResize: false,

      navigation: {
        nextEl: '.swiper-button-next',
        prevEl: '.swiper-button-prev',
      },

      resistanceRatio: 0.85,
      autoHeight: false,
      
      centeredSlides: true
    });
  } else {
    modalSwiper.update();
  }

  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      if (modalSwiper && !modalSwiper.destroyed) {
        modalSwiper.update();
      }
    });
  });

  swiper.allowTouchMove = false;
}

function closeModal() {
  document.documentElement.classList.remove('modal-open');
  
  window.removeEventListener('resize', setModalHeight);
  
  const modal = document.getElementById("imageModal");
  modal.style.display = "none";

  if (modalSwiper) {
    modalSwiper.destroy(true, true);
    modalSwiper = null;
  }
  
  swiper.allowTouchMove = true;
}

document.getElementById("imageModal").addEventListener("click", function(event) {
  if (
    event.target.classList.contains('modal-image') ||
    event.target.classList.contains('modal-close') ||
    event.target.classList.contains('swiper-button-prev') ||
    event.target.classList.contains('swiper-button-next')
  ) {
    return;
  }
  closeModal();
});
