const API_URL = '/api';

async function loadCars() {
    try {
        const response = await fetch(`${API_URL}/cars`);
        return await response.json();
    } catch (error) {
        console.error('Error loading cars:', error);
        return [];
    }
}

async function renderCars() {
    const cars = await loadCars();
    const carsContainer = document.getElementById('carsContainer');
    if (!carsContainer) return;
    
    carsContainer.innerHTML = '';
    const carImages = [
        'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
        'https://images.unsplash.com/photo-1553440569-bcc63803a83d?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
        'https://images.unsplash.com/photo-1503376780353-7e6692767b70?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80'
    ];
    
    cars.forEach((car, index) => {
        const carCard = document.createElement('div');
        carCard.className = 'car-card';
        carCard.innerHTML = '<img src="' + carImages[index % 3] + '" alt="' + car.name + '"><div class="car-details"><div class="car-title"><h3>' + car.name + '</h3><span class="car-type">' + car.type + '</span></div><p class="car-features"><i class="fas fa-user"></i> 5 Seats • <i class="fas fa-gas-pump"></i> Petrol • <i class="fas fa-suitcase"></i> 3 Bags</p><div class="car-footer"><div class="price"><span class="amount">' + car.price + 'INR</span>/day</div><button class="btn-book">Book Now</button></div></div>';
        carsContainer.appendChild(carCard);
    });
    
    setupBookingButtons();
}

function setupSearchButton() {
    const searchBtn = document.querySelector('.btn-search');
    if (searchBtn) {
        searchBtn.addEventListener('click', async function(e) {
            e.preventDefault();
            let location = document.getElementById('pickupLocation').value.trim();
            if (location === 'Others') {
                location = document.getElementById('customLocation').value.trim();
            }
            const pickupDate = document.getElementById('pickupDate').value;
            const pickupHour = document.getElementById('pickupHour').value;
            const pickupMinute = document.getElementById('pickupMinute').value;
            const returnDate = document.getElementById('returnDate').value;
            
            // Allow searching without sign-in; booking still requires sign-in
            if (!location || !pickupDate || !pickupHour || !pickupMinute || !returnDate) {
                alert('Please fill in all fields: location, pick-up date, pick-up time, and return date.');
                return;
            }

            // At this point we consider the user provided required search criteria.
            console.log('Searching for cars in ' + location + ' from ' + pickupDate + ' ' + pickupHour + ':' + pickupMinute + ' to ' + returnDate);
            await renderCars();
            const carsSection = document.getElementById('cars');
            if (carsSection) {
                carsSection.style.display = 'block';
                carsSection.scrollIntoView({behavior: 'smooth'});
            }
        });
    }
}

function setupIntro() {
    const getStartedBtn = document.getElementById('getStartedBtn');
    const learnMoreBtn = document.getElementById('learnMoreBtn');
    
    if(getStartedBtn) {
        getStartedBtn.addEventListener('click', function(e) {
            e.preventDefault();
            const signInSection = document.getElementById('signInSection');
            const introSection = document.getElementById('introSection');
            const heroSection = document.getElementById('heroSection');
            if(signInSection) signInSection.style.display = 'flex';
            if(introSection) introSection.style.display = 'none';
            if(heroSection) heroSection.style.display = 'none';
            window.scrollTo(0, 0);
        });
    }
    
    if(learnMoreBtn) {
        learnMoreBtn.addEventListener('click', function(e) {
            e.preventDefault();
            const howItWorks = document.getElementById('howItWorks');
            if(howItWorks) {
                howItWorks.scrollIntoView({ behavior: 'smooth' });
            }
        });
    }
}

