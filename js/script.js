/**
 * ═══════════════════════════════════════════════════════════════════════════════
 * LUXURY DINING EXPERIENCE - GOD TIER JAVASCRIPT
 * Premium Particle Systems, Ambient Lighting & Interactive Dining Flow
 * ═══════════════════════════════════════════════════════════════════════════════
 */

// ═══════════════════════════════════════════════════════════════════════════════
// PARTICLE SYSTEM - Luxury Edition (Gold orbs & light particles)
// ═══════════════════════════════════════════════════════════════════════════════
class ParticleSystem {
    constructor(canvas) {
        this.canvas = canvas;
        this.ctx = canvas.getContext('2d');
        this.particles = [];
        this.colors = ['#D4AF37', '#C9A84C', '#E8D5A3', '#F8F5F0', '#CD7F32', '#FFD700'];
        
        this.resize();
        window.addEventListener('resize', () => this.resize());
        
        this.init();
        this.animate();
    }
    
    resize() {
        this.canvas.width = window.innerWidth;
        this.canvas.height = window.innerHeight;
    }
    
    init() {
        const particleCount = window.innerWidth < 768 ? 30 : 60;
        
        for (let i = 0; i < particleCount; i++) {
            this.particles.push(this.createParticle());
        }
    }
    
    createParticle() {
        return {
            x: Math.random() * this.canvas.width,
            y: Math.random() * this.canvas.height,
            size: Math.random() * 4 + 1.5,
            speedX: (Math.random() - 0.5) * 0.4,
            speedY: (Math.random() - 0.5) * 0.4 - 0.2,
            opacity: Math.random() * 0.5 + 0.2,
            color: this.colors[Math.floor(Math.random() * this.colors.length)],
            type: Math.random() > 0.5 ? 'orb' : 'dot',
            pulse: Math.random() * Math.PI * 2,
            pulseSpeed: Math.random() * 0.02 + 0.01
        };
    }
    
    animate() {
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        
        this.particles.forEach((particle) => {
            // Update position
            particle.x += particle.speedX;
            particle.y += particle.speedY;
            particle.pulse += particle.pulseSpeed;
            
            // Pulse opacity
            const pulseOpacity = 0.3 + Math.sin(particle.pulse) * 0.3;
            const currentOpacity = particle.opacity * pulseOpacity;
            
            // Reset if out of bounds
            if (particle.y < -50) {
                particle.y = this.canvas.height + 50;
                particle.x = Math.random() * this.canvas.width;
            }
            if (particle.x < -50) particle.x = this.canvas.width + 50;
            if (particle.x > this.canvas.width + 50) particle.x = -50;
            
            // Draw particle
            this.ctx.save();
            this.ctx.globalAlpha = currentOpacity;
            
            if (particle.type === 'orb') {
                // Glowing orb
                const gradient = this.ctx.createRadialGradient(
                    particle.x, particle.y, 0,
                    particle.x, particle.y, particle.size * 3
                );
                gradient.addColorStop(0, particle.color);
                gradient.addColorStop(0.3, particle.color + '60');
                gradient.addColorStop(1, particle.color + '00');
                
                this.ctx.beginPath();
                this.ctx.arc(particle.x, particle.y, particle.size * 3, 0, Math.PI * 2);
                this.ctx.fillStyle = gradient;
                this.ctx.fill();
            } else {
                // Small gold dot
                this.ctx.beginPath();
                this.ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
                this.ctx.fillStyle = particle.color;
                this.ctx.fill();
                
                // Subtle glow
                this.ctx.shadowColor = particle.color;
                this.ctx.shadowBlur = 8;
                this.ctx.fill();
                this.ctx.shadowBlur = 0;
            }
            
            this.ctx.restore();
        });
        
        requestAnimationFrame(() => this.animate());
    }
    
    // Create burst effect at coordinates
    burst(x, y, count = 20) {
        for (let i = 0; i < count; i++) {
            const angle = (Math.PI * 2 * i) / count;
            const velocity = Math.random() * 3 + 2;
            
            const particle = this.createParticle();
            particle.x = x;
            particle.y = y;
            particle.speedX = Math.cos(angle) * velocity;
            particle.speedY = Math.sin(angle) * velocity;
            particle.size = Math.random() * 3 + 2;
            particle.type = 'dot';
            particle.color = this.colors[Math.floor(Math.random() * this.colors.length)];
            
            this.particles.push(particle);
            
            // Remove after animation
            setTimeout(() => {
                const idx = this.particles.indexOf(particle);
                if (idx > -1) this.particles.splice(idx, 1);
            }, 2000);
        }
    }
}

