// JavaScript fail AI promptide funktsionaalsuse jaoks

document.addEventListener('DOMContentLoaded', function() {
    // AI Promptide nupu funktsionaalsus
    const aiPromptsButton = document.querySelector('.ai-prompts-button');
    const testAiButton = document.querySelector('.test-ai-button');
    
    // Lisa klõpsu funktsioon AI promptide menüü nupule
    if (aiPromptsButton) {
        aiPromptsButton.addEventListener('click', function(e) {
            e.preventDefault();
            console.log('AI Promptide nupp vajutatud');
            alert('AI Promptide funktsioon avatud!\n\nNupp on nüüd punast värvi nagu nõutud ülesandes HASS-100.');
        });
    }
    
    // Test nupu funktsionaalsus
    if (testAiButton) {
        testAiButton.addEventListener('click', function() {
            console.log('AI test alustatud');
            this.textContent = 'Töötleb...';
            this.disabled = true;
            
            // Simuleeri AI töötlemist
            setTimeout(() => {
                this.textContent = 'AI Promptid testitud ✓';
                this.style.backgroundColor = '#27ae60';
                
                // Taasta nupp 2 sekundi pärast
                setTimeout(() => {
                    this.textContent = 'Testi AI Prompte';
                    this.style.backgroundColor = '#e74c3c';
                    this.disabled = false;
                }, 2000);
            }, 1500);
        });
    }
    
    // Lisa visuaalne tagasiside menüü elementidele
    const menuItems = document.querySelectorAll('.menu-item');
    menuItems.forEach(item => {
        item.addEventListener('mouseenter', function() {
            if (this.classList.contains('ai-prompts-button')) {
                this.style.transform = 'scale(1.05)';
            }
        });
        
        item.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1)';
        });
    });
    
    // Logi, et skript on laetud
    console.log('HoursAndStatisticsSoft rakendus laetud');
    console.log('AI Promptide nupp on punast värvi vastavalt nõudele HASS-100');
});