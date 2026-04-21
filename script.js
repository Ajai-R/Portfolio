/* script.js */

document.addEventListener("DOMContentLoaded", () => {
    
    // ----------------------------------------------------
    // Section Fade-In on Scroll
    // ----------------------------------------------------
    const fadeElements = document.querySelectorAll('.fade-in');
    
    // Trigger when 10% of the element is visible in the viewport
    const observer = new IntersectionObserver((entries, obs) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                // Unobserve once animated to keep it visible
                obs.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.10
    });

    fadeElements.forEach(el => observer.observe(el));

    // ----------------------------------------------------
    // Project Read More Toggle
    // ----------------------------------------------------
    const readMoreBtns = document.querySelectorAll('.btn-readmore');
    readMoreBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const content = this.nextElementSibling;
            if (content.classList.contains('active')) {
                content.classList.remove('active');
                this.innerHTML = 'Read Deep Dive &darr;';
            } else {
                content.classList.add('active');
                this.innerHTML = 'Collapse &uarr;';
            }
        });
    });

    // ----------------------------------------------------
    // DP Zoom Modal (WhatsApp Style) Logic
    // ----------------------------------------------------
    const dpTrigger = document.getElementById('dpTrigger');
    const dpModal = document.getElementById('dpModal');
    const modalDP = document.getElementById('modalDP');
    const closeModal = document.querySelector('.close-modal');

    if (dpTrigger && dpModal && modalDP) {
        
        // Open modal
        dpTrigger.addEventListener('click', function() {
            dpModal.style.display = 'flex';
            
            // Clone the content of the DP container
            modalDP.innerHTML = dpTrigger.innerHTML;
        });

        // Close via 'X' button
        closeModal.addEventListener('click', () => {
            dpModal.style.display = 'none';
            modalDP.innerHTML = ''; // Keep the DOM clean 
        });

        // Close by clicking outside the image boundaries (overlay)
        dpModal.addEventListener('click', (e) => {
            // Only close if clicking the background or modal container, not exactly on the photo
            if (e.target === dpModal || e.target.classList.contains('close-modal') || e.target.classList.contains('modal-content')) {
                dpModal.style.display = 'none';
                modalDP.innerHTML = '';
            }
        });

        // Close on 'Escape' key stroke
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && dpModal.style.display === 'flex') {
                dpModal.style.display = 'none';
                modalDP.innerHTML = '';
            }
        });
    }

});