// ═══════════════════════════════════════════════════════════════════════════════
// AMBIENT LIGHT MANAGER (Replaces FloatingHeartsManager)
// ═══════════════════════════════════════════════════════════════════════════════
class AmbientLightManager {
    constructor(container) {
        this.container = container;
        this.active = true;
        this.lightColors = ['#D4AF37', '#C9A84C', '#E8D5A3', '#FFD700', '#F8F5F0'];
        
        this.start();
    }
    
    start() {
        const createLight = () => {
            if (!this.active) return;
            
            const light = document.createElement('div');
            light.className = 'ambient-light';
            
            const size = Math.random() * 8 + 4;
            const color = this.lightColors[Math.floor(Math.random() * this.lightColors.length)];
            
            light.style.cssText = `
                left: ${Math.random() * 100}vw;
                width: ${size}px;
                height: ${size}px;
                background: ${color};
                box-shadow: 0 0 ${size * 2}px ${color}80, 0 0 ${size * 4}px ${color}40;
                animation-duration: ${Math.random() * 4 + 6}s;
                animation-delay: ${Math.random() * 2}s;
                opacity: 0.5;
            `;
            
            this.container.appendChild(light);
            
            setTimeout(() => light.remove(), 10000);
        };
        
        // Create lights periodically
        setInterval(createLight, 1000);
        
        // Create initial batch
        for (let i = 0; i < 6; i++) {
            setTimeout(createLight, i * 300);
        }
        
        // Also create bokeh lights
        this.createBokehLights();
    }
    
    createBokehLights() {
        for (let i = 0; i < 5; i++) {
            const bokeh = document.createElement('div');
            bokeh.className = 'bokeh-light';
            
            const size = Math.random() * 40 + 20;
            const x = Math.random() * 100;
            const y = Math.random() * 100;
            
            bokeh.style.cssText = `
                left: ${x}%;
                top: ${y}%;
                width: ${size}px;
                height: ${size}px;
                background: radial-gradient(circle, rgba(212,175,55,0.15), transparent);
                animation-duration: ${Math.random() * 4 + 4}s;
                animation-delay: ${Math.random() * 3}s;
            `;
            
            this.container.appendChild(bokeh);
        }
    }
    
    stop() {
        this.active = false;
    }
}

// ═══════════════════════════════════════════════════════════════════════════════
// CONFETTI SYSTEM - Luxury Edition (Gold, cream, bronze)
// ═══════════════════════════════════════════════════════════════════════════════
class ConfettiSystem {
    constructor() {
        this.colors = ['#D4AF37', '#C9A84C', '#E8D5A3', '#CD7F32', '#FFD700', '#F8F5F0', '#B8962E'];
    }
    
    explode(x, y, count = 80) {
        for (let i = 0; i < count; i++) {
            this.createConfetti(x, y);
        }
    }
    
    createConfetti(x, y) {
        const confetti = document.createElement('div');
        const size = Math.random() * 10 + 6;
        confetti.style.cssText = `
            position: fixed;
            left: ${x}px;
            top: ${y}px;
            width: ${size}px;
            height: ${size}px;
            background: ${this.colors[Math.floor(Math.random() * this.colors.length)]};
            border-radius: ${Math.random() > 0.5 ? '50%' : '1px'};
            pointer-events: none;
            z-index: 9999;
        `;
        
        document.body.appendChild(confetti);
        
        const angle = Math.random() * Math.PI * 2;
        const velocity = Math.random() * 300 + 150;
        const vx = Math.cos(angle) * velocity;
        const vy = Math.sin(angle) * velocity - 200;
        const gravity = 400;
        const duration = Math.random() * 2 + 1.5;
        
        confetti.animate([
            { transform: 'translate(0, 0) rotate(0deg) scale(1)', opacity: 1 },
            { 
                transform: `translate(${vx * duration * 0.5}px, ${vy * duration + gravity * duration * duration * 0.5}px) rotate(${Math.random() * 720}deg) scale(0.5)`,
                opacity: 0
            }
        ], {
            duration: duration * 1000,
            easing: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)'
        }).onfinish = () => confetti.remove();
    }
    
    celebrate() {
        const centerX = window.innerWidth / 2;
        const centerY = window.innerHeight / 2;
        this.explode(centerX, centerY, 120);
        
        setTimeout(() => this.explode(centerX - 200, centerY - 100, 40), 200);
        setTimeout(() => this.explode(centerX + 200, centerY - 100, 40), 400);
        setTimeout(() => this.explode(centerX, centerY + 100, 40), 600);
    }
}

