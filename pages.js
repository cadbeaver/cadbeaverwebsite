// Shared lightweight UI & Modal logic for Cadbeaver sub-pages
(function () {
    const contactModal = document.getElementById('contactModal');

    window.openContactModal = function (preselectedService) {
        if (!contactModal) return;
        if (preselectedService) {
            const selectEl = document.getElementById('custService');
            if (selectEl) selectEl.value = preselectedService;
        }
        contactModal.classList.add('active');
        document.body.style.overflow = 'hidden';
    };

    window.closeContactModal = function () {
        if (!contactModal) return;
        contactModal.classList.remove('active');
        document.body.style.overflow = '';
    };

    if (contactModal) {
        contactModal.addEventListener('click', (e) => {
            if (e.target === contactModal) {
                window.closeContactModal();
            }
        });
    }

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && contactModal && contactModal.classList.contains('active')) {
            window.closeContactModal();
        }
    });

    window.handleQuoteSubmit = function (e) {
        e.preventDefault();
        const name = document.getElementById('custName').value;
        const contact = document.getElementById('custContact').value;
        const service = document.getElementById('custService').value;
        const msg = document.getElementById('custMsg').value;

        const subject = encodeURIComponent(`Engineering Inquiry: ${service} from ${name}`);
        const body = encodeURIComponent(
            `Hello Cadbeaver Team,\n\n` +
            `New consultation/quote request:\n` +
            `• Name/Company: ${name}\n` +
            `• Contact Info: ${contact}\n` +
            `• Selected Service: ${service}\n\n` +
            `Details / Scope:\n${msg}\n\n` +
            `Regards,\n${name}`
        );

        window.location.href = `mailto:hello@cadbeaver.com?subject=${subject}&body=${body}`;
        window.closeContactModal();
    };

    // Smooth scroll reveal for sub-page cards
    const revealEls = document.querySelectorAll('.mnc-reveal');
    if ('IntersectionObserver' in window && revealEls.length > 0) {
        const obs = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('is-visible');
                    obs.unobserve(entry.target);
                }
            });
        }, { threshold: 0.08, rootMargin: '0px 0px -10px 0px' });
        revealEls.forEach((el) => obs.observe(el));
    } else {
        revealEls.forEach((el) => el.classList.add('is-visible'));
    }
})();
