(function () {
	'use strict';

	// Set current year in footer
	var yearEl = document.getElementById('year');
	if (yearEl) {
		yearEl.textContent = String(new Date().getFullYear());
	}

	// Smooth scroll for internal nav links
	document.addEventListener('click', function (e) {
		var target = e.target;
		if (!(target instanceof Element)) return;
		if (target.matches('a[href^="#"]')) {
			e.preventDefault();
			var id = target.getAttribute('href');
			if (!id) return;
			var el = document.querySelector(id);
			if (el) {
				el.scrollIntoView({ behavior: 'smooth', block: 'start' });
			}
		}
	}, false);

	// Reveal on scroll
	var revealEls = Array.prototype.slice.call(document.querySelectorAll('.reveal'));
	if (revealEls.length) {
		var io = new IntersectionObserver(function (entries) {
			entries.forEach(function (entry) {
				if (entry.isIntersecting) {
					entry.target.classList.add('reveal--visible');
					io.unobserve(entry.target);
				}
			});
		}, { threshold: 0.15 });
		revealEls.forEach(function (el) { io.observe(el); });
	}

	// Project filter
	var filterBar = document.querySelector('.filter-bar');
	var cards = Array.prototype.slice.call(document.querySelectorAll('.project-card'));
	if (filterBar && cards.length) {
		filterBar.addEventListener('click', function (e) {
			var btn = e.target;
			if (!(btn instanceof Element)) return;
			if (!btn.classList.contains('filter-btn')) return;
			var filter = btn.getAttribute('data-filter') || 'all';
			Array.prototype.slice.call(filterBar.children).forEach(function (b) {
				if (b instanceof HTMLElement) {
					b.classList.toggle('is-active', b === btn);
					b.setAttribute('aria-selected', String(b === btn));
				}
			});
			cards.forEach(function (card) {
				var tags = (card.getAttribute('data-tags') || '').toLowerCase();
				var show = filter === 'all' || tags.indexOf(filter) !== -1;
				card.classList.toggle('is-hidden', !show);
			});
		});
	}

	// 3D tilt effect with glare
	var prefersReduced = false;
	try { prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (err) {}
	if (!prefersReduced && cards.length) {
		cards.forEach(function (card) {
			card.addEventListener('mousemove', function (e) {
				var rect = card.getBoundingClientRect();
				var px = (e.clientX - rect.left) / rect.width;
				var py = (e.clientY - rect.top) / rect.height;
				var rotateY = (px - 0.5) * 14; // deg
				var rotateX = -(py - 0.5) * 14; // deg
				card.style.transform = 'rotateX(' + rotateX.toFixed(2) + 'deg) rotateY(' + rotateY.toFixed(2) + 'deg)';
				card.style.setProperty('--gx', (px * 100).toFixed(2) + '%');
				card.style.setProperty('--gy', (py * 100).toFixed(2) + '%');
			});
			card.addEventListener('mouseleave', function () {
				card.style.transform = 'rotateX(0deg) rotateY(0deg)';
			});
		});
	}

	// Scroll to top button
	var scrollBtn = document.getElementById('scrolltop');
	if (scrollBtn) {
		var toggleBtn = function () {
			var show = (window.pageYOffset || document.documentElement.scrollTop) > 420;
			scrollBtn.classList.toggle('is-visible', show);
		};
		window.addEventListener('scroll', toggleBtn, { passive: true });
		toggleBtn();
		scrollBtn.addEventListener('click', function () { window.scrollTo({ top: 0, behavior: 'smooth' }); });
	}
})();