// ═══════════════════════════════════════════════════════════════════════════════
// SPARKLE EFFECT
// ═══════════════════════════════════════════════════════════════════════════════
class SparkleEffect {
    static create(x, y, count = 8) {
        for (let i = 0; i < count; i++) {
            const sparkle = document.createElement('div');
            sparkle.textContent = '✦';
            sparkle.style.cssText = `
                position: fixed;
                left: ${x + (Math.random() - 0.5) * 80}px;
                top: ${y + (Math.random() - 0.5) * 80}px;
                font-size: ${Math.random() * 12 + 8}px;
                color: #D4AF37;
                pointer-events: none;
                z-index: 1000;
                text-shadow: 0 0 10px rgba(212,175,55,0.8);
            `;
            
            document.body.appendChild(sparkle);
            
            sparkle.animate([
                { transform: 'scale(0) rotate(0deg)', opacity: 1 },
                { transform: 'scale(1.5) rotate(180deg) translateY(-30px)', opacity: 0 }
            ], {
                duration: 600,
                easing: 'ease-out'
            }).onfinish = () => sparkle.remove();
        }
    }
}

// ═══════════════════════════════════════════════════════════════════════════════
// LIGHT TRAIL (Replaces HeartTrail)
// ═══════════════════════════════════════════════════════════════════════════════
class LightTrail {
    constructor() {
        this.active = false;
        this.trailElements = ['✦', '◆', '▪', '·'];
        this.colors = ['#D4AF37', '#C9A84C', '#E8D5A3', '#FFD700'];
    }
    
    start() {
        this.active = true;
        document.addEventListener('mousemove', this.onMouseMove.bind(this));
    }
    
    stop() {
        this.active = false;
        document.removeEventListener('mousemove', this.onMouseMove.bind(this));
    }
    
    onMouseMove(e) {
        if (!this.active || Math.random() > 0.25) return;
        
        const trail = document.createElement('div');
        trail.textContent = this.trailElements[Math.floor(Math.random() * this.trailElements.length)];
        trail.style.cssText = `
            position: fixed;
            left: ${e.clientX}px;
            top: ${e.clientY}px;
            font-size: ${Math.random() * 10 + 8}px;
            color: ${this.colors[Math.floor(Math.random() * this.colors.length)]};
            pointer-events: none;
            z-index: 1000;
            text-shadow: 0 0 15px currentColor, 0 0 30px currentColor;
            transition: none;
        `;
        
        document.body.appendChild(trail);
        
        trail.animate([
            { transform: 'translate(0, 0) scale(1) rotate(0deg)', opacity: 0.8 },
            { transform: 'translate(0, -40px) scale(0.3) rotate(180deg)', opacity: 0 }
        ], {
            duration: 800,
            easing: 'ease-out'
        }).onfinish = () => trail.remove();
    }
}

// ═══════════════════════════════════════════════════════════════════════════════
// CALENDAR ENGINE
// ═══════════════════════════════════════════════════════════════════════════════
class CalendarEngine {
    constructor() {
        this.currentDate = new Date();
        this.currentMonth = this.currentDate.getMonth();
        this.currentYear = this.currentDate.getFullYear();
        this.selectedDay = null;
        this.onSelect = null;
    }
    
    getMonthName(month) {
        const months = [
            'January', 'February', 'March', 'April', 'May', 'June',
            'July', 'August', 'September', 'October', 'November', 'December'
        ];
        return months[month];
    }
    
    getDaysInMonth(month, year) {
        return new Date(year, month + 1, 0).getDate();
    }
    
    getFirstDayOfMonth(month, year) {
        return new Date(year, month, 1).getDay();
    }
    
