$(document).ready(function () {
    $(window).scroll(function () {
        if (this.scrollY > 20) { $('.navbar').addClass("sticky"); }
        else { $('.navbar').removeClass("sticky"); }
    });

    $('.navbar .menu li a').click(function () {
        $('html').css("scrollBehavior", "smooth");
        $('.navbar .menu').removeClass("active");
        $('.menu-btn i').removeClass("active");
    });

    $('.menu-btn').click(function () {
        $('.navbar .menu').toggleClass("active");
        $('.menu-btn i').toggleClass("active");
    });

    $('#contact-form').on('submit', function (e) {
        e.preventDefault();
        var name = $('#cf-name').val(), email = $('#cf-email').val(),
            subject = $('#cf-subject').val(), msg = $('#cf-message').val();
        var body = msg + "\n\nFrom: " + name + " (" + email + ")";
        window.location.href = "mailto:yuvaraaj.086@gmail.com?subject=" +
            encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
    });

    var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    var $items = $('.title, .about-content, .qualifications .card, .time-line .block, .contact .column, .contact .row, .stat, .social-icons a')
        .addClass('reveal');
    $('.time-line .block').each(function (i) {
        $(this).addClass(i % 2 === 0 ? 'from-left' : 'from-right');
    });
    if ('IntersectionObserver' in window && !reduce) {
        var io = new IntersectionObserver(function (entries) {
            var n = 0;
            entries.forEach(function (en) {
                if (!en.isIntersecting) return;
                en.target.style.setProperty('--d', (n++ * 0.1) + 's');
                en.target.classList.add('in');
                io.unobserve(en.target);
            });
        }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });
        $items.each(function () { io.observe(this); });
    } else {
        $items.addClass('in');
    }

    var $links = $('.navbar .menu li a[href^="#"]');
    function setActive() {
        var pos = window.scrollY + window.innerHeight / 3, cur = null;
        $links.each(function () {
            var t = document.querySelector($(this).attr('href'));
            if (t && t.offsetTop <= pos) cur = this;
        });
        if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2) {
            cur = $links.last()[0];
        }
        $links.removeClass('current');
        if (cur) $(cur).addClass('current');
    }
    $(window).on('scroll resize', setActive);
    setActive();

    var $tag = $('.home .tagline');
    if ($tag.length && !reduce) {
        var full = $tag.text();
        var words = ['Manual & API Testing', 'Manual Testing', 'API Testing (Postman)', 'Web Application Testing'];
        $tag.empty()
            .append($('<span class="sr-only"></span>').text(full))
            .append($('<span aria-hidden="true"></span>').text('Quality Analyst | '))
            .append('<span class="typed" aria-hidden="true"></span><span class="caret" aria-hidden="true"></span>');
        $tag.addClass('typing'); var $typed = $tag.find('.typed'), w = 0, c = words[0].length, del = false;
        $typed.text(words[0]);
        (function tick() {
            var word = words[w], wait = del ? 40 : 80;
            if (!del && c === word.length) { del = true; wait = 1800; }
            else if (del && c === 0) { del = false; w = (w + 1) % words.length; wait = 400; }
            else { c += del ? -1 : 1; $typed.text(word.slice(0, c)); }
            setTimeout(tick, wait);
        })();
    }

    var home = document.querySelector('.home');
    if (home && !reduce) {
        var cv = document.createElement('canvas');
        cv.className = 'home-particles';
        cv.setAttribute('aria-hidden', 'true');
        home.insertBefore(cv, home.firstChild);
        var ctx = cv.getContext('2d'), dots = [], W = 0, H = 0, running = false, raf, mouse = { x: -9999, y: -9999 };

        function size() {
            var r = window.devicePixelRatio || 1;
            W = home.clientWidth; H = home.clientHeight;
            cv.width = W * r; cv.height = H * r;
            ctx.setTransform(r, 0, 0, r, 0, 0);
            var count = W < 700 ? 70 : 140;
            dots = [];
            for (var i = 0; i < count; i++) {
                dots.push({
                    x: Math.random() * W, y: Math.random() * H,
                    vx: (Math.random() - 0.5) * 0.45, vy: (Math.random() - 0.5) * 0.45,
                    r: Math.random() * 1.5 + 1
                });
            }
        }

        function draw() {
            ctx.clearRect(0, 0, W, H);
            var link = W < 700 ? 110 : 155;
            for (var i = 0; i < dots.length; i++) {
                var a = dots[i];
                a.x += a.vx; a.y += a.vy;
                if (a.x < 0 || a.x > W) a.vx *= -1;
                if (a.y < 0 || a.y > H) a.vy *= -1;
                var mx = a.x - mouse.x, my = a.y - mouse.y, md = Math.sqrt(mx * mx + my * my);
                if (md < 140) {
                    var push = (140 - md) / 140 * 1.2;
                    a.x += mx / md * push;
                    a.y += my / md * push;
                    ctx.beginPath();
                    ctx.moveTo(a.x, a.y);
                    ctx.lineTo(mouse.x, mouse.y);
                    ctx.strokeStyle = 'rgba(3, 218, 198, ' + (0.5 * (1 - md / 140)) + ')';
                    ctx.lineWidth = 1;
                    ctx.stroke();
                }
                ctx.beginPath();
                ctx.arc(a.x, a.y, a.r, 0, Math.PI * 2);
                ctx.fillStyle = 'rgba(3, 218, 198, 0.7)';
                ctx.fill();
                for (var j = i + 1; j < dots.length; j++) {
                    var b = dots[j], dx = a.x - b.x, dy = a.y - b.y, d = Math.sqrt(dx * dx + dy * dy);
                    if (d < link) {
                        ctx.beginPath();
                        ctx.moveTo(a.x, a.y);
                        ctx.lineTo(b.x, b.y);
                        ctx.strokeStyle = 'rgba(255, 255, 255, ' + (0.15 * (1 - d / link)) + ')';
                        ctx.lineWidth = 1;
                        ctx.stroke();
                    }
                }
            }
            raf = requestAnimationFrame(draw);
        }

        size();
        $(window).on('resize', size);
        $(home).on('mousemove', function (e) {
            var box = home.getBoundingClientRect();
            mouse.x = e.clientX - box.left;
            mouse.y = e.clientY - box.top;
        }).on('mouseleave', function () {
            mouse.x = mouse.y = -9999;
        });
        new IntersectionObserver(function (entries) {
            if (entries[0].isIntersecting && !running) { running = true; draw(); }
            else if (!entries[0].isIntersecting && running) { running = false; cancelAnimationFrame(raf); }
        }).observe(home);
    }

    var photo = document.querySelector('.photo');
    if (photo && !reduce && window.matchMedia('(hover: hover)').matches) {
        var img = photo.querySelector('img');
        photo.addEventListener('mousemove', function (e) {
            var box = photo.getBoundingClientRect();
            var x = (e.clientX - box.left) / box.width - 0.5;
            var y = (e.clientY - box.top) / box.height - 0.5;
            img.style.transform = 'perspective(700px) rotateY(' + (x * 14) + 'deg) rotateX(' + (-y * 14) + 'deg) scale(1.03)';
        });
        photo.addEventListener('mouseleave', function () {
            img.style.transform = '';
        });
    }

    var bar = document.querySelector('.progress'), top = document.querySelector('.to-top');
    function onScroll() {
        var max = document.documentElement.scrollHeight - window.innerHeight;
        bar.style.transform = 'scaleX(' + (max > 0 ? window.scrollY / max : 0) + ')';
        top.classList.toggle('show', window.scrollY > 400);
    }
    $(window).on('scroll resize', onScroll);
    onScroll();

    var $nums = $('.stat .num');
    if ('IntersectionObserver' in window && !reduce) {
        $nums.each(function () { $(this).text('0' + ($(this).data('suffix') || '')); });
        var co = new IntersectionObserver(function (entries) {
            entries.forEach(function (en) {
                if (!en.isIntersecting) return;
                var $n = $(en.target), to = +$n.data('to'), suffix = $n.data('suffix') || '', t0 = null;
                co.unobserve(en.target);
                requestAnimationFrame(function step(t) {
                    if (!t0) t0 = t;
                    var p = Math.min((t - t0) / 1400, 1);
                    $n.text(Math.round(to * (1 - Math.pow(1 - p, 3))) + suffix);
                    if (p < 1) requestAnimationFrame(step);
                });
            });
        }, { threshold: 0.6 });
        $nums.each(function () { co.observe(this); });
    }
});
