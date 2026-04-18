document.addEventListener('DOMContentLoaded', () => {
    const lensButtons = document.querySelectorAll('.lens-btn');
    const simulationStage = document.getElementById('simulation-stage');
    const appContainer = document.getElementById('app-container');
    const insightText = document.getElementById('insight-text');
    const solutionBox = document.getElementById('solution-box');
    const solutionText = document.getElementById('solution-text');
    
    // Insights Content Mapping
    const lensData = {
        'normal': {
            insight: "Normal Mode follows the WCAG 2.2 POUR principles (Perceivable, Operable, Understandable, Robust). This is how every student should experience your course content.",
            solution: "By default, this page uses semantic HTML and high contrast. For example, the course image includes descriptive Alt Text ('Students in an inclusive learning space...') to ensure screen reader users aren't left behind."
        },
        'low-vision': {
            insight: "Low vision affects millions of students. Standard text can become a blur, making navigation impossible without magnification or screen readers.",
            solution: "Ensure high contrast (4.5:1 ratio), use legible font sizes (min 12pt/16px), and support browser zooming without breaking the layout."
        },
        'dyslexia': {
            insight: "Reading is not just about decoding letters. For those with dyslexia, letters can mirror, swap, or drift across the page, making 'simple' tasks exhausting.",
            solution: "Avoid serif fonts (like Times New Roman) which have 'tails' that confuse the eye. Use 1.5-2.0 line spacing and high-contrast but off-white backgrounds."
        },
        'color-blind': {
            insight: "Students with Protanopia or Deuteranopia may not see red or green. If color is the only way you convey information, they will miss critical alerts.",
            solution: "Never rely on color alone. Use icons, patterns, or clear labels (e.g., 'Warning: Late Submission') alongside color indicators."
        },
        'adhd': {
            insight: "Sensory overload is a significant barrier. 'Busy' layouts with jumping elements or lack of white space can trigger distraction and cognitive fatigue.",
            solution: "Minimize visual noise. Use consistent heading structures, bullet points for readability, and clear 'Call to Action' buttons."
        },
        'tunnel-vision': {
            insight: "Peripheral vision loss means a student might only see 5% of the screen at a time. They might miss the 'Submit' button or important sidebar updates.",
            solution: "Place essential interactive elements in predictable, central locations. Use redundant 'Next/Back' buttons to guide a student through a flow."
        },
        'low-contrast': {
            insight: "Low contrast is one of the most common accessibility failures. For students with cataract or in bright environments, thin gray text vanishes.",
            solution: "Always test your color pairings. Dark green on white is excellent, but light gray on white fails WCAG AA standards."
        },
        'motor-tremor': {
            insight: "Motor tremors make precise clicking difficult. Small links and buttons become frustrating moving targets, leading to student anxiety.",
            solution: "Design large click targets (min 44x44px), provide generous space between elements, and ensure full keyboard navigability."
        }
    };

    let dyslexiaInterval = null;
    let adhdInterval = null;
    let motorActive = false;
    let fakeCursor = null;

    // --- Core Toggling Logic ---
    lensButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const lensId = btn.getAttribute('data-lens');
            const isActive = btn.classList.contains('active');

            resetAllLenses();

            if (!isActive) {
                btn.classList.add('active');
                activateLens(lensId);
            } else {
                // If clicking an active lens, fall back to normal
                document.getElementById('lens-normal').classList.add('active');
                activateLens('normal');
            }
        });
    });

    function resetAllLenses() {
        // Clear active states on buttons
        lensButtons.forEach(b => b.classList.remove('active'));
        
        // Remove all simulation classes from container
        appContainer.className = ''; 
        simulationStage.className = '';
        document.body.classList.remove('motor-active', 'dyslexia-active', 'adhd-active', 'tunnel-vision-active', 'low-vision-active', 'low-contrast-active', 'color-blind-active');
        
        // Stop all timers
        if (dyslexiaInterval) {
            clearInterval(dyslexiaInterval);
            dyslexiaInterval = null;
        }
        if (adhdInterval) {
            clearInterval(adhdInterval);
            adhdInterval = null;
        }
        
        // Clean up DOM artifacts
        document.querySelectorAll('.adhd-distraction').forEach(el => el.remove());
        if (fakeCursor) fakeCursor.style.display = 'none';
        
        stopMotorSimulation();
        resetDyslexiaText();
    }

    function activateLens(id) {
        appContainer.classList.add(`${id}-active`);
        
        const solutionHeader = document.getElementById('solution-header');
        if (id === 'normal' && solutionHeader) {
            solutionHeader.innerText = "Key Standards:";
        } else if (solutionHeader) {
            solutionHeader.innerText = "The Fix:";
        }

        insightText.innerText = lensData[id].insight;
        solutionText.innerText = lensData[id].solution;
        solutionBox.classList.remove('hidden');

        if (id === 'dyslexia') startComplexDyslexia();
        if (id === 'adhd') startADHDSimulation();
        if (id === 'motor-tremor') startMotorSimulation();
    }

    // --- Lens 2: Enhanced Dyslexia Simulation ---
    function startComplexDyslexia() {
        prepareDyslexiaText();
        dyslexiaInterval = setInterval(() => {
            const spans = document.querySelectorAll('.dyslexia-char');
            spans.forEach(span => {
                const rand = Math.random();
                
                // Character Jitter
                if (rand > 0.96) {
                    const x = (Math.random() - 0.5) * 3;
                    const y = (Math.random() - 0.5) * 2;
                    span.style.transform = `translate(${x}px, ${y}px)`;
                }

                // Character Mirroring (Flipping b, d, p, q)
                if (rand > 0.99) {
                    const char = span.innerText.toLowerCase();
                    if (['b', 'd', 'p', 'q'].includes(char)) {
                        span.classList.toggle('flipped');
                    }
                }
                
                // Random Word Swaps (Simulation)
                if (rand > 0.995 && span.nextElementSibling && span.nextElementSibling.innerText !== ' ') {
                    const temp = span.innerText;
                    span.innerText = span.nextElementSibling.innerText;
                    span.nextElementSibling.innerText = temp;
                }
            });
        }, 100);
    }

    // --- Lens 5: ADHD Sensory Overload ---
    function startADHDSimulation() {
        adhdInterval = setInterval(() => {
            if (document.querySelectorAll('.adhd-distraction').length > 15) return;
            
            const dot = document.createElement('div');
            dot.className = 'adhd-distraction';
            const rect = simulationStage.getBoundingClientRect();
            dot.style.left = Math.random() * rect.width + 'px';
            dot.style.top = Math.random() * rect.height + 'px';
            simulationStage.appendChild(dot);
            
            setTimeout(() => dot.remove(), 2000);
        }, 300);
    }

    function prepareDyslexiaText() {
        const paragraphs = document.querySelectorAll('#page-content p, #page-content strong, #page-content h2, #page-content h3, #page-content td, .course-title, .d2l-nav a');
        paragraphs.forEach(p => {
            if (!p.hasAttribute('data-original')) {
                p.setAttribute('data-original', p.innerText);
            }
            const text = p.innerText;
            p.innerHTML = text.split('').map(char => {
                if (char === ' ') return ' ';
                return `<span class="dyslexia-char">${char}</span>`;
            }).join('');
        });
    }

    function resetDyslexiaText() {
        const paragraphs = document.querySelectorAll('#page-content p, #page-content strong, #page-content h2, #page-content h3, #page-content td, .course-title, .d2l-nav a');
        paragraphs.forEach(p => {
            if (p.hasAttribute('data-original')) {
                p.innerHTML = p.getAttribute('data-original');
            }
        });
    }

    // --- Lens 4: Motor Tremor Simulation ---
    function startMotorSimulation() {
        motorActive = true;
        document.body.classList.add('motor-active');
        
        if (!fakeCursor) {
            fakeCursor = document.createElement('div');
            fakeCursor.id = 'fake-cursor';
            document.body.appendChild(fakeCursor);
        }
        fakeCursor.style.display = 'block';

        window.addEventListener('mousemove', motorMoveHandler);
    }

    function stopMotorSimulation() {
        motorActive = false;
        document.body.classList.remove('motor-active');
        if (fakeCursor) fakeCursor.style.display = 'none';
        window.removeEventListener('mousemove', motorMoveHandler);
    }

    function motorMoveHandler(e) {
        if (!motorActive) return;
        
        // Jitter math
        const jitterX = (Math.random() - 0.5) * 15;
        const jitterY = (Math.random() - 0.5) * 15;
        
        fakeCursor.style.left = (e.clientX + jitterX) + 'px';
        fakeCursor.style.top = (e.clientY + jitterY) + 'px';
    }

    // --- Accessibility Inspector (Alt Text Visualization) ---
    const demoImg = document.querySelector('.demo-img');
    const showAltBtn = document.getElementById('show-alt-btn');
    
    if (showAltBtn) {
        showAltBtn.addEventListener('click', (e) => {
            const altText = demoImg.getAttribute('alt');
            showMetadataTooltip(`[ALT TEXT]: "${altText}"`, e.clientX, e.clientY);
        });
    }

    function showMetadataTooltip(text, x, y) {
        // Remove existing tooltips
        document.querySelectorAll('.metadata-tooltip').forEach(t => t.remove());

        const tooltip = document.createElement('div');
        tooltip.className = 'metadata-tooltip';
        tooltip.innerHTML = text;
        
        // Position intelligently
        tooltip.style.left = (x + 10) + 'px';
        tooltip.style.top = (y + 10) + 'px';

        document.body.appendChild(tooltip);

        // Auto-remove after 5 seconds
        setTimeout(() => {
            if (tooltip) {
                tooltip.style.opacity = '0';
                tooltip.style.transform = 'translateY(-10px)';
                tooltip.style.transition = 'all 0.5s ease';
                setTimeout(() => tooltip.remove(), 500);
            }
        }, 5000);
    }

    // Initialize with Normal Lens
    activateLens('normal');
});