    render(container) {
        const monthYear = `${this.getMonthName(this.currentMonth)} ${this.currentYear}`;
        document.getElementById('cal-month').textContent = monthYear;
        
        container.innerHTML = '';
        
        const daysInMonth = this.getDaysInMonth(this.currentMonth, this.currentYear);
        const firstDay = this.getFirstDayOfMonth(this.currentMonth, this.currentYear);
        const today = new Date();
        const todayDate = today.getDate();
        const todayMonth = today.getMonth();
        const todayYear = today.getFullYear();
        
        // Previous month's trailing days
        const prevMonthDays = this.getDaysInMonth(this.currentMonth - 1, this.currentYear);
        for (let i = firstDay - 1; i >= 0; i--) {
            const day = document.createElement('div');
            day.className = 'calendar-day other-month';
            day.textContent = prevMonthDays - i;
            container.appendChild(day);
        }
        
        // Current month days
        for (let d = 1; d <= daysInMonth; d++) {
            const day = document.createElement('div');
            day.className = 'calendar-day';
            day.textContent = d;
            
            const dayOfWeek = new Date(this.currentYear, this.currentMonth, d).getDay();
            const isPast = (this.currentYear < todayYear) ||
                (this.currentYear === todayYear && this.currentMonth < todayMonth) ||
                (this.currentYear === todayYear && this.currentMonth === todayMonth && d < todayDate);
            const isToday = (d === todayDate && this.currentMonth === todayMonth && this.currentYear === todayYear);
            
            if (dayOfWeek === 0 || dayOfWeek === 6) {
                day.classList.add('weekend');
            }
            
            if (isPast) {
                day.classList.add('past');
            }
            
            if (isToday) {
                day.classList.add('today');
            }
            
            if (this.selectedDay === d) {
                day.classList.add('selected');
            }
            
            if (!isPast) {
                day.addEventListener('click', () => {
                    this.selectDay(d, container);
                });
            }
            
            container.appendChild(day);
        }
        
        // Next month leading days (to fill grid)
        const totalDays = firstDay + daysInMonth;
        const remaining = 7 - (totalDays % 7);
        if (remaining < 7) {
            for (let i = 1; i <= remaining; i++) {
                const day = document.createElement('div');
                day.className = 'calendar-day other-month';
                day.textContent = i;
                container.appendChild(day);
            }
        }
    }
    
    selectDay(day, container) {
        // Check if day is in the past
        const today = new Date();
        const checkDate = new Date(this.currentYear, this.currentMonth, day);
        if (checkDate < today.setHours(0, 0, 0, 0)) return;
        
        this.selectedDay = day;
        
        // Update UI
        container.querySelectorAll('.calendar-day').forEach(el => {
            el.classList.remove('selected');
            if (parseInt(el.textContent) === day && !el.classList.contains('other-month')) {
                el.classList.add('selected');
            }
        });
        
        // Update chips
        this.updateWeekendChips();
        
        if (this.onSelect) {
            this.onSelect(day, this.currentMonth, this.currentYear);
        }
    }
    
    updateWeekendChips() {
        document.querySelectorAll('.weekend-chip').forEach(chip => chip.classList.remove('selected'));
    }
    
    prevMonth(container) {
        this.currentMonth--;
        if (this.currentMonth < 0) {
            this.currentMonth = 11;
            this.currentYear--;
        }
        this.selectedDay = null;
        this.render(container);
    }
    
    nextMonth(container) {
        this.currentMonth++;
        if (this.currentMonth > 11) {
            this.currentMonth = 0;
            this.currentYear++;
        }
        this.selectedDay = null;
        this.render(container);
    }
    
    getFormattedDate() {
        if (!this.selectedDay) return '';
        const monthName = this.getMonthName(this.currentMonth);
        const dayOfWeek = new Date(this.currentYear, this.currentMonth, this.selectedDay).toLocaleDateString('en-US', { weekday: 'long' });
        return `${dayOfWeek}, ${monthName} ${this.selectedDay}, ${this.currentYear}`;
    }
    
    getNextWeekend(dayType) {
        const today = new Date();
        let targetDay;
        
        if (dayType === 'sat') {
            targetDay = 6; // Saturday
        } else if (dayType === 'sun') {
            targetDay = 0; // Sunday
        }
        
        let daysUntil = (targetDay - today.getDay() + 7) % 7;
        if (daysUntil === 0) daysUntil = 7;
        
        const nextDate = new Date(today);
        nextDate.setDate(today.getDate() + daysUntil);
        
        return nextDate;
    }
    
    selectWeekend(dayType) {
        const date = this.getNextWeekend(dayType);
        this.currentMonth = date.getMonth();
        this.currentYear = date.getFullYear();
        this.selectedDay = date.getDate();
        
        const container = document.getElementById('cal-days');
        this.render(container);
        
        // Update chips
        document.querySelectorAll('.weekend-chip').forEach(chip => {
            chip.classList.toggle('selected', chip.dataset.day === dayType);
        });
        
        if (this.onSelect) {
            this.onSelect(this.selectedDay, this.currentMonth, this.currentYear);
        }
    }
}

// ═══════════════════════════════════════════════════════════════════════════════
// SCREEN MANAGER - Dining Edition
// ═══════════════════════════════════════════════════════════════════════════════
class ScreenManager {
    constructor() {
        this.screens = {
            intro: document.getElementById('screen-intro'),
            question: document.getElementById('screen-question'),
            date: document.getElementById('screen-date'),
            time: document.getElementById('screen-time'),
            cuisine: document.getElementById('screen-cuisine'),
            restaurant: document.getElementById('screen-restaurant'),
            confirmation: document.getElementById('screen-confirmation')
        };
        
        this.currentScreen = 'intro';
        this.transitionDuration = 600;
    }
    
