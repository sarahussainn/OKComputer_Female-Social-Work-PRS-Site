// Main JavaScript file for Female Social Work/Services Website

// Initialize all components when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    initializeAnimations();
    initializeServiceFinder();
    initializeRightsExplorer();
    initializeImpactStats();
    initializeResourceLibrary();
    initializeNavigation();
});

// Animation initialization using Anime.js
function initializeAnimations() {
    // Hero text animation
    anime({
        targets: '.hero-title',
        translateY: [50, 0],
        opacity: [0, 1],
        duration: 1000,
        easing: 'easeOutQuart',
        delay: 300
    });

    // Hero subtitle animation
    anime({
        targets: '.hero-subtitle',
        translateY: [30, 0],
        opacity: [0, 1],
        duration: 800,
        easing: 'easeOutQuart',
        delay: 600
    });

    // Service cards stagger animation
    anime({
        targets: '.service-card',
        translateY: [30, 0],
        opacity: [0, 1],
        duration: 600,
        easing: 'easeOutQuart',
        delay: anime.stagger(100, {start: 800})
    });

    // Scroll-triggered animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
            }
        });
    }, observerOptions);

    document.querySelectorAll('.animate-on-scroll').forEach(el => {
        observer.observe(el);
    });
}

// Service Finder functionality
function initializeServiceFinder() {
    const serviceData = [
        {
            id: 1,
            name: "Emergency Shelter",
            category: "Housing",
            location: "Downtown",
            urgency: "High",
            description: "Safe emergency housing for women and children fleeing violence.",
            contact: "555-SHELTER",
            hours: "24/7",
            eligibility: "Women and children in crisis"
        },
        {
            id: 2,
            name: "Legal Aid Clinic",
            category: "Legal",
            location: "City Center",
            urgency: "Medium",
            description: "Free legal assistance for women dealing with family law, domestic violence, and employment issues.",
            contact: "555-LEGAL",
            hours: "Mon-Fri 9AM-5PM",
            eligibility: "Low-income women"
        },
        {
            id: 3,
            name: "Women's Health Center",
            category: "Health",
            location: "Medical District",
            urgency: "Medium",
            description: "Comprehensive healthcare services including reproductive health, mental health, and wellness programs.",
            contact: "555-HEALTH",
            hours: "Mon-Sat 8AM-6PM",
            eligibility: "All women and girls"
        },
        {
            id: 4,
            name: "Job Training Program",
            category: "Employment",
            location: "Business District",
            urgency: "Low",
            description: "Skills training, resume building, and job placement assistance for women seeking employment.",
            contact: "555-JOBS",
            hours: "Mon-Fri 9AM-4PM",
            eligibility: "Unemployed or underemployed women"
        },
        {
            id: 5,
            name: "Counseling Services",
            category: "Crisis Support",
            location: "Downtown",
            urgency: "High",
            description: "Individual and group counseling for trauma, domestic violence, and mental health support.",
            contact: "555-COUNSEL",
            hours: "Mon-Fri 9AM-8PM",
            eligibility: "Women and girls in need of mental health support"
        },
        {
            id: 6,
            name: "Educational Support",
            category: "Education",
            location: "University Area",
            urgency: "Low",
            description: "Tutoring, GED preparation, and college application assistance for women returning to education.",
            contact: "555-EDUCATION",
            hours: "Mon-Thu 10AM-6PM",
            eligibility: "Women seeking educational advancement"
        }
    ];

    let filteredServices = [...serviceData];

    // Category filter
    const categoryFilter = document.getElementById('category-filter');
    if (categoryFilter) {
        categoryFilter.addEventListener('change', function() {
            filterServices();
        });
    }

    // Location filter
    const locationFilter = document.getElementById('location-filter');
    if (locationFilter) {
        locationFilter.addEventListener('change', function() {
            filterServices();
        });
    }

    // Urgency filter
    const urgencyFilter = document.getElementById('urgency-filter');
    if (urgencyFilter) {
        urgencyFilter.addEventListener('change', function() {
            filterServices();
        });
    }

    // Search functionality
    const searchInput = document.getElementById('service-search');
    if (searchInput) {
        searchInput.addEventListener('input', function() {
            filterServices();
        });
    }

    function filterServices() {
        const category = categoryFilter ? categoryFilter.value : 'all';
        const location = locationFilter ? locationFilter.value : 'all';
        const urgency = urgencyFilter ? urgencyFilter.value : 'all';
        const searchTerm = searchInput ? searchInput.value.toLowerCase() : '';

        filteredServices = serviceData.filter(service => {
            const matchesCategory = category === 'all' || service.category === category;
            const matchesLocation = location === 'all' || service.location === location;
            const matchesUrgency = urgency === 'all' || service.urgency === urgency;
            const matchesSearch = searchTerm === '' || 
                service.name.toLowerCase().includes(searchTerm) ||
                service.description.toLowerCase().includes(searchTerm);

            return matchesCategory && matchesLocation && matchesUrgency && matchesSearch;
        });

        renderServices();
    }

    function renderServices() {
        const servicesContainer = document.getElementById('services-container');
        if (!servicesContainer) return;

        servicesContainer.innerHTML = '';

        if (filteredServices.length === 0) {
            servicesContainer.innerHTML = '<div class="no-results">No services found matching your criteria.</div>';
            return;
        }

        filteredServices.forEach(service => {
            const serviceCard = createServiceCard(service);
            servicesContainer.appendChild(serviceCard);
        });

        // Animate new cards
        anime({
            targets: '.service-card',
            scale: [0.8, 1],
            opacity: [0, 1],
            duration: 400,
            easing: 'easeOutQuart',
            delay: anime.stagger(50)
        });
    }

    function createServiceCard(service) {
        const card = document.createElement('div');
        card.className = 'service-card';
        card.innerHTML = `
            <div class="service-header">
                <h3>${service.name}</h3>
              
            </div>
            <div class="service-category">${service.category}</div>
            <p class="service-description">${service.description}</p>
            <div class="service-details">
                <div class="service-detail">
                    <strong>Location:</strong> ${service.location}
                </div>
                <div class="service-detail">
                    <strong>Hours:</strong> ${service.hours}
                </div>
                <div class="service-detail">
                    <strong>Contact:</strong> ${service.contact}
                </div>
                <div class="service-detail">
                    <strong>Eligibility:</strong> ${service.eligibility}
                </div>
            </div>
            <button class="btn-secondary" onclick="showServiceDetails(${service.id})">Learn More</button>
        `;
        return card;
    }

    // Initialize service display
    renderServices();
}

