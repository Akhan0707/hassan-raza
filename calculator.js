// Travel Budget Calculator
document.addEventListener('DOMContentLoaded', function() {
    const calculateBtn = document.getElementById('calculateBtn');
    const resultSection = document.getElementById('resultSection');
    const resultsContent = document.getElementById('resultsContent');
    const resultsPlaceholder = document.getElementById('resultsPlaceholder');
    
    if (calculateBtn) {
        calculateBtn.addEventListener('click', calculateBudget);
    }
    
    // Destination base prices (per person per day)
    const destinationRates = {
        'bali': { base: 120, accommodation: 80, activities: 50 },
        'paris': { base: 180, accommodation: 150, activities: 80 },
        'tokyo': { base: 160, accommodation: 120, activities: 70 },
        'default': { base: 140, accommodation: 100, activities: 60 }
    };
    
    // Style multipliers
    const styleMultipliers = {
        'budget': { accommodation: 0.8, daily: 0.7, activities: 0.6 },
        'standard': { accommodation: 1.0, daily: 1.0, activities: 1.0 },
        'luxury': { accommodation: 2.0, daily: 1.5, activities: 1.8 }
    };
    
    function calculateBudget() {
        // Get form values
        const destinationInput = document.getElementById('destination').value.toLowerCase().trim();
        const travelers = parseInt(document.getElementById('travelers').value);
        const days = parseInt(document.getElementById('days').value);
        const style = document.getElementById('style').value;
        
        // Validate inputs
        if (!destinationInput || isNaN(travelers) || travelers < 1 || isNaN(days) || days < 1) {
            alert('Please fill in all fields correctly.');
            return;
        }
        
        // Determine destination
        let destination = 'default';
        if (destinationInput.includes('bali')) destination = 'bali';
        else if (destinationInput.includes('paris') || destinationInput.includes('france')) destination = 'paris';
        else if (destinationInput.includes('tokyo') || destinationInput.includes('japan')) destination = 'tokyo';
        
        const rates = destinationRates[destination];
        const multipliers = styleMultipliers[style];
        
        // Calculate costs
        const accommodationCost = rates.accommodation * multipliers.accommodation * days * travelers;
        const dailyCost = rates.base * multipliers.daily * days * travelers;
        const activitiesCost = rates.activities * multipliers.activities * days * travelers;
        
        const totalCost = accommodationCost + dailyCost + activitiesCost;
        const perPersonCost = totalCost / travelers;
        
        // Format currency
        const formatter = new Intl.NumberFormat('en-US', {
            style: 'currency',
            currency: 'USD',
            minimumFractionDigits: 0,
            maximumFractionDigits: 0
        });
        
        // Update UI
        resultsPlaceholder.style.display = 'none';
        resultsContent.style.display = 'block';
        
        // Add animation
        resultsContent.classList.add('fade-in');
        
        // Update results
        document.getElementById('tripSummary').textContent = 
            `Trip to ${destinationInput.charAt(0).toUpperCase() + destinationInput.slice(1)} for ${travelers} traveler${travelers > 1 ? 's' : ''} for ${days} day${days > 1 ? 's' : ''}`;
        
        document.getElementById('totalCost').textContent = formatter.format(totalCost);
        document.getElementById('accommodationCost').textContent = formatter.format(accommodationCost);
        document.getElementById('dailyCost').textContent = formatter.format(dailyCost);
        document.getElementById('activitiesCost').textContent = formatter.format(activitiesCost);
        document.getElementById('finalTotal').textContent = formatter.format(totalCost);
        
        // Animate the total cost
        animateCounter('totalCost', 0, totalCost, 1000);
        
        // Scroll to results
        resultSection.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
    
    // Counter animation
    function animateCounter(elementId, start, end, duration) {
        const element = document.getElementById(elementId);
        if (!element) return;
        
        const range = end - start;
        const startTime = performance.now();
        const formatter = new Intl.NumberFormat('en-US', {
            style: 'currency',
            currency: 'USD',
            minimumFractionDigits: 0,
            maximumFractionDigits: 0
        });
        
        function updateCounter(currentTime) {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const currentValue = start + (range * progress);
            
            element.textContent = formatter.format(Math.round(currentValue));
            
            if (progress < 1) {
                requestAnimationFrame(updateCounter);
            }
        }
        
        requestAnimationFrame(updateCounter);
    }
    
    // Pre-fill destination from URL parameter
    const urlParams = new URLSearchParams(window.location.search);
    const presetDest = urlParams.get('dest');
    if (presetDest && document.getElementById('destination')) {
        const destinationMap = {
            'nordic': 'Northern Europe',
            'asia': 'Southeast Asia',
            'bali': 'Bali, Indonesia',
            'paris': 'Paris, France',
            'tokyo': 'Tokyo, Japan'
        };
        
        if (destinationMap[presetDest]) {
            document.getElementById('destination').value = destinationMap[presetDest];
        }
    }
});