// Salary Calculator JavaScript
class SalaryCalculator {
    constructor() {
        this.initializeElements();
        this.bindEvents();
        this.calculate();
    }

    initializeElements() {
        this.salaryInput = document.getElementById('salary-input');
        this.hoursInput = document.getElementById('hours-input');
        this.weeksInput = document.getElementById('weeks-input');
        this.calculateBtn = document.getElementById('calculate-btn');
        
        // Hourly tab elements
        this.hourlyInput = document.getElementById('hourly-input');
        this.hourlyHoursInput = document.getElementById('hourly-hours-input');
        this.hourlyWeeksInput = document.getElementById('hourly-weeks-input');
        
        // Tab elements
        this.tabBtns = document.querySelectorAll('.tab-btn');
        this.tabContents = document.querySelectorAll('.tab-content');
        
        // Result elements
        this.hourlyRate = document.getElementById('hourly-rate');
        this.dailyRate = document.getElementById('daily-rate');
        this.weeklyRate = document.getElementById('weekly-rate');
        this.monthlyRate = document.getElementById('monthly-rate');
        
        // Projection elements
        this.fiveYears = document.getElementById('five-years');
        this.tenYears = document.getElementById('ten-years');
        this.twentyYears = document.getElementById('twenty-years');
        this.thirtyYears = document.getElementById('thirty-years');
    }

    bindEvents() {
        this.calculateBtn.addEventListener('click', () => this.calculate());
        
        // Auto-calculate on input change with validation
        [this.salaryInput, this.hoursInput, this.weeksInput, this.hourlyInput, this.hourlyHoursInput, this.hourlyWeeksInput].forEach(input => {
            input.addEventListener('input', () => {
                this.validateInput(input);
                this.calculate();
            });
        });

        // Tab switching
        this.tabBtns.forEach(btn => {
            btn.addEventListener('click', () => this.switchTab(btn.dataset.tab));
        });

        // Add keyboard shortcuts
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') {
                this.calculate();
            }
        });
    }

    validateInput(input) {
        const value = parseFloat(input.value);
        const max = parseFloat(input.max);
        const min = parseFloat(input.min);

        // Remove any existing error styling
        input.classList.remove('input-error');

        // Check if value exceeds maximum
        if (value > max) {
            input.value = max;
            input.classList.add('input-error');
            this.showValidationMessage(input, `Maximum value is ${this.formatValidationValue(max, input.id)}`);
        }

        // Check if value is below minimum
        if (value < min) {
            input.value = min;
            input.classList.add('input-error');
            this.showValidationMessage(input, `Minimum value is ${this.formatValidationValue(min, input.id)}`);
        }

        // Check for negative values
        if (value < 0) {
            input.value = 0;
            input.classList.add('input-error');
            this.showValidationMessage(input, 'Value cannot be negative');
        }
    }

    formatValidationValue(value, inputId) {
        // Format currency for salary and hourly inputs
        if (inputId.includes('salary') || inputId.includes('hourly')) {
            return this.formatCurrency(value);
        }
        // Return plain number for hours and weeks
        return value.toString();
    }

    showValidationMessage(input, message) {
        // Remove any existing validation message
        const existingMessage = input.parentNode.querySelector('.validation-message');
        if (existingMessage) {
            existingMessage.remove();
        }

        // Create and show new validation message
        const messageElement = document.createElement('div');
        messageElement.className = 'validation-message';
        messageElement.textContent = message;
        input.parentNode.appendChild(messageElement);

        // Remove message after 3 seconds
        setTimeout(() => {
            if (messageElement.parentNode) {
                messageElement.remove();
            }
            input.classList.remove('input-error');
        }, 3000);
    }

    switchTab(tabName) {
        // Update tab buttons
        this.tabBtns.forEach(btn => {
            btn.classList.toggle('active', btn.dataset.tab === tabName);
        });

        // Update tab content
        this.tabContents.forEach(content => {
            content.classList.toggle('active', content.id === `${tabName}-tab`);
        });

        // Recalculate when switching tabs
        this.calculate();
    }

    calculate() {
        // Determine which tab is active
        const activeTab = document.querySelector('.tab-btn.active').dataset.tab;
        
        let annualSalary, hoursPerWeek, weeksPerYear;

        if (activeTab === 'annual') {
            annualSalary = parseFloat(this.salaryInput.value) || 0;
            hoursPerWeek = parseFloat(this.hoursInput.value) || 40;
            weeksPerYear = parseFloat(this.weeksInput.value) || 52;
        } else {
            // Calculate annual salary from hourly rate
            const hourlyRate = parseFloat(this.hourlyInput.value) || 0;
            hoursPerWeek = parseFloat(this.hourlyHoursInput.value) || 40;
            weeksPerYear = parseFloat(this.hourlyWeeksInput.value) || 52;
            annualSalary = hourlyRate * hoursPerWeek * weeksPerYear;
        }

        if (annualSalary <= 0 || hoursPerWeek <= 0 || weeksPerYear <= 0) {
            return;
        }

        // Calculate rates
        const totalHoursPerYear = hoursPerWeek * weeksPerYear;
        const hourlyRate = annualSalary / totalHoursPerYear;
        const dailyRate = hourlyRate * 8; // Assuming 8-hour workday
        const weeklyRate = annualSalary / weeksPerYear;
        const monthlyRate = annualSalary / 12;

        // Update display values
        this.updateValue(this.hourlyRate, this.formatCurrency(hourlyRate));
        this.updateValue(this.dailyRate, this.formatCurrency(dailyRate));
        this.updateValue(this.weeklyRate, this.formatCurrency(weeklyRate));
        this.updateValue(this.monthlyRate, this.formatCurrency(monthlyRate));

        // Update projections
        this.updateValue(this.fiveYears, this.formatCurrency(annualSalary * 5));
        this.updateValue(this.tenYears, this.formatCurrency(annualSalary * 10));
        this.updateValue(this.twentyYears, this.formatCurrency(annualSalary * 20));
        this.updateValue(this.thirtyYears, this.formatCurrency(annualSalary * 30));
    }

    updateValue(element, value) {
        element.textContent = value;
        element.classList.add('updated');
        setTimeout(() => element.classList.remove('updated'), 300);
    }

    formatCurrency(amount) {
        return new Intl.NumberFormat('en-US', {
            style: 'currency',
            currency: 'USD',
            minimumFractionDigits: 2,
            maximumFractionDigits: 2
        }).format(amount);
    }

    // Utility methods
    addInsight(insight) {
        // Could be used to add dynamic insights based on calculations
        console.log('Insight:', insight);
    }
}

// Initialize the calculator when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new SalaryCalculator();
});

// Add some additional utility functions
const utils = {
    // Calculate compound interest (for future enhancements)
    compoundInterest: (principal, rate, time) => {
        return principal * Math.pow(1 + rate, time);
    },

    // Calculate inflation-adjusted salary
    inflationAdjusted: (salary, inflationRate, years) => {
        return salary * Math.pow(1 - inflationRate, years);
    },

    // Format large numbers
    formatLargeNumber: (num) => {
        if (num >= 1000000) {
            return (num / 1000000).toFixed(1) + 'M';
        } else if (num >= 1000) {
            return (num / 1000).toFixed(1) + 'K';
        }
        return num.toString();
    }
};

// Add smooth scrolling for better UX
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Add loading states
const addLoadingState = (button) => {
    button.disabled = true;
    button.textContent = 'Calculating...';
};

const removeLoadingState = (button) => {
    button.disabled = false;
    button.textContent = 'Calculate';
};