    show(screenName) {
        if (!this.screens[screenName]) return;
        
        // Hide all screens
        Object.values(this.screens).forEach(screen => {
            if (screen) screen.classList.remove('active');
        });
        
        // Show new screen
        setTimeout(() => {
            this.screens[screenName].classList.add('active');
            this.currentScreen = screenName;
            
            // Trigger screen-specific effects
            this.onScreenShow(screenName);
        }, 50);
    }
    
    onScreenShow(screenName) {
        switch(screenName) {
            case 'confirmation':
                window.confettiSystem.celebrate();
                break;
        }
    }
}

// ═══════════════════════════════════════════════════════════════════════════════
// MAIN APPLICATION - DiningApp
// ═══════════════════════════════════════════════════════════════════════════════
class DiningApp {
    constructor() {
        // ─── Configurable Name ───
        // Change this to personalize the greeting
        this.recipientName = 'Zehra';
        
        // Reservation data
        this.reservation = {
            meal: null,       // 'lunch' or 'dinner'
            date: null,       // formatted date string
            dateObj: null,    // raw date object
            time: null,       // time string
            cuisine: null,    // cuisine name
            restaurant: null, // restaurant name
            restaurantId: null
        };
        
        this.init();
    }
    
    init() {
        // Initialize systems
        this.initParticleSystem();
        this.initAmbientLighting();
        this.initScreenManager();
        this.initCalendar();
        this.initEventListeners();
        this.initButtonEffects();
        this.initGreeting();
        
        // Start light trail
        this.lightTrail = new LightTrail();
        this.lightTrail.start();
        
        console.log('%c🍽️ Luxury Dining Experience Loaded!', 'color: #D4AF37; font-size: 20px; font-weight: bold;');
        console.log('%cAn evening to remember ✨', 'color: #C9A84C; font-size: 14px;');
    }
    
    initGreeting() {
        const helloEl = document.getElementById('greeting-hello');
        const messageEl = document.getElementById('greeting-message');
        if (helloEl) {
            helloEl.textContent = `Hi ${this.recipientName},`;
        }
        if (messageEl) {
            messageEl.textContent = `Hope You're Doing Well`;
        }
    }
    
    initParticleSystem() {
        const canvas = document.getElementById('particles-canvas');
        if (canvas) {
            window.particleSystem = new ParticleSystem(canvas);
        }
    }
    
    initAmbientLighting() {
        const container = document.getElementById('ambient-light-container');
        if (container) {
            window.ambientLightManager = new AmbientLightManager(container);
        }
    }
    
    initScreenManager() {
        window.screenManager = new ScreenManager();
        window.confettiSystem = new ConfettiSystem();
    }
    
    initCalendar() {
        const calDays = document.getElementById('cal-days');
        if (calDays) {
            this.calendar = new CalendarEngine();
            this.calendar.onSelect = (day, month, year) => {
                this.reservation.dateObj = { day, month, year };
                this.reservation.date = this.calendar.getFormattedDate();
            };
            this.calendar.render(calDays);
        }
    }
    
