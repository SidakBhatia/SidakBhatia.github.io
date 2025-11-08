const menuToggle = document.querySelector('#mobile-menu');
const menuLinks = document.querySelector('.navbar__menu');

if (menuToggle && menuLinks) {
    menuToggle.addEventListener('click', () => {
        const isExpanded = menuToggle.getAttribute('aria-expanded') === 'true';
        menuToggle.setAttribute('aria-expanded', String(!isExpanded));
        menuToggle.classList.toggle('is-active');
        menuLinks.classList.toggle('active');
    });

    menuLinks.querySelectorAll('a').forEach((link) => {
        link.addEventListener('click', () => {
            if (menuLinks.classList.contains('active')) {
                menuLinks.classList.remove('active');
                menuToggle.classList.remove('is-active');
                menuToggle.setAttribute('aria-expanded', 'false');
            }
        });
    });
}

const igRange = document.querySelector('#ig-range');
const igScore = document.querySelector('#ig-score');
const igGuidance = document.querySelector('#ig-guidance');
const igActionPrimary = document.querySelector('#ig-action-primary');
const igActionSecondary = document.querySelector('#ig-action-secondary');

if (igRange && igScore && igGuidance && igActionPrimary && igActionSecondary) {
    const ranges = [
        {
            min: 0,
            max: 3,
            label: 'Safe',
            guidance: 'Maintain defensible space and keep hydration lines ready. Share prevention tips with new residents.',
            actions: [
                'Log brush removal progress and flag any expanding hazard zones.',
                'Verify offline alert packs are downloaded for remote neighborhoods.'
            ]
        },
        {
            min: 4,
            max: 6,
            label: 'Moderate',
            guidance: 'Watch for advisories, refresh go-bag supplies, and share readiness tips with neighbors.',
            actions: [
                'Coordinate with local volunteers to inspect known hazard zones.',
                'Confirm you can receive offline alerts before heading into low-connectivity regions.'
            ]
        },
        {
            min: 7,
            max: 8,
            label: 'High',
            guidance: 'Bolster defensible space, clear gutters, and stage valuables indoors. Prep livestock relocation plans.',
            actions: [
                'Update shelter capacities and evacuation route status in the app.',
                'Check wind projections to prioritize alerting for downwind communities.'
            ]
        },
        {
            min: 9,
            max: 10,
            label: 'Extreme',
            guidance: 'Ignition likely or nearby fire detected. Initiate evacuation checklists and assist high-risk neighbors.',
            actions: [
                'Dispatch targeted alerts to users in projected path within the next two hours.',
                'Activate community volunteer network for door-to-door confirmation and transport.'
            ]
        }
    ];

    const updateIgIndex = (value) => {
        const numericValue = Number(value);
        const level = ranges.find((entry) => numericValue >= entry.min && numericValue <= entry.max) ?? ranges[0];

        igScore.textContent = `${numericValue} — ${level.label}`;
        igGuidance.textContent = level.guidance;
        igActionPrimary.textContent = level.actions[0];
        igActionSecondary.textContent = level.actions[1];
    };

    igRange.addEventListener('input', (event) => {
        updateIgIndex(event.target.value);
    });

    updateIgIndex(igRange.value);
}