function setupNavigation() {
    // Home Navigation
    const homeLink = document.querySelector('.nav-home');
    if(homeLink) {
        homeLink.addEventListener('click', function(e) {
            e.preventDefault();
            const userEmail = localStorage.getItem('userEmail');
            
            // Hide all sections
            document.getElementById('signInSection').style.display = 'none';
            document.getElementById('createAccountSection').style.display = 'none';
            document.getElementById('cars').style.display = 'none';
            document.getElementById('bookingSection').style.display = 'none';
            document.getElementById('confirmationSection').style.display = 'none';
            
            if(userEmail) {
                // Show hero section for signed-in users
                document.getElementById('introSection').style.display = 'none';
                document.getElementById('heroSection').style.display = 'block';
            } else {
                // Show intro section for non-signed-in users
                document.getElementById('introSection').style.display = 'block';
                document.getElementById('heroSection').style.display = 'none';
            }
            
            window.scrollTo(0, 0);
        });
    }
    
    // Sign In Navigation
    const signInNavBtn = document.getElementById('signInNavBtn');
    if(signInNavBtn) {
        signInNavBtn.addEventListener('click', function(e) {
            e.preventDefault();
            document.getElementById('signInSection').style.display = 'flex';
            document.getElementById('createAccountSection').style.display = 'none';
            document.getElementById('introSection').style.display = 'none';
            document.getElementById('heroSection').style.display = 'none';
            document.getElementById('cars').style.display = 'none';
            document.getElementById('bookingSection').style.display = 'none';
            document.getElementById('confirmationSection').style.display = 'none';
            window.scrollTo(0, 0);
        });
    }
    
    // Fleet Navigation
    const fleetLink = document.querySelector('a[href="#cars"]');
    if(fleetLink) {
        fleetLink.addEventListener('click', function(e) {
            e.preventDefault();
            const userEmail = localStorage.getItem('userEmail');
            
            if(!userEmail) {
                alert('Please sign in first to view our fleet!');
                document.getElementById('signInSection').style.display = 'flex';
                document.getElementById('introSection').style.display = 'none';
                window.scrollTo(0, 0);
                return;
            }
            
            // Hide other sections
            document.getElementById('signInSection').style.display = 'none';
            document.getElementById('createAccountSection').style.display = 'none';
            document.getElementById('introSection').style.display = 'none';
            document.getElementById('heroSection').style.display = 'block';
            document.getElementById('bookingSection').style.display = 'none';
            document.getElementById('confirmationSection').style.display = 'none';
            
            // Show fleet/cars section
            const carsSection = document.getElementById('cars');
            if(carsSection) {
                carsSection.style.display = 'block';
                carsSection.scrollIntoView({ behavior: 'smooth' });
            }
            
            // Load cars if not already loaded
            renderCars();
        });
    }
}

function setupContactForm() {
    const contactForm = document.getElementById('contactForm');
    if(contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            alert('Thank you for contacting us!');
            contactForm.reset();
        });
    }
}

function getAllAccounts() {
    const accountsJson = localStorage.getItem('allAccounts');
    return accountsJson ? JSON.parse(accountsJson) : [];
}

function saveAllAccounts(accounts) {
    localStorage.setItem('allAccounts', JSON.stringify(accounts));
}