    initEventListeners() {
        // ─── Screen 1: Begin Button ───
        const btnBegin = document.getElementById('btn-begin');
        if (btnBegin) {
            btnBegin.addEventListener('click', () => {
                screenManager.show('question');
            });
        }
        
        // ─── Screen 2: Meal Selection ───
        const mealCards = document.querySelectorAll('.meal-card');
        mealCards.forEach(card => {
            card.addEventListener('click', () => {
                mealCards.forEach(c => c.classList.remove('selected'));
                card.classList.add('selected');
                this.reservation.meal = card.dataset.meal;
                
                // Auto-advance to date selection after brief delay
                setTimeout(() => {
                    screenManager.show('date');
                    // Refresh calendar when showing date screen
                    if (this.calendar) {
                        const calDays = document.getElementById('cal-days');
                        this.calendar.render(calDays);
                    }
                }, 500);
            });
        });
        
        // ─── Screen 3: Calendar Navigation ───
        const calPrev = document.getElementById('cal-prev');
        const calNext = document.getElementById('cal-next');
        const calDays = document.getElementById('cal-days');
        
        if (calPrev && calDays) {
            calPrev.addEventListener('click', () => {
                this.calendar.prevMonth(calDays);
            });
        }
        if (calNext && calDays) {
            calNext.addEventListener('click', () => {
                this.calendar.nextMonth(calDays);
            });
        }
        
        // Weekend chips
        const weekendChips = document.querySelectorAll('.weekend-chip');
        weekendChips.forEach(chip => {
            chip.addEventListener('click', () => {
                this.calendar.selectWeekend(chip.dataset.day);
            });
        });
        
        // Date continue button
        const btnDateContinue = document.getElementById('btn-date-continue');
        if (btnDateContinue) {
            btnDateContinue.addEventListener('click', () => {
                if (this.calendar.selectedDay) {
                    screenManager.show('time');
                    this.updateTimeSlots();
                } else {
                    this.showToast('Please select a date first');
                }
            });
        }
        
        // ─── Screen 4: Time Selection ───
        const timeOptions = document.querySelectorAll('.time-option');
        timeOptions.forEach(option => {
            option.addEventListener('click', () => {
                timeOptions.forEach(o => o.classList.remove('selected'));
                option.classList.add('selected');
                this.reservation.time = option.dataset.time;
            });
        });
        
        const btnTimeContinue = document.getElementById('btn-time-continue');
        if (btnTimeContinue) {
            btnTimeContinue.addEventListener('click', () => {
                if (this.reservation.time) {
                    screenManager.show('cuisine');
                } else {
                    this.showToast('Please select a time slot');
                }
            });
        }
        
        // ─── Screen 5: Cuisine Selection ───
        const cuisineCards = document.querySelectorAll('.cuisine-card');
        cuisineCards.forEach(card => {
            card.addEventListener('click', () => {
                cuisineCards.forEach(c => c.classList.remove('selected'));
                card.classList.add('selected');
                this.reservation.cuisine = card.dataset.cuisine;
                
                // Trigger burst effect
                const rect = card.getBoundingClientRect();
                const cx = rect.left + rect.width / 2;
                const cy = rect.top + rect.height / 2;
                window.particleSystem?.burst(cx, cy, 15);
            });
        });
        
        const btnCuisineContinue = document.getElementById('btn-cuisine-continue');
        if (btnCuisineContinue) {
            btnCuisineContinue.addEventListener('click', () => {
                if (this.reservation.cuisine) {
                    screenManager.show('restaurant');
                } else {
                    this.showToast('Please choose your cuisine');
                }
            });
        }
        
        // ─── Screen 6: Restaurant Selection ───
        const restaurantCards = document.querySelectorAll('.restaurant-card');
        restaurantCards.forEach(card => {
            const reserveBtn = card.querySelector('.btn-reserve');
            if (reserveBtn) {
                reserveBtn.addEventListener('click', (e) => {
                    e.stopPropagation();
                    restaurantCards.forEach(c => c.classList.remove('selected'));
                    card.classList.add('selected');
                    this.reservation.restaurant = card.querySelector('.restaurant-name').textContent;
                    this.reservation.restaurantId = card.dataset.restaurant;
                    
                    // Trigger burst effect
                    const rect = card.getBoundingClientRect();
                    const cx = rect.left + rect.width / 2;
                    const cy = rect.top + rect.height / 2;
                    window.particleSystem?.burst(cx, cy, 20);
                    
                    // Go to confirmation
                    setTimeout(() => {
                        this.showConfirmation();
                        screenManager.show('confirmation');
                    }, 600);
                });
            }
        });
        
        // Restaurant card click (select without going to confirmation)
        restaurantCards.forEach(card => {
            card.addEventListener('click', () => {
                restaurantCards.forEach(c => c.classList.remove('selected'));
                card.classList.add('selected');
                this.reservation.restaurant = card.querySelector('.restaurant-name').textContent;
                this.reservation.restaurantId = card.dataset.restaurant;
            });
        });
        
        const btnRestaurantContinue = document.getElementById('btn-restaurant-continue');
        if (btnRestaurantContinue) {
            btnRestaurantContinue.addEventListener('click', () => {
                if (this.reservation.restaurant) {
                    this.showConfirmation();
                    screenManager.show('confirmation');
                } else {
                    this.showToast('Please select a restaurant');
                }
            });
        }
        
        // ─── Screen 7: Copy Summary ───
        const btnCopySummary = document.getElementById('btn-copy-summary');
        if (btnCopySummary) {
            btnCopySummary.addEventListener('click', () => {
                this.copyReservationSummary();
            });
        }
        
        // ─── Screen 7: Restart ───
        const btnRestart = document.getElementById('btn-restart-final');
        if (btnRestart) {
            btnRestart.addEventListener('click', () => {
                this.resetReservation();
                screenManager.show('intro');
            });
        }
    }
    