// Rights Explorer functionality
function initializeRightsExplorer() {
    const rightsData = {
        workplace: [
            {
                title: "Equal Pay Rights",
                description: "Women have the right to receive equal pay for equal work. This includes all forms of compensation including salary, bonuses, and benefits.",
                details: "The Equal Pay Act requires that men and women be given equal pay for equal work in the same establishment. The jobs need not be identical, but they must be substantially equal."
            },
            {
                title: "Protection from Discrimination",
                description: "Federal law prohibits discrimination based on sex, pregnancy, or gender identity in all aspects of employment.",
                details: "This includes hiring, firing, promotions, job assignments, training, and benefits. Employers cannot make decisions based on gender stereotypes."
            },
            {
                title: "Maternity and Family Leave",
                description: "Women are entitled to pregnancy and maternity leave without discrimination or retaliation.",
                details: "The Family and Medical Leave Act provides up to 12 weeks of unpaid leave for childbirth and bonding with a new child."
            }
        ],
        home: [
            {
                title: "Protection from Domestic Violence",
                description: "Women have the right to live free from violence and abuse in their homes.",
                details: "This includes protection orders, emergency housing, and legal assistance. No one should tolerate abuse for any reason."
            },
            {
                title: "Property and Housing Rights",
                description: "Women have equal rights to own, rent, and maintain property regardless of marital status.",
                details: "This includes protection against housing discrimination and the right to remain in your home during divorce proceedings."
            },
            {
                title: "Decision-Making Autonomy",
                description: "Women have the right to make decisions about their own lives, bodies, and families.",
                details: "This includes reproductive choices, healthcare decisions, and family planning without coercion from partners or family members."
            }
        ],
        healthcare: [
            {
                title: "Reproductive Health Rights",
                description: "Women have the right to access comprehensive reproductive healthcare services.",
                details: "This includes contraception, prenatal care, abortion services where legal, and fertility treatments."
            },
            {
                title: "Mental Health Support",
                description: "Women have the right to access mental health services without stigma or discrimination.",
                details: "This includes counseling, therapy, and psychiatric care covered by insurance on par with physical health services."
            },
            {
                title: "Preventive Care Access",
                description: "Women are entitled to preventive health services including screenings and wellness visits.",
                details: "This includes mammograms, cervical cancer screenings, and other gender-specific preventive care."
            }
        ]
    };

    const situationButtons = document.querySelectorAll('.situation-btn');
    const rightsContainer = document.getElementById('rights-container');

    situationButtons.forEach(button => {
        button.addEventListener('click', function() {
            const situation = this.dataset.situation;
            
            // Update active button
            situationButtons.forEach(btn => btn.classList.remove('active'));
            this.classList.add('active');
            
            // Display rights for selected situation
            displayRights(situation);
        });
    });

    function displayRights(situation) {
        if (!rightsContainer || !rightsData[situation]) return;

        rightsContainer.innerHTML = '';

        rightsData[situation].forEach((right, index) => {
            const rightElement = document.createElement('div');
            rightElement.className = 'right-item';
            rightElement.innerHTML = `
                <div class="right-header" onclick="toggleRightDetails(${index})">
                    <h3>${right.title}</h3>
                    <span class="toggle-icon">+</span>
                </div>
                <div class="right-content" id="right-${index}">
                    <p class="right-description">${right.description}</p>
                    <div class="right-details">
                        <h4>More Information:</h4>
                        <p>${right.details}</p>
                    </div>
                </div>
            `;
            rightsContainer.appendChild(rightElement);
        });

        // Animate rights items
        anime({
            targets: '.right-item',
            translateX: [-50, 0],
            opacity: [0, 1],
            duration: 500,
            easing: 'easeOutQuart',
            delay: anime.stagger(100)
        });
    }

    // Initialize with workplace rights
    displayRights('workplace');
}

