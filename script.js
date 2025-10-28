// Simulated real-time data updates
class EnergyMonitor {
    constructor() {
        this.energyValue = 1247.94;
        this.voltage = 230.2;
        this.current = 5.42;
        this.power = 1.25;
        this.lastSyncSeconds = 0;
        
        this.init();
    }

    init() {
        // Update energy consumption every 3 seconds
        setInterval(() => this.updateEnergyConsumption(), 3000);
        
        // Update metrics every 2 seconds
        setInterval(() => this.updateMetrics(), 2000);
        
        // Update sync time every second
        setInterval(() => this.updateSyncTime(), 1000);
        
        // Animate LED indicators
        this.animateLEDs();
    }

    updateEnergyConsumption() {
        // Simulate gradual increase in energy consumption
        this.energyValue += Math.random() * 0.05;
        
        const energyElement = document.getElementById('energyValue');
        if (energyElement) {
            this.animateValue(energyElement, parseFloat(energyElement.textContent), this.energyValue, 1000);
        }
    }

    updateMetrics() {
        // Simulate slight variations in voltage, current, and power
        this.voltage = 230 + (Math.random() * 2 - 1);
        this.current = 5.0 + (Math.random() * 1);
        this.power = (this.voltage * this.current) / 1000;

        const voltageElement = document.getElementById('voltage');
        const currentElement = document.getElementById('current');
        const powerElement = document.getElementById('power');

        if (voltageElement) voltageElement.textContent = `${this.voltage.toFixed(2)}V`;
        if (currentElement) currentElement.textContent = `${this.current.toFixed(2)}A`;
        if (powerElement) powerElement.textContent = `${this.power.toFixed(2)}kW`;
    }

    updateSyncTime() {
        this.lastSyncSeconds++;
        const syncElement = document.getElementById('lastSync');
        
        if (syncElement) {
            if (this.lastSyncSeconds < 60) {
                syncElement.textContent = `${this.lastSyncSeconds} second${this.lastSyncSeconds !== 1 ? 's' : ''} ago`;
            } else {
                const minutes = Math.floor(this.lastSyncSeconds / 60);
                syncElement.textContent = `${minutes} minute${minutes !== 1 ? 's' : ''} ago`;
            }
        }

        // Reset sync time periodically
        if (this.lastSyncSeconds > 120) {
            this.lastSyncSeconds = 0;
        }
    }

    animateValue(element, start, end, duration) {
        const range = end - start;
        const increment = range / (duration / 16);
        let current = start;

        const timer = setInterval(() => {
            current += increment;
            
            if ((increment > 0 && current >= end) || (increment < 0 && current <= end)) {
                element.textContent = end.toFixed(2);
                clearInterval(timer);
            } else {
                element.textContent = current.toFixed(2);
            }
        }, 16);
    }

    animateLEDs() {
        // Add random blinking to LEDs for realism
        const leds = document.querySelectorAll('.led');
        
        leds.forEach((led, index) => {
            setInterval(() => {
                const shouldBlink = Math.random() > 0.7;
                if (shouldBlink) {
                    led.style.opacity = '0.3';
                    setTimeout(() => {
                        led.style.opacity = '1';
                    }, 100);
                }
            }, 1000 + index * 500);
        });
    }
}

// Initialize the monitor when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new EnergyMonitor();
    
    // Add smooth scroll behavior
    document.documentElement.style.scrollBehavior = 'smooth';
    
    // Add hover effects for interactive elements
    const cards = document.querySelectorAll('.info-card');
    cards.forEach(card => {
        card.addEventListener('mouseenter', () => {
            card.style.transform = 'translateY(-4px)';
        });
        
        card.addEventListener('mouseleave', () => {
            card.style.transform = 'translateY(0)';
        });
    });
});

// Handle window resize for responsive adjustments
window.addEventListener('resize', () => {
    // Adjust layout if needed
    const container = document.querySelector('.container');
    if (window.innerWidth < 768) {
        container.style.padding = '10px';
    } else {
        container.style.padding = '20px';
    }
});

// Export for potential module usage
if (typeof module !== 'undefined' && module.exports) {
    module.exports = EnergyMonitor;
}