    updateTimeSlots() {
        const lunchSection = document.getElementById('time-lunch');
        const dinnerSection = document.getElementById('time-dinner');
        
        if (!lunchSection || !dinnerSection) return;
        
        if (this.reservation.meal === 'lunch') {
            lunchSection.style.display = 'block';
            dinnerSection.style.display = 'none';
        } else if (this.reservation.meal === 'dinner') {
            lunchSection.style.display = 'none';
            dinnerSection.style.display = 'block';
        } else {
            lunchSection.style.display = 'block';
            dinnerSection.style.display = 'block';
        }
    }
    
    showConfirmation() {
        const mealMap = { lunch: 'Lunch ☀️', dinner: 'Dinner 🌙' };
        
        document.getElementById('confirm-meal').textContent = 
            mealMap[this.reservation.meal] || 'Not selected';
        document.getElementById('confirm-date').textContent = 
            this.reservation.date || 'Not selected';
        document.getElementById('confirm-time').textContent = 
            this.formatTime(this.reservation.time) || 'Not selected';
        document.getElementById('confirm-cuisine').textContent = 
            this.capitalize(this.reservation.cuisine) || 'Not selected';
        document.getElementById('confirm-restaurant').textContent = 
            this.reservation.restaurant || 'Not selected';
        
        // Log the full reservation data to console
        this.logReservationData();
    }
    
    logReservationData() {
        const mealMap = { lunch: 'Lunch', dinner: 'Dinner' };
        const data = {
            '👤 Recipient': this.recipientName,
            '🍽️ Meal': mealMap[this.reservation.meal] || 'Not selected',
            '📅 Date': this.reservation.date || 'Not selected',
            '⏰ Time': this.formatTime(this.reservation.time) || 'Not selected',
            '🥘 Cuisine': this.capitalize(this.reservation.cuisine) || 'Not selected',
            '🏪 Restaurant': this.reservation.restaurant || 'Not selected'
        };
        
        console.log('%c═══════════════════════════════════════════', 'color: #D4AF37');
        console.log('%c     📋 RESERVATION SUMMARY', 'color: #D4AF37; font-size: 16px; font-weight: bold;');
        console.log('%c═══════════════════════════════════════════', 'color: #D4AF37');
        for (const [label, value] of Object.entries(data)) {
            console.log(`%c${label} %c${value}`, 'color: #C9A84C; font-weight: bold;', 'color: #F8F5F0;');
        }
        console.log('%c═══════════════════════════════════════════', 'color: #D4AF37');
        
        // Store in window for easy access
        window.lastReservation = data;
    }
    
    copyReservationSummary() {
        const mealMap = { lunch: 'Lunch', dinner: 'Dinner' };
        const summary = [
            `═══════════════════════════════`,
            `   📋 RESERVATION SUMMARY`,
            `═══════════════════════════════`,
            `👤 Recipient  : ${this.recipientName}`,
            `🍽️ Meal       : ${mealMap[this.reservation.meal] || 'Not selected'}`,
            `📅 Date       : ${this.reservation.date || 'Not selected'}`,
            `⏰ Time       : ${this.formatTime(this.reservation.time) || 'Not selected'}`,
            `🥘 Cuisine    : ${this.capitalize(this.reservation.cuisine) || 'Not selected'}`,
            `🏪 Restaurant : ${this.reservation.restaurant || 'Not selected'}`,
            `═══════════════════════════════`
        ].join('\n');
        
        navigator.clipboard.writeText(summary).then(() => {
            this.showToast('📋 Summary copied to clipboard!');
        }).catch(() => {
            const textarea = document.createElement('textarea');
            textarea.value = summary;
            document.body.appendChild(textarea);
            textarea.select();
            document.execCommand('copy');
            document.body.removeChild(textarea);
            this.showToast('📋 Summary copied to clipboard!');
        });
    }
    
    formatTime(time) {
        if (!time) return null;
        const [h, m] = time.split(':');
        const hour = parseInt(h);
        const ampm = hour >= 12 ? 'PM' : 'AM';
        const hour12 = hour > 12 ? hour - 12 : hour;
        return `${hour12}:${m} ${ampm}`;
    }
    
    capitalize(str) {
        if (!str) return '';
        return str.charAt(0).toUpperCase() + str.slice(1);
    }
    
