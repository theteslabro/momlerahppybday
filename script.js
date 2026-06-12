document.addEventListener('DOMContentLoaded', function() {
    // Scroll reveal for cards
    const cards = document.querySelectorAll('.card');

    const revealOnScroll = () => {
        const windowHeight = window.innerHeight;
        cards.forEach(card => {
            const cardTop = card.getBoundingClientRect().top;
            const cardPoint = 100;

            if (cardTop < windowHeight - cardPoint) {
                card.classList.add('show');
            }
        });
    };

    window.addEventListener('scroll', revealOnScroll);
    revealOnScroll();

    // Flip card functionality
    cards.forEach(card => {
        card.addEventListener('click', function() {
            this.classList.toggle('flipped');
        });

        card.addEventListener('keydown', function(e) {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                this.classList.toggle('flipped');
            }
        });

        card.setAttribute('tabindex', '0');
        card.setAttribute('aria-label', 'Нажмите чтобы перевернуть карточку');
    });

    // Real-time Age Timer starting from June 13, 1979
    function updateAgeTimer() {
        const startDate = new Date(1979, 5, 13, 0, 0, 0); // June is month index 5
        const now = new Date();
        
        let years = now.getFullYear() - startDate.getFullYear();
        let months = now.getMonth() - startDate.getMonth();
        let days = now.getDate() - startDate.getDate();
        let hours = now.getHours() - startDate.getHours();
        let minutes = now.getMinutes() - startDate.getMinutes();
        let seconds = now.getSeconds() - startDate.getSeconds();

        if (seconds < 0) {
            seconds += 60;
            minutes--;
        }
        if (minutes < 0) {
            minutes += 60;
            hours--;
        }
        if (hours < 0) {
            hours += 24;
            days--;
        }
        if (days < 0) {
            const prevMonth = new Date(now.getFullYear(), now.getMonth(), 0);
            days += prevMonth.getDate();
            months--;
        }
        if (months < 0) {
            months += 12;
            years--;
        }

        const yearsElem = document.getElementById('t-years');
        const monthsElem = document.getElementById('t-months');
        const daysElem = document.getElementById('t-days');
        const hoursElem = document.getElementById('t-hours');
        const minutesElem = document.getElementById('t-minutes');
        const secondsElem = document.getElementById('t-seconds');

        if (yearsElem) yearsElem.textContent = years;
        if (monthsElem) monthsElem.textContent = months;
        if (daysElem) daysElem.textContent = days;
        if (hoursElem) hoursElem.textContent = hours;
        if (minutesElem) minutesElem.textContent = minutes;
        if (secondsElem) secondsElem.textContent = seconds;
    }
    
    setInterval(updateAgeTimer, 1000);
    updateAgeTimer();

    // Gift Box Interaction
    const giftBox = document.getElementById('giftBox');
    if (giftBox) {
        giftBox.addEventListener('click', function(e) {
            e.stopPropagation();
            
            const wasOpen = this.classList.contains('open');
            this.classList.toggle('open');
            
            if (!wasOpen) {
                const rect = this.getBoundingClientRect();
                const centerX = rect.left + rect.width / 2;
                const centerY = rect.top + rect.height / 2;
                
                for (let i = 0; i < 40; i++) {
                    setTimeout(() => {
                        createConfetti(
                            centerX + (Math.random() - 0.5) * 100, 
                            centerY + (Math.random() - 0.5) * 50
                        );
                    }, i * 25);
                }
            }
        });
    }

    // Interactive Birthday Cake - Candle Blowing
    const cakeContainer = document.getElementById('cakeContainer');
    const cakeWishes = document.getElementById('cakeWishes');
    if (cakeContainer) {
        cakeContainer.addEventListener('click', function() {
            const candles = this.querySelectorAll('.candle');
            let alreadyBlown = true;
            
            candles.forEach(candle => {
                if (!candle.classList.contains('blown-out')) {
                    alreadyBlown = false;
                }
            });

            if (!alreadyBlown) {
                // Extinguish candles
                candles.forEach(candle => {
                    candle.classList.add('blown-out');
                });

                // Display congratulations message
                if (cakeWishes) {
                    cakeWishes.textContent = "Ура! Свечи задуты! Пусть все ваши сокровенные желания обязательно исполнятся! 🎂🌸";
                    cakeWishes.style.opacity = '1';
                }

                // Birthday celebration confetti explosion
                const rect = this.getBoundingClientRect();
                const centerX = rect.left + rect.width / 2;
                const centerY = rect.top + rect.height / 2;
                
                for (let i = 0; i < 50; i++) {
                    setTimeout(() => {
                        createConfetti(
                            centerX + (Math.random() - 0.5) * 120, 
                            centerY - 40 + (Math.random() - 0.5) * 60
                        );
                    }, i * 20);
                }
            } else {
                // Re-ignite candles if clicked again
                candles.forEach(candle => {
                    candle.classList.remove('blown-out');
                });
                if (cakeWishes) {
                    cakeWishes.textContent = "";
                }
            }
        });
    }

    // Horoscope Tab Swapping
    const tabs = document.querySelectorAll('.horoscope-tab');
    const panes = document.querySelectorAll('.horoscope-pane');

    tabs.forEach(tab => {
        tab.addEventListener('click', function() {
            const targetTab = this.getAttribute('data-tab');

            // Remove active classes
            tabs.forEach(t => t.classList.remove('active'));
            panes.forEach(p => p.classList.remove('active'));

            // Add active classes
            this.classList.add('active');
            const targetPane = document.getElementById(`pane-${targetTab}`);
            if (targetPane) {
                targetPane.classList.add('active');
            }
        });
    });

    // Theme toggle functionality
    const themeToggle = document.querySelector('.theme-toggle');
    if (themeToggle) {
        themeToggle.addEventListener('click', function() {
            document.body.classList.toggle('dark-theme');

            if (document.body.classList.contains('dark-theme')) {
                localStorage.setItem('theme', 'dark');
            } else {
                localStorage.setItem('theme', 'light');
            }
        });

        const savedTheme = localStorage.getItem('theme');
        if (savedTheme === 'dark' || (!savedTheme && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
            document.body.classList.add('dark-theme');
        }
    }

    // Interactive Quiz Logic
    const quizCards = document.querySelectorAll('.quiz-card');
    const quizFeedback = document.getElementById('quizFeedback');
    let scores = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 };
    let answeredQuestions = new Set();

    quizCards.forEach(card => {
        const questionId = card.getAttribute('data-question');
        const isMulti = card.hasAttribute('data-multi');
        const options = card.querySelectorAll('.quiz-opt');

        if (!isMulti) {
            options.forEach(opt => {
                opt.addEventListener('click', function() {
                    if (answeredQuestions.has(questionId)) return;

                    const isCorrect = this.hasAttribute('data-correct');
                    if (isCorrect) {
                        this.classList.add('correct');
                        scores[questionId] = 1;
                    } else {
                        this.classList.add('incorrect');
                        options.forEach(o => {
                            if (o.hasAttribute('data-correct')) o.classList.add('correct');
                        });
                    }

                    options.forEach(o => o.setAttribute('disabled', 'true'));
                    answeredQuestions.add(questionId);
                    checkQuizCompletion();
                });
            });
        } else {
            const submitBtn = card.querySelector('.quiz-submit-btn');
            
            options.forEach(opt => {
                opt.addEventListener('click', function() {
                    if (answeredQuestions.has(questionId)) return;
                    this.classList.toggle('selected');
                });
            });

            if (submitBtn) {
                submitBtn.addEventListener('click', function() {
                    if (answeredQuestions.has(questionId)) return;

                    const selectedOpts = card.querySelectorAll('.quiz-opt.selected');
                    const correctOpts = card.querySelectorAll('.quiz-opt[data-correct="true"]');
                    
                    let correctCount = 0;
                    let incorrectCount = 0;

                    options.forEach(opt => {
                        const isSelected = opt.classList.contains('selected');
                        const isCorrect = opt.hasAttribute('data-correct');

                        if (isSelected && isCorrect) {
                            opt.classList.add('correct');
                            correctCount++;
                        } else if (isSelected && !isCorrect) {
                            opt.classList.add('incorrect');
                            incorrectCount++;
                        } else if (!isSelected && isCorrect) {
                            opt.classList.add('correct');
                        }
                        opt.classList.remove('selected');
                        opt.setAttribute('disabled', 'true');
                    });

                    if (correctCount === 2 && incorrectCount === 0 && selectedOpts.length === 2) {
                        scores[questionId] = 1;
                    }

                    submitBtn.style.display = 'none';
                    answeredQuestions.add(questionId);
                    checkQuizCompletion();
                });
            }
        }
    });

    function checkQuizCompletion() {
        if (answeredQuestions.size === 5) {
            const totalScore = Object.values(scores).reduce((a, b) => a + b, 0);
            let message = '';
            
            if (totalScore === 5) {
                message = `Ваш результат: 5 из 5! Вы знаете зятька лучше, чем он сам себя! Настоящая супер-тёща! 🏆`;
                for (let i = 0; i < 60; i++) {
                    setTimeout(() => {
                        createConfetti(
                            window.innerWidth / 2 + (Math.random() - 0.5) * 400,
                            window.innerHeight / 2 + (Math.random() - 0.5) * 200
                        );
                    }, i * 15);
                }
            } else if (totalScore >= 3) {
                message = `Ваш результат: ${totalScore} из 5! Отличный результат! Любимый зятёк Никита вами гордится! 💖`;
            } else {
                message = `Ваш результат: ${totalScore} из 5! Хорошая попытка! Стоит почаще общаться с зятьком Никитой за праздничным столом! 😉`;
            }

            if (quizFeedback) {
                quizFeedback.textContent = message;
                quizFeedback.style.opacity = '1';
                quizFeedback.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
            }
        }
    }

    // Dynamic Confetti Creator
    function createConfetti(x, y) {
        const confetti = document.createElement('div');
        confetti.className = 'confetti';
        
        const colors = ['#ff477e', '#ff75a0', '#ffd700', '#ffb3c6', '#8e44ad', '#3498db'];
        const randomColor = colors[Math.floor(Math.random() * colors.length)];
        
        confetti.style.left = x + 'px';
        confetti.style.top = y + 'px';
        confetti.style.backgroundColor = randomColor;
        
        const size = Math.random() * 8 + 6;
        confetti.style.width = size + 'px';
        confetti.style.height = size + 'px';
        const drift = (Math.random() - 0.5) * 250;
        confetti.style.setProperty('--drift', `${drift}px`);
        if (Math.random() > 0.5) {
            confetti.style.borderRadius = '50%';
        }
        
        document.body.appendChild(confetti);

        setTimeout(() => {
            confetti.remove();
        }, 3000);
    }

    // Sakura Falling Leaves Animation
    function spawnSakuraPetal() {
        const petal = document.createElement('div');
        petal.className = 'sakura-petal';
        
        petal.style.left = Math.random() * window.innerWidth + 'px';
        petal.style.top = '-20px';
        
        const sizeWidth = Math.random() * 8 + 8;
        const sizeHeight = sizeWidth * (Math.random() * 0.4 + 1.2);
        petal.style.width = sizeWidth + 'px';
        petal.style.height = sizeHeight + 'px';
        
        const duration = Math.random() * 6 + 6;
        petal.style.animationDuration = duration + 's';
        
        const red = Math.floor(Math.random() * 20) + 235;
        const green = Math.floor(Math.random() * 60) + 120;
        const blue = Math.floor(Math.random() * 40) + 160;
        petal.style.backgroundColor = `rgb(${red}, ${green}, ${blue})`;
        petal.style.opacity = Math.random() * 0.4 + 0.5;
        
        const drift = (Math.random() - 0.5) * 180;
        petal.style.setProperty('--drift', `${drift}px`);
        
        document.body.appendChild(petal);
        
        setTimeout(() => {
            petal.remove();
        }, duration * 1000);
    }
    
    setInterval(spawnSakuraPetal, 450);
});

// Add confetti & falling petal styles dynamically
const style = document.createElement('style');
style.textContent = `
    .confetti {
        position: fixed;
        pointer-events: none;
        z-index: 1000;
        animation: confettiFall 2.5s cubic-bezier(0.1, 0.8, 0.3, 1) forwards;
        opacity: 0.9;
    }

    @keyframes confettiFall {
        0% {
            transform: translateY(0) rotate(0deg) scale(1);
            opacity: 1;
        }
        100% {
            transform: translateY(600px) translateX(var(--drift, 100px)) rotate(720deg) scale(0.3);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);