function setupSignInButton() {
    const signInNavBtn = document.getElementById('signInNavBtn');
    const signInForm = document.getElementById('signInForm');
    const createAccountForm = document.getElementById('createAccountForm');
    const userProfile = document.getElementById('userProfile');
    const logoutBtn = document.getElementById('logoutBtn');
    const toggleCreateAccountLink = document.getElementById('toggleCreateAccount');
    const toggleSignInLink = document.getElementById('toggleSignIn');
    
    if(toggleCreateAccountLink) {
        toggleCreateAccountLink.addEventListener('click', function(e) {
            e.preventDefault();
            document.getElementById('signInSection').style.display = 'none';
            document.getElementById('createAccountSection').style.display = 'flex';
        });
    }
    
    if(toggleSignInLink) {
        toggleSignInLink.addEventListener('click', function(e) {
            e.preventDefault();
            document.getElementById('createAccountSection').style.display = 'none';
            document.getElementById('signInSection').style.display = 'flex';
        });
    }
    
    if(signInForm) {
        signInForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const email = document.getElementById('signinEmail').value.trim();
            const password = document.getElementById('signinPassword').value.trim();
            
            if(email && password) {
                const allAccounts = getAllAccounts();
                const foundAccount = allAccounts.find(acc => acc.email === email);
                
                if(!foundAccount) {
                    // Direct to create account page with pre-filled email
                    document.getElementById('signInSection').style.display = 'none';
                    document.getElementById('createAccountSection').style.display = 'flex';
                    document.getElementById('createEmail').value = email;
                    document.getElementById('createName').focus();
                    return;
                }
                
                if(foundAccount.password !== password) {
                    alert('Password is incorrect. Please try again.');
                    return;
                }
                
                // Save minimal auth state only
                localStorage.setItem('userEmail', foundAccount.email);
                localStorage.setItem('userName', foundAccount.name);
                // Do NOT store or display sensitive/sign-in details in the UI
                alert('Welcome back!');

                // Hide auth forms and show booking + cars
                document.getElementById('signInSection').style.display = 'none';
                document.getElementById('createAccountSection').style.display = 'none';
                checkSignInStatus();
                renderCars();
            }
        });
    }
    
    if(createAccountForm) {
        createAccountForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const name = document.getElementById('createName').value.trim();
            const email = document.getElementById('createEmail').value.trim();
            const password = document.getElementById('createPassword').value.trim();
            const phone = document.getElementById('createPhone').value.trim();
            
            if(name && email && password && phone) {
                const allAccounts = getAllAccounts();
                const existingAccount = allAccounts.find(acc => acc.email === email);
                
                if(existingAccount) {
                    alert('Account already exists with this email!\n\nPlease sign in instead.');
                    // Switch to sign in form
                    document.getElementById('createAccountSection').style.display = 'none';
                    document.getElementById('signInSection').style.display = 'flex';
                    // Pre-fill email for convenience
                    document.getElementById('signinEmail').value = email;
                    document.getElementById('signinPassword').focus();
                    return;
                }
                
                allAccounts.push({name, email, password, phone});
                saveAllAccounts(allAccounts);

                // Minimal sign-in state, avoid exposing name/phone in UI
                localStorage.setItem('userEmail', email);
                localStorage.setItem('userName', name);
                alert('Account created successfully!\n\nYou are now signed in.');

                // Hide auth forms and show booking + cars
                document.getElementById('createAccountSection').style.display = 'none';
                document.getElementById('signInSection').style.display = 'none';
                checkSignInStatus();
                renderCars();
            }
        });
    }
    
    if(signInNavBtn) {
        signInNavBtn.addEventListener('click', function(e) {
            e.preventDefault();
            document.getElementById('signInSection').style.display = 'flex';
            document.getElementById('heroSection').style.display = 'none';
            window.scrollTo(0, 0);
        });
    }
    
    if(logoutBtn) {
        logoutBtn.addEventListener('click', function(e) {
            e.preventDefault();
            localStorage.removeItem('userEmail');
            localStorage.removeItem('userName');
            // Keep account list intact, just sign out
            alert('Logged out');
            checkSignInStatus();
        });
    }
}

function checkSignInStatus() {
    const userEmail = localStorage.getItem('userEmail');
    const userName = localStorage.getItem('userName');
    const signInNavBtn = document.getElementById('signInNavBtn');
    const userProfile = document.getElementById('userProfile');
    const logoutBtn = document.getElementById('logoutBtn');
    const introSection = document.getElementById('introSection');
    const heroSection = document.getElementById('heroSection');
    const carsSection = document.getElementById('cars');
    const fleetSection = document.getElementById('fleetSection');
    const bookingSection = document.getElementById('bookingSection');
    const confirmationSection = document.getElementById('confirmationSection');
    
    if(userEmail) {
        // Hide intro and auth UI, show booking inputs but DO NOT show cars until user searches
        if(introSection) introSection.style.display = 'none';
        if(heroSection) heroSection.style.display = 'block';
        if(carsSection) carsSection.style.display = 'none';
        if(signInNavBtn) signInNavBtn.style.display = 'none';
        if(userProfile) {
            userProfile.style.display = 'flex';
            document.getElementById('userName').textContent = userName;
        }
        if(logoutBtn) logoutBtn.style.display = 'block';
    } else {
        if(introSection) introSection.style.display = 'block';
        if(heroSection) heroSection.style.display = 'none';
        if(carsSection) carsSection.style.display = 'none';
        if(fleetSection) fleetSection.style.display = 'none';
        if(bookingSection) bookingSection.style.display = 'none';
        if(confirmationSection) confirmationSection.style.display = 'none';
        if(signInNavBtn) signInNavBtn.style.display = 'block';
        if(userProfile) userProfile.style.display = 'none';
        if(logoutBtn) logoutBtn.style.display = 'none';
    }
}

