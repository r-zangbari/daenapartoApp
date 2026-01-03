const canvas = document.getElementById('canvas');
        const ctx = canvas.getContext('2d');
        let width, height;
        function resize() { width = canvas.width = innerWidth; height = canvas.height = innerHeight; }
        resize(); addEventListener('resize', resize);

        class Particle {
            constructor() {
                this.reset();
            }
            reset() {
                this.x = Math.random() * width;
                this.y = Math.random() * height;
                this.vx = (Math.random() - 0.5) * 1;
                this.vy = (Math.random() - 0.5) * 1;
                this.size = Math.random() * 3 + 1;
                this.color = `hsl(${Math.random() * 60 + 180}, 100%, 60%)`;
                this.trail = [];
                this.trailLength = 8; // کوتاه‌تر برای عملکرد بهتر
            }
            update(mouseX, mouseY) {
                this.trail.push({x: this.x, y: this.y});
                if (this.trail.length > this.trailLength) this.trail.shift();

                this.x += this.vx; this.y += this.vy;
                if (this.x < 0 || this.x > width) this.vx *= -1;
                if (this.y < 0 || this.y > height) this.vy *= -1;
                this.vx *= 0.99; this.vy *= 0.99;

                // جذب خیلی آرام به ماوس
                if (mouseX && mouseY) {
                    const dx = mouseX - this.x;
                    const dy = mouseY - this.y;
                    const dist = Math.hypot(dx, dy);
                    if (dist > 50 && dist < 400) {
                        this.vx += dx / dist * 0.02;
                        this.vy += dy / dist * 0.02;
                    }
                }
            }
            draw() {
                // trail سبک
                this.trail.forEach((pos, i) => {
                    const alpha = i / this.trail.length * 0.5;
                    ctx.globalAlpha = alpha;
                    ctx.fillStyle = this.color;
                    ctx.beginPath();
                    ctx.arc(pos.x, pos.y, this.size * 0.8, 0, Math.PI * 2);
                    ctx.fill();
                });

                // ذره اصلی با glow کم
                ctx.globalAlpha = 1;
                ctx.shadowBlur = 10; // خیلی کمتر از قبل
                ctx.shadowColor = this.color;
                ctx.fillStyle = this.color;
                ctx.beginPath();
                ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
                ctx.fill();
            }
        }

        const particles = [];
        const num = 80; // کمتر برای سرعت
        for (let i = 0; i < num; i++) particles.push(new Particle());

        let mouseX, mouseY;
        addEventListener('mousemove', e => { mouseX = e.clientX; mouseY = e.clientY; });

        function animate() {
            ctx.fillStyle = 'rgba(0,0,0,0.08)'; // trail نرم‌تر و سبک‌تر
            ctx.fillRect(0, 0, width, height);

            particles.forEach(p => { p.update(mouseX, mouseY); p.draw(); });
            requestAnimationFrame(animate);
        }
        animate();