// Toggle right details
function toggleRightDetails(index) {
    const content = document.getElementById(`right-${index}`);
    const toggleIcon = content.previousElementSibling.querySelector('.toggle-icon');
    
    if (content.style.display === 'block') {
        content.style.display = 'none';
        toggleIcon.textContent = '+';
    } else {
        content.style.display = 'block';
        toggleIcon.textContent = '−';
        
        // Animate content
        anime({
            targets: content,
            height: [0, 'auto'],
            opacity: [0, 1],
            duration: 300,
            easing: 'easeOutQuart'
        });
    }
}

// Impact Statistics with ECharts
function initializeImpactStats() {
    const statsContainer = document.getElementById('impact-stats');
    if (!statsContainer) return;

    // Sample data for demonstration
    const statsData = {
        womenServed: 15420,
        servicesProvided: 28500,
        successRate: 87,
        satisfactionRate: 94
    };

    // Animated counters
    Object.keys(statsData).forEach(key => {
        const element = document.getElementById(key);
        if (element) {
            animateCounter(element, 0, statsData[key], 2000);
        }
    });

    // Create charts
    createImpactCharts();
}

function animateCounter(element, start, end, duration) {
    const startTime = performance.now();
    
    function updateCounter(currentTime) {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        
        const current = Math.floor(start + (end - start) * progress);
        element.textContent = current.toLocaleString();
        
        if (progress < 1) {
            requestAnimationFrame(updateCounter);
        }
    }
    
    requestAnimationFrame(updateCounter);
}

function createImpactCharts() {
    // Services utilization chart
    const servicesChart = echarts.init(document.getElementById('services-chart'));
    const servicesOption = {
        title: {
            text: 'Services Utilization',
            textStyle: { color: '#4A148C', fontSize: 18 }
        },
        tooltip: { trigger: 'item' },
        series: [{
            type: 'pie',
            radius: '70%',
            data: [
                { value: 35, name: 'Housing Support' },
                { value: 25, name: 'Healthcare' },
                { value: 20, name: 'Legal Aid' },
                { value: 12, name: 'Employment' },
                { value: 8, name: 'Education' }
            ],
            emphasis: {
                itemStyle: {
                    shadowBlur: 10,
                    shadowOffsetX: 0,
                    shadowColor: 'rgba(0, 0, 0, 0.5)'
                }
            },
            color: ['#4A148C', '#66BB6A', '#FF7043', '#FFA726', '#42A5F5']
        }]
    };
    servicesChart.setOption(servicesOption);

    // Success rate chart
    const successChart = echarts.init(document.getElementById('success-chart'));
    const successOption = {
        title: {
            text: 'Program Success Rates',
            textStyle: { color: '#4A148C', fontSize: 18 }
        },
        tooltip: { trigger: 'axis' },
        xAxis: {
            type: 'category',
            data: ['Housing', 'Healthcare', 'Legal', 'Employment', 'Education']
        },
        yAxis: { type: 'value', max: 100 },
        series: [{
            data: [89, 92, 85, 78, 88],
            type: 'bar',
            itemStyle: { color: '#66BB6A' }
        }]
    };
    successChart.setOption(successOption);
}