function setupBookingButtons() {
    const buttons = document.querySelectorAll('.btn-book');
    buttons.forEach(function(button) {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            // Get car details from the card
            const carCard = this.closest('.car-card');
            const carName = carCard.querySelector('.car-title h3').textContent;
            const carPrice = carCard.querySelector('.price .amount').textContent;
            
            // Store selected car info
            localStorage.setItem('selectedCarName', carName);
            localStorage.setItem('selectedCarPrice', carPrice);
            
            // Populate booking form with stored user data
            const userEmail = localStorage.getItem('userEmail');
            document.getElementById('bookingEmail').value = userEmail || '';
            
            // Display selected car info and show booking form
            document.getElementById('selectedCarName').textContent = carName;
            document.getElementById('selectedCarPrice').textContent = carPrice;
            
            document.getElementById('cars').style.display = 'none';
            document.getElementById('bookingSection').style.display = 'block';
            window.scrollTo(0, 0);
        });
    });
}

function setupBookingForm() {
    const bookingForm = document.getElementById('bookingForm');
    const tripTypeRadios = document.querySelectorAll('input[name="tripType"]');
    const dropoffFieldset = document.getElementById('dropoffFieldset');
    const cancelBooking = document.getElementById('cancelBooking');
    const editBooking = document.getElementById('editBooking');
    
    // Show/hide dropoff fields based on trip type
    tripTypeRadios.forEach(radio => {
        radio.addEventListener('change', function() {
            if(this.value === 'round-trip') {
                dropoffFieldset.style.display = 'block';
                document.getElementById('bookingDropoffLocation').required = true;
                document.getElementById('bookingDropoffDate').required = true;
                document.getElementById('bookingDropoffTime').required = true;
            } else {
                dropoffFieldset.style.display = 'none';
                document.getElementById('bookingDropoffLocation').required = false;
                document.getElementById('bookingDropoffDate').required = false;
                document.getElementById('bookingDropoffTime').required = false;
            }
        });
    });
    
    // Handle form submission
    if(bookingForm) {
        bookingForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Collect all form data
            const bookingData = {
                carName: document.getElementById('selectedCarName').textContent,
                carPrice: document.getElementById('selectedCarPrice').textContent,
                name: document.getElementById('bookingName').value,
                email: document.getElementById('bookingEmail').value,
                phone: document.getElementById('bookingPhone').value,
                emergencyContact: document.getElementById('emergencyContact').value,
                tripType: document.querySelector('input[name="tripType"]:checked').value,
                pickupLocation: document.getElementById('bookingPickupLocation').value,
                pickupDate: document.getElementById('bookingPickupDate').value,
                pickupTime: document.getElementById('bookingPickupTime').value,
                dropoffLocation: document.getElementById('bookingDropoffLocation').value || 'N/A',
                dropoffDate: document.getElementById('bookingDropoffDate').value || 'N/A',
                dropoffTime: document.getElementById('bookingDropoffTime').value || 'N/A',
                notes: document.getElementById('bookingNotes').value || 'None'
            };
            
            // Store booking data temporarily
            localStorage.setItem('bookingData', JSON.stringify(bookingData));
            
            // Show confirmation
            showBookingConfirmation(bookingData);
        });
    }
    
    // Cancel booking button
    if(cancelBooking) {
        cancelBooking.addEventListener('click', function() {
            document.getElementById('bookingSection').style.display = 'none';
            document.getElementById('cars').style.display = 'block';
        });
    }
    
    // Edit booking button
    if(editBooking) {
        editBooking.addEventListener('click', function() {
            document.getElementById('confirmationSection').style.display = 'none';
            document.getElementById('bookingSection').style.display = 'block';
        });
    }
}

