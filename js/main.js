const menuBtn = document.querySelector('.menu-btn');
const menu = document.querySelector('.menu__list');

menuBtn.addEventListener('click', e => {
	menu.classList.toggle('active');
});

const swiper = new Swiper('.projects-slider', {
	slidesPerView: 1,
	spaceBetween: 20,
	loop: true,

	breakpoints: {
		540: {
			slidesPerView: 1,
			spaceBetween: 0,
		},
		640: {
			slidesPerView: 2,
			spaceBetween: 20,
		},
		1024: {
			slidesPerView: 3,
		},
	},

	// Navigation arrows
	navigation: {
		nextEl: '.projects-arrow__next',
		prevEl: '.projects-arrow__prev',
	},
});
