/* ================================================================
   页面交互逻辑
   ================================================================ */

/* ── 1. 导航栏：滚过首屏后自动出现 ─────────────────────────── */
var navbar = document.getElementById('navbar');

window.addEventListener('scroll', function () {
    if (window.scrollY > window.innerHeight * 0.8) {
        navbar.classList.add('visible');
    } else {
        navbar.classList.remove('visible');
    }
});

/* ── 2. 向下滚动箭头：点击跳到"关于我" ─────────────────────── */
var scrollHint = document.getElementById('scroll-hint');
if (scrollHint) {
    scrollHint.addEventListener('click', function () {
        document.getElementById('about').scrollIntoView({ behavior: 'smooth' });
    });
}

/* ── 3. 滚动淡入动画 ────────────────────────────────────────── */
/*
 * 工作原理：
 * 1. 选出页面里需要动画的元素
 * 2. 给它们加 .fade-item 类（CSS 里已定义：初始 opacity:0 + 轻微下移）
 * 3. 给网格/列表中的兄弟元素依次叠加一点延迟，让它们"错开"出现
 * 4. IntersectionObserver 监视这些元素，进入视口后加 .visible 触发淡入
 * 5. 动画结束后清除延迟，避免后续 hover 等交互出现卡顿感
 */

/* 需要做淡入的元素（Hero 里的标题已有 CSS 动画，不在此列） */
var fadeTargets = document.querySelectorAll(
    '.section-title, ' +
    '.about-content p, ' +
    '.work-card, ' +
    '.hobby-card, ' +
    '.journey-card, ' +
    '.ai-box, ' +
    '.contact-lead, ' +
    '.contact-item'
);

/* 标记这些元素需要动画 */
fadeTargets.forEach(function (el) {
    el.classList.add('fade-item');
});

/* 给容器内多个同级子元素加"交错延迟"
   效果：第1个卡片先出现，第2个晚0.1s，第3个再晚0.1s... */
var staggerParents = document.querySelectorAll(
    '.works-grid, .hobbies-grid, .journey-list, .contact-items, .about-content'
);
staggerParents.forEach(function (parent) {
    /* 只处理已被标记为 fade-item 的直接子元素 */
    var kids = Array.from(parent.children).filter(function (c) {
        return c.classList.contains('fade-item');
    });
    kids.forEach(function (child, i) {
        /* 最多错开 0.3s，超过这个时间会显得太慢 */
        child.style.transitionDelay = Math.min(i * 0.1, 0.3) + 's';
    });
});

/* 创建 IntersectionObserver，元素进入视口时触发 */
var fadeObserver = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
        if (entry.isIntersecting) {
            var el = entry.target;
            el.classList.add('visible');
            fadeObserver.unobserve(el); /* 触发一次就够了 */

            /* 动画播完后清除延迟，保证 hover 效果即时响应 */
            setTimeout(function () {
                el.style.transitionDelay = '';
            }, 900);
        }
    });
}, {
    threshold: 0.1,
    /* rootMargin 负值：让元素再往上滚一点才触发，感觉更自然 */
    rootMargin: '0px 0px -40px 0px'
});

fadeTargets.forEach(function (el) { fadeObserver.observe(el); });


/* ── 4. 经历卡片展开/收起 ───────────────────────────────────── */
/* 此函数在 HTML 的 onclick 属性里直接调用，必须在全局作用域 */
function toggleJourney(header) {
    var card = header.closest('.journey-card');
    card.classList.toggle('open');
}