function showBookingConfirmation(bookingData) {
    const confirmationDetails = document.getElementById('confirmationDetails');
    
    const html = `
        <h3>Booking Details</h3>
        <p><strong>Vehicle:</strong> ${bookingData.carName} (${bookingData.carPrice})</p>
        
        <h3 style="margin-top: 1.5rem;">Traveler Information</h3>
        <p><strong>Name:</strong> ${bookingData.name}</p>
        <p><strong>Email:</strong> ${bookingData.email}</p>
        <p><strong>Phone:</strong> ${bookingData.phone}</p>
        <p><strong>Emergency Contact:</strong> ${bookingData.emergencyContact}</p>
        
        <h3 style="margin-top: 1.5rem;">Trip Details</h3>
        <p><strong>Trip Type:</strong> ${bookingData.tripType === 'one-way' ? 'One-Way' : 'Round-Trip'}</p>
        <p><strong>Pickup Location:</strong> ${bookingData.pickupLocation}</p>
        <p><strong>Pickup Date & Time:</strong> ${bookingData.pickupDate} at ${bookingData.pickupTime}</p>
        ${bookingData.tripType === 'round-trip' ? `
            <p><strong>Dropoff Location:</strong> ${bookingData.dropoffLocation}</p>
            <p><strong>Dropoff Date & Time:</strong> ${bookingData.dropoffDate} at ${bookingData.dropoffTime}</p>
        ` : ''}
        
        ${bookingData.notes !== 'None' ? `<p><strong>Special Requests:</strong> ${bookingData.notes}</p>` : ''}
    `;
    
    confirmationDetails.innerHTML = html;
    
    document.getElementById('bookingSection').style.display = 'none';
    document.getElementById('confirmationSection').style.display = 'block';
    window.scrollTo(0, 0);
}

function setupFinalizeBooking() {
    const finalizeBooking = document.getElementById('finalizeBooking');
    if(finalizeBooking) {
        finalizeBooking.addEventListener('click', async function() {
            const bookingData = JSON.parse(localStorage.getItem('bookingData'));
            
            // Send booking to backend
            try {
                const response = await fetch('/api/book', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(bookingData)
                });
                
                if(response.ok) {
                    alert('Booking confirmed! Confirmation details have been sent to your email.');
                    // Reset UI and return to home
                    localStorage.removeItem('bookingData');
                    document.getElementById('confirmationSection').style.display = 'none';
                    checkSignInStatus();
                    window.scrollTo(0, 0);
                } else {
                    alert('Error completing booking. Please try again.');
                }
            } catch (error) {
                console.error('Booking error:', error);
                alert('Error completing booking. Please try again.');
            }
        });
    }
}

document.addEventListener('DOMContentLoaded', function() {
    // Ensure auth forms are hidden initially unless on homepage
    const signInSection = document.getElementById('signInSection');
    const createAccountSection = document.getElementById('createAccountSection');
    const userEmail = localStorage.getItem('userEmail');
    
    // On homepage (not signed in), hide sign in form initially - let user click button to show it
    if(!userEmail) {
        if(signInSection) signInSection.style.display = 'none';
        if(createAccountSection) createAccountSection.style.display = 'none';
    } else {
        if(signInSection) signInSection.style.display = 'none';
        if(createAccountSection) createAccountSection.style.display = 'none';
    }
    
    checkSignInStatus();
    setupIntro();
    setupNavigation();
    setupSignInButton();
    setupSearchButton();
    setupContactForm();
    setupBookingForm();
    setupFinalizeBooking();
});

function toggleCustomLocation() {
    const location = document.getElementById('pickupLocation').value;
    const customInput = document.getElementById('customLocation');
    if (location === 'Others') {
        customInput.style.display = 'block';
        customInput.required = true;
    } else {
        customInput.style.display = 'none';
        customInput.required = false;
        customInput.value = '';
    }
}