    resetReservation() {
        this.reservation = {
            meal: null,
            date: null,
            dateObj: null,
            time: null,
            cuisine: null,
            restaurant: null,
            restaurantId: null
        };
        
        // Reset UI selections
        document.querySelectorAll('.selected').forEach(el => el.classList.remove('selected'));
        
        // Reinitialize calendar
        if (this.calendar) {
            this.calendar = new CalendarEngine();
            this.calendar.onSelect = (day, month, year) => {
                this.reservation.dateObj = { day, month, year };
                this.reservation.date = this.calendar.getFormattedDate();
            };
            const calDays = document.getElementById('cal-days');
            if (calDays) this.calendar.render(calDays);
        }
        
        // Reset time sections visibility
        const lunchSection = document.getElementById('time-lunch');
        const dinnerSection = document.getElementById('time-dinner');
        if (lunchSection) lunchSection.style.display = 'block';
        if (dinnerSection) dinnerSection.style.display = 'block';
    }
    
    initButtonEffects() {
        const buttons = document.querySelectorAll('.btn, .meal-card, .cuisine-card, .restaurant-card, .weekend-chip, .time-option');
        
        buttons.forEach(btn => {
            btn.addEventListener('click', (e) => {
                const rect = btn.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;
                
                const ripple = document.createElement('span');
                ripple.style.cssText = `
                    position: absolute;
                    left: ${x}px;
                    top: ${y}px;
                    width: 0;
                    height: 0;
                    background: rgba(212, 175, 55, 0.4);
                    border-radius: 50%;
                    transform: translate(-50%, -50%);
                    pointer-events: none;
                `;
                
                btn.style.position = 'relative';
                btn.style.overflow = 'hidden';
                btn.appendChild(ripple);
                
                ripple.animate([
                    { width: '0', height: '0', opacity: 0.6 },
                    { width: '250px', height: '250px', opacity: 0 }
                ], {
                    duration: 500,
                    easing: 'ease-out'
                }).onfinish = () => ripple.remove();
            });
            
            btn.addEventListener('mouseenter', (e) => {
                const rect = btn.getBoundingClientRect();
                SparkleEffect.create(rect.left + rect.width/2, rect.top, 4);
            });
        });
    }
    
    showToast(message) {
        const existingToast = document.querySelector('.dining-toast');
        if (existingToast) existingToast.remove();
        
        const toast = document.createElement('div');
        toast.className = 'dining-toast';
        toast.textContent = message;
        toast.style.cssText = `
            position: fixed;
            bottom: 100px;
            left: 50%;
            transform: translateX(-50%);
            background: linear-gradient(135deg, #D4AF37, #B8962E);
            color: #1B1B1B;
            padding: 14px 30px;
            border-radius: 3px;
            font-family: 'Poppins', sans-serif;
            font-size: 14px;
            font-weight: 500;
            box-shadow: 0 10px 40px rgba(212, 175, 55, 0.3);
            z-index: 10000;
            letter-spacing: 1px;
            animation: toast-fade-in 0.3s ease;
        `;
        
        document.body.appendChild(toast);
        
        setTimeout(() => {
            toast.style.animation = 'toast-fade-out 0.3s ease';
            setTimeout(() => toast.remove(), 300);
        }, 2500);
    }
}

// ═══════════════════════════════════════════════════════════════════════════════
// UTILITY FUNCTIONS
// ═══════════════════════════════════════════════════════════════════════════════

function addDynamicStyles() {
    const styles = document.createElement('style');
    styles.textContent = `
        @keyframes toast-fade-in {
            from { transform: translateX(-50%) translateY(30px); opacity: 0; }
            to { transform: translateX(-50%) translateY(0); opacity: 1; }
        }
        
        @keyframes toast-fade-out {
            from { transform: translateX(-50%) translateY(0); opacity: 1; }
            to { transform: translateX(-50%) translateY(30px); opacity: 0; }
        }
        
        .calendar-day.today {
            background: rgba(212, 175, 55, 0.15);
            border: 1px solid rgba(212, 175, 55, 0.4);
            font-weight: 600;
        }
    `;
    document.head.appendChild(styles);
}

// ═══════════════════════════════════════════════════════════════════════════════
// INITIALIZE ON DOM READY
// ═══════════════════════════════════════════════════════════════════════════════
document.addEventListener('DOMContentLoaded', () => {
    addDynamicStyles();
    
    // Initialize the app
    window.diningApp = new DiningApp();
    
    // Add touch support for mobile
    if ('ontouchstart' in window) {
        document.body.classList.add('touch-device');
    }
    
    // Handle visibility change
    document.addEventListener('visibilitychange', () => {
        if (document.hidden) {
            // Pause expensive animations if needed
        } else {
            // Resume
        }
    });
});

// Export for potential module usage
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { DiningApp, ParticleSystem, ConfettiSystem, ScreenManager, CalendarEngine };
}

