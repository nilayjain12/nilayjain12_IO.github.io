;(function () {
	
	'use strict';

	const isMobile = {
		Android: function() {
			return navigator.userAgent.match(/Android/i);
		},
		BlackBerry: function() {
			return navigator.userAgent.match(/BlackBerry/i);
		},
		iOS: function() {
			return navigator.userAgent.match(/iPhone|iPad|iPod/i);
		},
		Opera: function() {
			return navigator.userAgent.match(/Opera Mini/i);
		},
		Windows: function() {
			return navigator.userAgent.match(/IEMobile/i);
		},
		any: function() {
			return (isMobile.Android() || isMobile.BlackBerry() || isMobile.iOS() || isMobile.Opera() || isMobile.Windows());
		}
	};

	const fullHeight = function() {
		if (!isMobile.any()) {
			const setHeight = () => {
				$('.js-fullheight').css('min-height', $(window).height());
			};
			setHeight();
			// Debounce resize
			$(window).resize(debounce(setHeight, 200));
		}
	};

	// Debounce function
	const debounce = (func, delay) => {
		let inDebounce;
		return function() {
			const context = this, args = arguments;
			clearTimeout(inDebounce);
			inDebounce = setTimeout(() => func.apply(context, args), delay);
		};
	};

	// Parallax
	const parallax = function() {
		if ($.stellar) {
			$(window).stellar();
		} else {
			console.warn("Stellar plugin is missing.");
		}
	};

	const contentWayPoint = function() {
		$('.animate-box').waypoint(function(direction) {
			if (direction === 'down' && !$(this.element).hasClass('animated-fast')) {
				$(this.element).addClass('item-animate');
				setTimeout(function() {
					$('body .animate-box.item-animate').each(function(k) {
						const el = $(this);
						setTimeout(function() {
							const effect = el.data('animate-effect');
							if (effect === 'fadeIn') {
								el.addClass('fadeIn animated-fast');
							} else if (effect === 'fadeInLeft') {
								el.addClass('fadeInLeft animated-fast');
							} else if (effect === 'fadeInRight') {
								el.addClass('fadeInRight animated-fast');
							} else {
								el.addClass('fadeInUp animated-fast');
							}
							el.removeClass('item-animate');
						}, k * 80, 'easeInOutExpo');
					});
				}, 50);
			}
		}, { offset: '95%' });
	};

	const goToTop = function() {
		$('.js-gotop').on('click', function(event) {
			event.preventDefault();
			$('html, body').animate({
				scrollTop: 0
			}, 500, 'easeInOutExpo');
		});

		$(window).scroll(function() {
			const $win = $(window);
			if ($win.scrollTop() > 200) {
				$('.js-top').addClass('active');
			} else {
				$('.js-top').removeClass('active');
			}
		});
	};

	document.addEventListener('DOMContentLoaded', function () {
		const navLinks = document.querySelectorAll('.nav-link');
		const navbarCollapse = document.getElementById('navbar');

		navLinks.forEach(link => {
			link.addEventListener('click', () => {
				if (navbarCollapse && navbarCollapse.classList.contains('in')) {
					navbarCollapse.classList.remove('in');
					navbarCollapse.classList.add('collapse');
				}
			});
		});
	});

	// Reveal animate-box elements already in or above viewport on load/scroll
	const revealVisibleBoxes = function() {
		const threshold = window.innerHeight * 0.95;
		document.querySelectorAll('.animate-box:not(.animated-fast)').forEach(el => {
			const rect = el.getBoundingClientRect();
			if (rect.top <= threshold) {
				el.classList.add('fadeInUp', 'animated-fast');
			}
		});
	};

	// Loading page
	const loaderPage = function() {
		$(".fh5co-loader").fadeOut("slow");
	};

	$(function() {
		contentWayPoint();
		goToTop();
		loaderPage();
		fullHeight();
		parallax();
		revealVisibleBoxes();
		$(window).on('load scroll resize', debounce(function() {
			revealVisibleBoxes();
			if (window.Waypoint) {
				Waypoint.refreshAll();
			}
		}, 120));
	});

}());
