/* ================================================================
   粒子网络背景动画
   效果：深色背景上漂浮的发光粒子，近距离粒子之间会连线
   ================================================================ */
(function () {

    const canvas = document.getElementById('hero-canvas');
    const ctx    = canvas.getContext('2d');

    /* 配置参数（改这里可以调整效果） */
    const CFG = {
        count:    85,              /* 粒子数量 */
        maxDist:  140,             /* 粒子连线的最大距离（像素） */
        speed:    0.28,            /* 粒子移动速度 */
        color:    '0, 212, 255',   /* 粒子颜色 RGB（对应 --accent） */
    };

    let particles = [];

    /* ── 调整画布尺寸，始终铺满 Hero 区域 ── */
    function resize() {
        canvas.width  = canvas.offsetWidth;
        canvas.height = canvas.offsetHeight;
    }

    /* ── 单个粒子 ── */
    class Particle {
        constructor() { this.init(); }

        init() {
            this.x  = Math.random() * canvas.width;
            this.y  = Math.random() * canvas.height;
            /* 随机方向和速度 */
            this.vx = (Math.random() - 0.5) * CFG.speed * 2;
            this.vy = (Math.random() - 0.5) * CFG.speed * 2;
            /* 随机大小（小星点） */
            this.r  = Math.random() * 1.4 + 0.4;
            /* 随机亮度 */
            this.alpha = Math.random() * 0.5 + 0.3;
        }

        update() {
            this.x += this.vx;
            this.y += this.vy;
            /* 碰到边界就反弹 */
            if (this.x < 0 || this.x > canvas.width)  this.vx *= -1;
            if (this.y < 0 || this.y > canvas.height)  this.vy *= -1;
        }

        draw() {
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(${CFG.color}, ${this.alpha})`;
            ctx.fill();
        }
    }

    /* ── 初始化所有粒子 ── */
    function init() {
        particles = [];
        for (let i = 0; i < CFG.count; i++) {
            particles.push(new Particle());
        }
    }

    /* ── 绘制粒子之间的连线 ── */
    function drawLines() {
        for (let i = 0; i < particles.length; i++) {
            for (let j = i + 1; j < particles.length; j++) {
                const dx   = particles[i].x - particles[j].x;
                const dy   = particles[i].y - particles[j].y;
                const dist = Math.sqrt(dx * dx + dy * dy);

                if (dist < CFG.maxDist) {
                    /* 距离越近，线越亮 */
                    const alpha = (1 - dist / CFG.maxDist) * 0.25;
                    ctx.beginPath();
                    ctx.moveTo(particles[i].x, particles[i].y);
                    ctx.lineTo(particles[j].x, particles[j].y);
                    ctx.strokeStyle = `rgba(${CFG.color}, ${alpha})`;
                    ctx.lineWidth   = 0.6;
                    ctx.stroke();
                }
            }
        }
    }

    /* ── 动画主循环 ── */
    function animate() {
        /* 清空画布（canvas 本身背景透明，CSS 网格会透过来） */
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        particles.forEach(p => { p.update(); p.draw(); });
        drawLines();
        requestAnimationFrame(animate);
    }

    /* ── 启动 ── */
    resize();
    init();
    animate();

    /* 窗口大小变化时重新适配 */
    window.addEventListener('resize', () => {
        resize();
        init(); /* 重新初始化粒子，避免超出新尺寸 */
    });

})();