// Resource Library functionality
function initializeResourceLibrary() {
    const resourceData = [
        {
            id: 1,
            title: "Understanding Your Workplace Rights",
            category: "Employment",
            type: "Guide",
            description: "Comprehensive guide to workplace rights and protections for women.",
            downloadUrl: "#"
        },
        {
            id: 2,
            title: "Domestic Violence Safety Planning",
            category: "Safety",
            type: "Workbook",
            description: "Step-by-step safety planning for women experiencing domestic violence.",
            downloadUrl: "#"
        },
        {
            id: 3,
            title: "Healthcare Rights and Access",
            category: "Health",
            type: "Information Sheet",
            description: "Your rights to healthcare services and how to access them.",
            downloadUrl: "#"
        },
        {
            id: 4,
            title: "Legal Aid Resources Directory",
            category: "Legal",
            type: "Directory",
            description: "Comprehensive directory of legal aid organizations and services.",
            downloadUrl: "#"
        },
        {
            id: 5,
            title: "Financial Empowerment Toolkit",
            category: "Economic",
            type: "Toolkit",
            description: "Tools and resources for financial independence and empowerment.",
            downloadUrl: "#"
        },
        {
            id: 6,
            title: "Educational Opportunities Guide",
            category: "Education",
            type: "Guide",
            description: "Educational programs and resources for women returning to school.",
            downloadUrl: "#"
        }
    ];

    const resourceContainer = document.getElementById('resource-container');
    const resourceSearch = document.getElementById('resource-search');
    const categoryFilter = document.getElementById('resource-category');

    if (!resourceContainer) return;

    function renderResources(resources = resourceData) {
        resourceContainer.innerHTML = '';

        resources.forEach(resource => {
            const resourceCard = document.createElement('div');
            resourceCard.className = 'resource-card';
            resourceCard.innerHTML = `
                <div class="resource-header">
                    <h3>${resource.title}</h3>
                    <span class="resource-type">${resource.type}</span>
                </div>
                <div class="resource-category">${resource.category}</div>
                <p class="resource-description">${resource.description}</p>
                <div class="resource-actions">
                    <button class="btn-primary" onclick="downloadResource(${resource.id})">Download</button>
                    <button class="btn-secondary" onclick="shareResource(${resource.id})">Share</button>
                </div>
            `;
            resourceContainer.appendChild(resourceCard);
        });
    }

    // Search functionality
    if (resourceSearch) {
        resourceSearch.addEventListener('input', function() {
            const searchTerm = this.value.toLowerCase();
            const filtered = resourceData.filter(resource => 
                resource.title.toLowerCase().includes(searchTerm) ||
                resource.description.toLowerCase().includes(searchTerm)
            );
            renderResources(filtered);
        });
    }

    // Category filter
    if (categoryFilter) {
        categoryFilter.addEventListener('change', function() {
            const category = this.value;
            const filtered = category === 'all' ? resourceData : 
                resourceData.filter(resource => resource.category === category);
            renderResources(filtered);
        });
    }

    // Initialize resource display
    renderResources();
}

// Navigation functionality
function initializeNavigation() {
    // Mobile menu toggle
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const navMenu = document.querySelector('.nav-menu');

    if (mobileMenuBtn && navMenu) {
        mobileMenuBtn.addEventListener('click', function() {
            navMenu.classList.toggle('active');
        });
    }

    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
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

    // Active navigation highlighting
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    const navLinks = document.querySelectorAll('.nav-menu a');
    
    navLinks.forEach(link => {
        if (link.getAttribute('href') === currentPage) {
            link.classList.add('active');
        }
    });
}

// Utility functions
function showServiceDetails(serviceId) {
    alert(`Service details for ID: ${serviceId} - This would open a detailed modal or redirect to a details page.`);
}

function downloadResource(resourceId) {
    alert(`Downloading resource ID: ${resourceId} - This would trigger the actual download.`);
}

function shareResource(resourceId) {
    alert(`Sharing resource ID: ${resourceId} - This would open sharing options.`);
}

// Background animation using p5.js
function setupBackgroundAnimation() {
    // This would be implemented with p5.js for creative background effects
    // For now, we'll use CSS animations
    const background = document.querySelector('.animated-background');
    if (background) {
        background.style.background = `linear-gradient(-45deg, #4A148C, #66BB6A, #FF7043, #FFA726)`;
        background.style.backgroundSize = '400% 400%';
        background.style.animation = 'gradientShift 15s ease infinite';
    }
}