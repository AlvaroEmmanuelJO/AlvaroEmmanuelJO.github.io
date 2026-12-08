"use strict";

(function ($) {
    var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // Full-screen menu
    function initMenu() {
        var body = document.body,
            openBtn = document.getElementById('open-button'),
            closeBtn = document.getElementById('close-button'),
            menu = document.getElementById('site-menu');
        if (!openBtn || !menu) { return; }

        function setOpen(open) {
            if (open) { classie.add(body, 'show-menu'); } else { classie.remove(body, 'show-menu'); }
            openBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
            if (open) {
                var first = menu.querySelector('.menu-list a');
                setTimeout(function () { (closeBtn || first).focus(); }, 50);
            } else {
                openBtn.focus();
            }
        }
        function isOpen() { return classie.has(body, 'show-menu'); }

        openBtn.addEventListener('click', function () { setOpen(!isOpen()); });
        if (closeBtn) { closeBtn.addEventListener('click', function () { setOpen(false); }); }
        document.addEventListener('keydown', function (e) {
            if (e.key === 'Escape' && isOpen()) { setOpen(false); }
        });
    }

    // Back-to-top button
    function initScrollTop() {
        var btn = document.getElementById('scroll-top');
        if (!btn) { return; }
        function update() { btn.classList.toggle('is-visible', window.scrollY > 400); }
        window.addEventListener('scroll', update, { passive: true });
        update();
        btn.addEventListener('click', function (e) {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
            document.getElementById('main').focus({ preventScroll: true });
        });
    }

    // Project page image slider (Owl Carousel 1.x)
    function initProjectSlider() {
        var slider = $('.single-slider');
        if (!slider.length || !$.fn.owlCarousel) { return; }
        slider.owlCarousel({
            singleItem: true,
            pagination: false,
            autoPlay: reduceMotion ? false : 5000,
            stopOnHover: true,
            slideSpeed: 300
        });
        $('.prev-slide').on('click', function (e) { e.preventDefault(); slider.trigger('owl.prev'); });
        $('.next-slide').on('click', function (e) { e.preventDefault(); slider.trigger('owl.next'); });
    }

    // Portfolio grid filter (Isotope)
    function initPortfolio() {
        var grid = $('#work-grid');
        if (!grid.length || !$.fn.isotope) { return; }
        grid.imagesLoaded(function () {
            grid.isotope({
                itemSelector: '.mix',
                layoutMode: 'fitRows',
                transitionDuration: reduceMotion ? 0 : '0.6s'
            });
        });
        $('.works-filter button').on('click', function () {
            var f = $(this).data('filter');
            grid.isotope({ filter: f === 'all' ? '*' : '.' + f });
            $('.works-filter button').attr('aria-pressed', 'false');
            $(this).attr('aria-pressed', 'true');
        });
    }

    // Recommendations carousel dots (mobile)
    function initRecDots() {
        var track = document.getElementById('recs');
        var dots = document.querySelectorAll('.rec-dots span');
        if (!track || !dots.length) { return; }
        track.addEventListener('scroll', function () {
            var items = track.querySelectorAll('.rec'), mid = track.scrollLeft + track.clientWidth / 2, best = 0, bestD = 1e9;
            items.forEach(function (it, i) {
                var d = Math.abs(it.offsetLeft + it.offsetWidth / 2 - mid);
                if (d < bestD) { bestD = d; best = i; }
            });
            dots.forEach(function (d, i) { d.classList.toggle('is-active', i === best); });
        }, { passive: true });
    }

    // Preloader cover
    function hideCover() {
        var cover = $('.cover');
        if (cover.is(':visible')) {
            cover.addClass('animated fadeOutRight');
            setTimeout(function () { cover.hide(); }, 900);
        }
    }

    $(function () {
        initMenu();
        initScrollTop();
        initProjectSlider();
        initPortfolio();
        initRecDots();
        if (!reduceMotion && typeof WOW !== 'undefined') { new WOW().init(); }
    });
    $(window).on('load', hideCover);
    setTimeout(hideCover, 2500);
})(jQuery);
