document.addEventListener('DOMContentLoaded', () => {

    const menuToggle = document.getElementById('menuToggle');
    const mainNav = document.getElementById('mainNav');
    if (menuToggle && mainNav) {
        menuToggle.addEventListener('click', () => {
            mainNav.classList.toggle('open');
        });
    }


    const scrollTopBtn = document.getElementById('scrollTopBtn');
    if (scrollTopBtn) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 260) {
                scrollTopBtn.classList.add('visible');
            } else {
                scrollTopBtn.classList.remove('visible');
            }
        });

        scrollTopBtn.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }


    const slides = document.querySelectorAll('.slide');
    const prevBtn = document.getElementById('prevSlide');
    const nextBtn = document.getElementById('nextSlide');
    const dotsContainer = document.getElementById('sliderDots');

    if (slides.length > 0 && dotsContainer) {
        let currentSlide = 0;

        slides.forEach((_, idx) => {
            const dot = document.createElement('button');
            dot.className = idx === 0 ? 'dot active' : 'dot';
            dot.setAttribute('aria-label', `Go to slide ${idx + 1}`);
            dot.addEventListener('click', () => goToSlide(idx));
            dotsContainer.appendChild(dot);
        });

        const dots = document.querySelectorAll('.dot');

        function goToSlide(index) {
            slides[currentSlide].classList.remove('active');
            dots[currentSlide].classList.remove('active');
            currentSlide = (index + slides.length) % slides.length;
            slides[currentSlide].classList.add('active');
            dots[currentSlide].classList.add('active');
        }

        if (prevBtn) prevBtn.addEventListener('click', () => goToSlide(currentSlide - 1));
        if (nextBtn) nextBtn.addEventListener('click', () => goToSlide(currentSlide + 1));

        setInterval(() => goToSlide(currentSlide + 1), 5000);
    }


    const regionFilter = document.getElementById('regionFilter');
    const typeFilter = document.getElementById('typeFilter');
    const priceRange = document.getElementById('priceRange');
    const priceValue = document.getElementById('priceValue');
    const destCards = document.querySelectorAll('.dest-card');
    const noResultsMsg = document.getElementById('noResultsMsg');

    function filterDestinations() {
        if (!regionFilter || !priceRange) return;
        const selectedRegion = regionFilter.value;
        const selectedType = typeFilter ? typeFilter.value : 'all';
        const maxPrice = Number(priceRange.value);

        if (priceValue) {
            priceValue.textContent = `BDT ${maxPrice.toLocaleString()}`;
        }

        let visibleCount = 0;
        destCards.forEach((card) => {
            const cardRegion = card.dataset.region;
            const cardType = card.dataset.type;
            const cardPrice = Number(card.dataset.price);

            const matchRegion = selectedRegion === 'all' || cardRegion === selectedRegion;
            const matchType = selectedType === 'all' || cardType === selectedType;
            const matchPrice = cardPrice <= maxPrice;

            if (matchRegion && matchType && matchPrice) {
                card.classList.remove('hidden');
                visibleCount++;
            } else {
                card.classList.add('hidden');
            }
        });

        if (noResultsMsg) {
            noResultsMsg.classList.toggle('hidden', visibleCount > 0);
        }
    }

    if (regionFilter && priceRange) {
        regionFilter.addEventListener('change', filterDestinations);
        if (typeFilter) typeFilter.addEventListener('change', filterDestinations);
        priceRange.addEventListener('input', filterDestinations);
    }


    const detailTitle = document.getElementById('detailTitle');
    if (detailTitle) {
        const params = new URLSearchParams(window.location.search);
        const place = params.get('place');
        const itineraries = {
            coxsbazar: {
                crumb: "Cox's Bazar Retreat",
                region: "Chattogram Division • 3 Days / 2 Nights",
                title: "Cox's Bazar & Marine Drive Coastal Retreat",
                desc: "Relax along the world's longest unbroken sandy beach, explore Himchari waterfall, and enjoy fresh seafood by Inani Beach.",
                price: "BDT 7,500",
                img: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1000&q=80",
                days: [
                    ["Day 1: Arrival & Laboni Beach Sunset", "Morning check-in at beachfront hotel, afternoon walk along Sugandha and Laboni points."],
                    ["Day 2: Himchari & Inani Coral Beach", "Scenic open-jeep drive along Marine Drive to Himchari hills and Inani beach."],
                    ["Day 3: Burmese Market & Return", "Morning leisure by the sea, local handicraft shopping, and evening coach to Dhaka."]
                ]
            },
            sylhet: {
                crumb: "Sylhet & Srimangal",
                region: "Sylhet Division • 2 Days / 1 Night",
                title: "Sylhet Tea Gardens & Ratargul Swamp Expedition",
                desc: "Wander through emerald tea estates in Srimangal, spot rare primates in Lawachara, and glide by boat inside Ratargul freshwater swamp forest.",
                price: "BDT 6,500",
                img: "https://images.unsplash.com/photo-1589308078059-be1415eab4c3?auto=format&fit=crop&w=1000&q=80",
                days: [
                    ["Day 1: Lawachara Rainforest & Tea Estates", "Trek through Lawachara National Park, visit Madhabpur Lake, and taste 7-layer tea."],
                    ["Day 2: Ratargul Swamp Forest & Jaflong", "Country boat tour inside Ratargul submerged trees and afternoon visit to Jaflong stone river."]
                ]
            },
            bandarban: {
                crumb: "Bandarban Cloud Trail",
                region: "Chittagong Hill Tracts • 3 Days / 2 Nights",
                title: "Bandarban Cloud & Peak Expedition",
                desc: "Touch the clouds at Nilgiri, hike to serene Boga Lake, and experience indigenous Marma and Bawm hospitality in the hills.",
                price: "BDT 8,500",
                img: "https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=1000&q=80",
                days: [
                    ["Day 1: Nilachal Sunset & Meghla", "Arrive in Bandarban town, check in to hill resort, and watch sunset from Nilachal peak."],
                    ["Day 2: Chimbuk Peak & Nilgiri Cloud View", "Full-day Chander Gari jeep expedition to Chimbuk and Nilgiri viewpoints."],
                    ["Day 3: Golden Temple & Return", "Visit Buddha Dhatu Jadi temple and depart for Dhaka."]
                ]
            }
        };

        if (place && itineraries[place]) {
            const data = itineraries[place];
            document.getElementById('detailCrumb').textContent = data.crumb;
            document.getElementById('detailRegion').textContent = data.region;
            detailTitle.textContent = data.title;
            document.getElementById('detailDesc').textContent = data.desc;
            document.getElementById('detailPrice').innerHTML = `${data.price} <small>/ person</small>`;
            document.getElementById('detailImg').src = data.img;

            const listEl = document.getElementById('itineraryList');
            listEl.innerHTML = data.days
                .map(([dayTitle, dayText]) => `<div class="glass-subcard"><h3>${dayTitle}</h3><p>${dayText}</p></div>`)
                .join('');
        }
    }


    const bookingForm = document.getElementById('bookingForm');
    const destinationSelect = document.getElementById('destination');
    const travelersInput = document.getElementById('travelers');
    const addonChecks = document.querySelectorAll('.addon-check');

    function updateCostEstimate() {
        if (!destinationSelect || !travelersInput) return;
        const pkgPrice = Number(destinationSelect.value) || 0;
        const count = Math.max(1, Number(travelersInput.value) || 1);

        let addonPerPerson = 0;
        addonChecks.forEach((chk) => {
            if (chk.checked) addonPerPerson += Number(chk.value);
        });

        const baseTotal = pkgPrice * count;
        const addonsTotal = addonPerPerson * count;
        const subtotal = baseTotal + addonsTotal;
        const discount = count >= 5 ? Math.round(subtotal * 0.1) : 0;
        const finalAmount = subtotal - discount;

        document.getElementById('baseCost').textContent = `BDT ${baseTotal.toLocaleString()}`;
        document.getElementById('addonCost').textContent = `BDT ${addonsTotal.toLocaleString()}`;
        document.getElementById('subTotal').textContent = `BDT ${subtotal.toLocaleString()}`;
        document.getElementById('discountAmount').textContent = `- BDT ${discount.toLocaleString()}`;
        document.getElementById('finalTotal').textContent = `BDT ${finalAmount.toLocaleString()}`;
    }

    if (bookingForm) {
        destinationSelect.addEventListener('change', updateCostEstimate);
        travelersInput.addEventListener('input', updateCostEstimate);
        addonChecks.forEach((chk) => chk.addEventListener('change', updateCostEstimate));
        updateCostEstimate();

        bookingForm.addEventListener('reset', () => {
            setTimeout(updateCostEstimate, 10);
            document.getElementById('bookingSuccess').classList.add('hidden');
        });

        bookingForm.addEventListener('submit', (e) => {
            e.preventDefault();
            let isValid = true;

            const fullName = document.getElementById('fullName').value.trim();
            const email = document.getElementById('email').value.trim();
            const phone = document.getElementById('phone').value.trim();
            const travelDate = document.getElementById('travelDate').value;
            const travelers = Number(travelersInput.value);

            document.getElementById('nameError').textContent = '';
            document.getElementById('emailError').textContent = '';
            document.getElementById('phoneError').textContent = '';
            document.getElementById('dateError').textContent = '';
            document.getElementById('travelerError').textContent = '';

            if (fullName.length < 3) {
                document.getElementById('nameError').textContent = 'Please enter your full name (at least 3 characters).';
                isValid = false;
            }

            if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
                document.getElementById('emailError').textContent = 'Please enter a valid email address.';
                isValid = false;
            }

            if (!/^[0-9+\-\s]{8,16}$/.test(phone)) {
                document.getElementById('phoneError').textContent = 'Please enter a valid phone number.';
                isValid = false;
            }

            const today = new Date();
            today.setHours(0, 0, 0, 0);
            const chosenDate = travelDate ? new Date(travelDate) : null;

            if (!chosenDate || chosenDate < today) {
                document.getElementById('dateError').textContent = 'Travel date cannot be in the past. Please select today or a future date.';
                isValid = false;
            }

            if (travelers < 1 || isNaN(travelers)) {
                document.getElementById('travelerError').textContent = 'At least 1 traveler is required.';
                isValid = false;
            }

            if (isValid) {
                const banner = document.getElementById('bookingSuccess');
                banner.textContent = `Thank you, ${fullName}! Your booking request for ${travelDate} (${travelers} traveler(s)) has been submitted.`;
                banner.classList.remove('hidden');
            }
        });
    }


    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            let valid = true;

            const cName = document.getElementById('contactName').value.trim();
            const cEmail = document.getElementById('contactEmail').value.trim();
            const cSubject = document.getElementById('contactSubject').value.trim();
            const cMessage = document.getElementById('contactMessage').value.trim();

            document.getElementById('cNameError').textContent = '';
            document.getElementById('cEmailError').textContent = '';
            document.getElementById('cSubjectError').textContent = '';
            document.getElementById('cMessageError').textContent = '';

            if (cName.length < 2) {
                document.getElementById('cNameError').textContent = 'Please enter your name.';
                valid = false;
            }
            if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cEmail)) {
                document.getElementById('cEmailError').textContent = 'Please enter a valid email address.';
                valid = false;
            }
            if (cSubject.length < 3) {
                document.getElementById('cSubjectError').textContent = 'Please provide a short subject.';
                valid = false;
            }
            if (cMessage.length < 10) {
                document.getElementById('cMessageError').textContent = 'Message must be at least 10 characters long.';
                valid = false;
            }

            if (valid) {
                const successBox = document.getElementById('contactSuccess');
                successBox.textContent = `Thanks ${cName}! Your inquiry regarding "${cSubject}" has been sent to our Dhaka team.`;
                successBox.classList.remove('hidden');
                contactForm.reset();
            }
        });
    }


    const accordionHeaders = document.querySelectorAll('.accordion-header');
    accordionHeaders.forEach((header) => {
        header.addEventListener('click', () => {
            const item = header.parentElement;
            const isOpen = item.classList.contains('open');

            document.querySelectorAll('.accordion-item').forEach((el) => {
                el.classList.remove('open');
                el.querySelector('.accordion-header').setAttribute('aria-expanded', 'false');
                el.querySelector('.acc-icon').textContent = '+';
            });

            if (!isOpen) {
                item.classList.add('open');
                header.setAttribute('aria-expanded', 'true');
                header.querySelector('.acc-icon').textContent = '−';
            }
        });
    });
});