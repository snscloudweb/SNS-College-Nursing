import { PageHeader } from './page-header'

// Layout component with navigation and footer
export const Layout = (content: string, title: string, activePage: string = 'home') => {
    return `
    <!DOCTYPE html>
    <html lang="en">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>${title} | SNS College of Nursing - First Design Thinking Nursing College in India</title>
        <meta name="description" content="SNS College of Nursing - India's first Design Thinking Nursing college in Coimbatore. Offering B.Sc. Nursing with world-class clinical training and infrastructure.">
        
        <!-- Tailwind CSS -->
        <script src="https://cdn.tailwindcss.com"></script>
        <script>
            tailwind.config = {
                theme: {
                    extend: {
                        colors: {
                            orange: {
                                50: '#fff2f8',
                                100: '#fee4f1',
                                200: '#fcbde1',
                                300: '#f996cd',
                                400: '#f56bb7',
                                500: '#f03a9f',
                                600: '#E5097F',
                                700: '#b00761',
                                800: '#7d0545',
                                900: '#4a0329',
                            }
                        }
                    }
                }
            }
        </script>
        
        <!-- Font Awesome -->
        <link href="https://cdn.jsdelivr.net/npm/@fortawesome/fontawesome-free@6.4.0/css/all.min.css" rel="stylesheet">
        
        <!-- Google Fonts -->
        <link rel="preconnect" href="https://fonts.googleapis.com">
        <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&family=Poppins:wght@600;700;800&display=swap" rel="stylesheet">
        <link rel="icon" type="image/png" href="/static/SNS Nursing.png">
        
        <style>
            * { font-family: 'Inter', sans-serif; }
            h1, h2, h3, h4, h5, h6 { font-family: 'Poppins', sans-serif; }
            html { scroll-behavior: smooth; }
            
            .gradient-bg {
                background: linear-gradient(-45deg, #E5097F, #f03a9f, #f56bb7, #f996cd);
                background-size: 400% 400%;
                animation: gradient 15s ease infinite;
            }
            
            /* Gradient Text Effect */
            .gradient-text {
                background: linear-gradient(135deg, #E5097F 0%, #b00761 50%, #f03a9f 100%);
                -webkit-background-clip: text;
                -webkit-text-fill-color: transparent;
                background-clip: text;
            }
            
            .gradient-text-blue {
                background: linear-gradient(135deg, #3b82f6 0%, #2563eb 50%, #1d4ed8 100%);
                -webkit-background-clip: text;
                -webkit-text-fill-color: transparent;
                background-clip: text;
            }
            
            /* Softer Hero Gradients */
            .hero-gradient-warm {
                background: linear-gradient(135deg, #fff2f8 0%, #fee4f1 25%, #fcbde1 50%, #f996cd 75%, #f56bb7 100%);
            }
            
            .hero-gradient-cool {
                background: linear-gradient(135deg, #eff6ff 0%, #dbeafe 25%, #bfdbfe 50%, #93c5fd 75%, #60a5fa 100%);
            }
            
            /* Better Card Shadows */
            .card-shadow-sm {
                box-shadow: 0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06);
            }
            
            .card-shadow {
                box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06);
            }
            
            .card-shadow-lg {
                box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05);
            }
            
            .card-shadow-xl {
                box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04);
            }
            
            @keyframes gradient {
                0% { background-position: 0% 50%; }
                50% { background-position: 100% 50%; }
                100% { background-position: 0% 50%; }
            }
            
            .float {
                animation: float 6s ease-in-out infinite;
            }
            
            @keyframes float {
                0%, 100% { transform: translateY(0px); }
                50% { transform: translateY(-20px); }
            }
            
            .card-hover {
                transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
            }
            
            .card-hover:hover {
                transform: translateY(-10px) scale(1.02);
                box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.25);
            }
            
            .pulse-slow {
                animation: pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite;
            }
            
            @keyframes swing {
                0%, 100% { transform: rotate(-3deg); }
                50% { transform: rotate(3deg); }
            }
            
            .swing {
                animation: swing 2s ease-in-out infinite;
                transform-origin: top center;
            }
            
            /* Badge/Tag Styles */
            .badge-glow {
                box-shadow: 0 0 20px rgba(229, 9, 127, 0.5);
                animation: glow 2s ease-in-out infinite;
            }
            
            @keyframes glow {
                0%, 100% { box-shadow: 0 0 20px rgba(229, 9, 127, 0.5); }
                50% { box-shadow: 0 0 30px rgba(229, 9, 127, 0.8); }
            }
            
            /* Smooth Transitions */
            .transition-smooth {
                transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
            }
            
            /* Better Line Heights */
            body {
                line-height: 1.6;
            }
            
            h1 { line-height: 1.2; letter-spacing: -0.02em; }
            h2 { line-height: 1.3; letter-spacing: -0.01em; }
            h3 { line-height: 1.4; }

            /* WhatsApp Floating Button */
            .whatsapp-float {
                position: fixed;
                width: 60px;
                height: 60px;
                bottom: 40px;
                right: 40px;
                background-color: #25d366;
                color: #FFF;
                border-radius: 50%;
                text-align: center;
                font-size: 32px;
                box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
                z-index: 1000;
                display: flex;
                align-items: center;
                justify-content: center;
                text-decoration: none;
                transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
                animation: pulse-whatsapp 2s infinite;
            }

            .whatsapp-float:hover {
                transform: scale(1.1) translateY(-5px);
                background-color: #128c7e;
                box-shadow: 0 8px 20px rgba(0, 0, 0, 0.2);
                color: white;
            }

            /* Instagram Floating Button */
            .instagram-float {
                position: fixed;
                width: 60px;
                height: 60px;
                bottom: 110px;
                right: 40px;
                background: linear-gradient(45deg, #f09433 0%, #e6683c 25%, #dc2743 50%, #cc2366 75%, #bc1888 100%);
                color: #FFF;
                border-radius: 50%;
                text-align: center;
                font-size: 32px;
                box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
                z-index: 1000;
                display: flex;
                align-items: center;
                justify-content: center;
                text-decoration: none;
                transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
                animation: pulse-instagram 2s infinite;
            }

            .instagram-float:hover {
                transform: scale(1.1) translateY(-5px);
                background: linear-gradient(45deg, #e6683c 0%, #dc2743 25%, #cc2366 50%, #bc1888 75%, #f09433 100%);
                box-shadow: 0 8px 20px rgba(0, 0, 0, 0.2);
                color: white;
            }

            @keyframes pulse-whatsapp {
                0% {
                    box-shadow: 0 0 0 0 rgba(37, 211, 102, 0.5);
                }
                70% {
                    box-shadow: 0 0 0 15px rgba(37, 211, 102, 0);
                }
                100% {
                    box-shadow: 0 0 0 0 rgba(37, 211, 102, 0);
                }
            }

            @keyframes pulse-instagram {
                0% {
                    box-shadow: 0 0 0 0 rgba(225, 48, 108, 0.5);
                }
                70% {
                    box-shadow: 0 0 0 15px rgba(225, 48, 108, 0);
                }
                100% {
                    box-shadow: 0 0 0 0 rgba(225, 48, 108, 0);
                }
            }

            @media screen and (max-width: 768px) {
                .whatsapp-float {
                    width: 50px;
                    height: 50px;
                    bottom: 25px;
                    right: 25px;
                    font-size: 28px;
                }
                .instagram-float {
                    width: 50px;
                    height: 50px;
                    bottom: 85px;
                    right: 25px;
                    font-size: 28px;
                }
            }
        </style>
    </head>
    <body class="antialiased bg-gray-50">
        
        <!-- Hanging Tag 1: CBSE (now M.G.R...) -->
        <div class="fixed top-[15%] right-0 z-50 swing">
            <div class="bg-gradient-to-br from-green-600 to-emerald-600 text-white px-3 py-5 rounded-l-xl shadow-2xl">
                <span class="font-bold text-[10px] uppercase tracking-wider" style="writing-mode: vertical-rl; text-orientation: mixed;">M.G.R University Affiliated</span>
            </div>
        </div>
        
        
        <!-- Floating CTA Button (Mobile) -->
        <div class="fixed bottom-6 left-6 z-50 lg:hidden">
            <a href="/admissions" class="bg-orange-500 hover:bg-orange-600 text-white px-6 py-4 rounded-full shadow-2xl flex items-center space-x-2 pulse-slow">
                <i class="fas fa-pen-to-square"></i>
                <span class="font-bold">Apply Now</span>
            </a>
        </div>

        <!-- Navigation -->
        <nav class="bg-white shadow-md sticky top-0 z-40">
            <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div class="flex justify-between items-center h-20">
                    <a href="/" class="flex items-center space-x-3">
                        <img src="https://snsct.snscourseware.org/images/ctimg/snscn_logo.png" alt="SNS College of Nursing Logo" class="h-16 w-auto">
                    </a>
                    
                    <div class="hidden md:flex items-center space-x-6">
                        <a href="/" class="${activePage === 'home' ? 'text-orange-600 font-bold' : 'text-gray-700 hover:text-orange-600'} font-medium">Home</a>
                        
                        <div class="relative group">
                            <button class="${activePage.startsWith('academics') ? 'text-orange-600 font-bold' : 'text-gray-700 hover:text-orange-600'} font-medium flex items-center">
                                Programs <i class="fas fa-chevron-down ml-1 text-xs"></i>
                            </button>
                            <div class="absolute hidden group-hover:block bg-white shadow-xl rounded-lg py-2 w-64 mt-0 z-50">
                                <a href="/academics/bsc-nursing" class="block px-4 py-2 hover:bg-orange-50 text-gray-700 font-semibold">B.Sc. Nursing (4 Years)</a>
                            </div>
                        </div>
                        
                        <!-- Infrastructure Dropdown -->
                        <div class="relative group">
                            <button class="${['facilities', 'gallery', 'transport'].includes(activePage) ? 'text-orange-600 font-bold' : 'text-gray-700 hover:text-orange-600'} font-medium flex items-center">
                                Infrastructure <i class="fas fa-chevron-down ml-1 text-xs"></i>
                            </button>
                            <div class="absolute hidden group-hover:block bg-white shadow-xl rounded-lg py-2 w-48 mt-0 z-50">
                                <a href="/facilities" class="block px-4 py-2 hover:bg-orange-50 text-gray-700">Facilities</a>
                                <a href="/gallery" class="block px-4 py-2 hover:bg-orange-50 text-gray-700">Gallery</a>
                                <a href="/transport" class="block px-4 py-2 hover:bg-orange-50 text-gray-700">Transport</a>
                            </div>
                        </div>
                        
                        <!-- Beyond Programs Dropdown -->
                        <div class="relative group">
                            <button class="${['sports-clubs', 'innovation', 'events', 'success-stories'].includes(activePage) ? 'text-orange-600 font-bold' : 'text-gray-700 hover:text-orange-600'} font-medium flex items-center">
                                Beyond Programs <i class="fas fa-chevron-down ml-1 text-xs"></i>
                            </button>
                            <div class="absolute hidden group-hover:block bg-white shadow-xl rounded-lg py-2 w-56 mt-0 z-50">
                                <a href="/sports-clubs" class="block px-4 py-2 hover:bg-orange-50 text-gray-700">Sports & Clubs</a>
                                <a href="/innovation" class="block px-4 py-2 hover:bg-orange-50 text-gray-700">Innovation Hub</a>
                                <a href="/events" class="block px-4 py-2 hover:bg-orange-50 text-gray-700">Events & Celebrations</a>
                                <a href="/success-stories" class="block px-4 py-2 hover:bg-orange-50 text-gray-700">Success Stories</a>
                            </div>
                        </div>
                        
                        <!-- Meet Us Dropdown -->
                        <div class="relative group">
                            <button class="${['about', 'contact', 'mandatory-disclosure'].includes(activePage) ? 'text-orange-600 font-bold' : 'text-gray-700 hover:text-orange-600'} font-medium flex items-center">
                                Meet Us <i class="fas fa-chevron-down ml-1 text-xs"></i>
                            </button>
                            <div class="absolute hidden group-hover:block bg-white shadow-xl rounded-lg py-2 w-56 mt-0 z-50">
                                <a href="/about" class="block px-4 py-2 hover:bg-orange-50 text-gray-700">About Us</a>
                                <a href="/contact" class="block px-4 py-2 hover:bg-orange-50 text-gray-700">Contact Us</a>
                                <button onclick="window.open('https://main.snsgroups.com/mandatory-disclosure/index.html#/nursing', '_blank')" class="w-full text-left block px-4 py-2 hover:bg-orange-50 text-gray-700">Mandatory Disclosure</button>
                            </div>
                        </div>
                        
                        <a href="/admissions" class="bg-orange-500 hover:bg-orange-600 text-white px-6 py-3 rounded-lg font-bold transition">
                            Apply Now <i class="fas fa-arrow-right ml-2"></i>
                        </a>
                    </div>
                    
                    <button id="mobile-menu-btn" class="md:hidden text-gray-700">
                        <i class="fas fa-bars text-2xl"></i>
                    </button>
                </div>
            </div>
            
            <!-- Mobile Menu -->
            <div id="mobile-menu" class="hidden md:hidden bg-white border-t">
                <div class="px-4 py-4 space-y-3">
                    <a href="/" class="block text-gray-700 hover:text-orange-600 font-medium py-2">Home</a>
                    
                    <!-- Programs -->
                    <div>
                        <button class="w-full text-left text-gray-700 hover:text-orange-600 font-medium py-2 flex justify-between items-center" onclick="document.getElementById('mobile-programs').classList.toggle('hidden')">
                            Programs <i class="fas fa-chevron-down"></i>
                        </button>
                        <div id="mobile-programs" class="hidden pl-4 space-y-2 mt-2">
                            <a href="/academics/bsc-nursing" class="block text-gray-600 hover:text-orange-600 py-1">B.Sc. Nursing (4 Years)</a>
                        </div>
                    </div>
                    
                    <!-- Infrastructure -->
                    <div>
                        <button class="w-full text-left text-gray-700 hover:text-orange-600 font-medium py-2 flex justify-between items-center" onclick="document.getElementById('mobile-infrastructure').classList.toggle('hidden')">
                            Infrastructure <i class="fas fa-chevron-down"></i>
                        </button>
                        <div id="mobile-infrastructure" class="hidden pl-4 space-y-2 mt-2">
                            <a href="/facilities" class="block text-gray-600 hover:text-orange-600 py-1">Facilities</a>
                            <a href="/gallery" class="block text-gray-600 hover:text-orange-600 py-1">Gallery</a>
                            <a href="/transport" class="block text-gray-600 hover:text-orange-600 py-1">Transport</a>
                        </div>
                    </div>
                    
                    <!-- Beyond Programs -->
                    <div>
                        <button class="w-full text-left text-gray-700 hover:text-orange-600 font-medium py-2 flex justify-between items-center" onclick="document.getElementById('mobile-beyond').classList.toggle('hidden')">
                            Beyond Programs <i class="fas fa-chevron-down"></i>
                        </button>
                        <div id="mobile-beyond" class="hidden pl-4 space-y-2 mt-2">
                            <a href="/sports-clubs" class="block text-gray-600 hover:text-orange-600 py-1">Sports & Clubs</a>
                            <a href="/innovation" class="block text-gray-600 hover:text-orange-600 py-1">Innovation Hub</a>
                            <a href="/events" class="block text-gray-600 hover:text-orange-600 py-1">Events & Celebrations</a>
                            <a href="/success-stories" class="block text-gray-600 hover:text-orange-600 py-1">Success Stories</a>
                        </div>
                    </div>
                    
                    <!-- Meet Us -->
                    <div>
                        <button class="w-full text-left text-gray-700 hover:text-orange-600 font-medium py-2 flex justify-between items-center" onclick="document.getElementById('mobile-meetus').classList.toggle('hidden')">
                            Meet Us <i class="fas fa-chevron-down"></i>
                        </button>
                        <div id="mobile-meetus" class="hidden pl-4 space-y-2 mt-2">
                            <a href="/about" class="block text-gray-600 hover:text-orange-600 py-1">About Us</a>
                            <a href="/contact" class="block text-gray-600 hover:text-orange-600 py-1">Contact Us</a>
                            <button onclick="window.open('https://main.snsgroups.com/mandatory-disclosure/index.html#/nursing', '_blank')" class="w-full text-left block text-gray-600 hover:text-orange-600 py-1">Mandatory Disclosure</button>
                        </div>
                    </div>
                    
                    <a href="/admissions" class="block bg-orange-500 text-white text-center px-6 py-3 rounded-lg font-bold">
                        Apply Now <i class="fas fa-arrow-right ml-2"></i>
                    </a>
                </div>
            </div>
        </nav>

        <!-- Content -->
        ${content}

        <!-- Footer -->
        <footer class="bg-gray-900 text-gray-300 py-12">
            <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div class="grid md:grid-cols-4 gap-8 mb-8">
                    <div>
                        <div class="flex items-center space-x-3 mb-4">
                            <img src="https://snsct.snscourseware.org/images/ctimg/snscn_logo.png" alt="SNS College of Nursing Logo" class="h-12 w-auto bg-white rounded p-1">
                        </div>
                        <p class="text-sm leading-relaxed">
                            Affiliated to the Tamil Nadu Dr.MGR Medical University, Chennai
                        </p>
                    </div>
                    
                    <div>
                        <h4 class="text-white font-bold mb-4">Quick Links</h4>
                        <ul class="space-y-2 text-sm">
                            <li><a href="/" class="hover:text-white transition">Home</a></li>
                            <li><a href="/about" class="hover:text-white transition">About Us</a></li>
                            <li><a href="/facilities" class="hover:text-white transition">Facilities</a></li>
                            <li><a href="/gallery" class="hover:text-white transition">Gallery</a></li>
                            <li><a href="/sports-clubs" class="hover:text-white transition">Sports & Clubs</a></li>
                            <li><a href="/events" class="hover:text-white transition">Events & Celebrations</a></li>
                            <li><a href="/success-stories" class="hover:text-white transition">Success Stories</a></li>
                            <li><a href="/transport" class="hover:text-white transition">Transport</a></li>
                            <li><a href="/innovation" class="hover:text-white transition">Innovation Hub</a></li>
                            <li><a href="https://main.snsgroups.com/brochure/" target="_blank" class="hover:text-white transition">Download Brochure</a></li>
                            <li><a href="/admissions" class="hover:text-white transition">Admissions</a></li>
                            <li><a href="/contact" class="hover:text-white transition">Contact</a></li>
                        </ul>
                    </div>
                    
                    <div>
                        <h4 class="text-white font-bold mb-4">Academics</h4>
                        <ul class="space-y-2 text-sm">
                            <li><a href="/academics/bsc-nursing" class="hover:text-white transition">B.Sc. Nursing</a></li>
                            <li><button onclick="window.open('https://main.snsgroups.com/mandatory-disclosure/index.html#/nursing', '_blank')" class="text-left hover:text-white transition">Mandatory Disclosure</button></li>
                        </ul>
                    </div>
                    
                    <div>
                        <h4 class="text-white font-bold mb-4">Connect</h4>
                        <ul class="space-y-2 text-sm mb-4">
                            <li><i class="fas fa-map-marker-alt mr-2"></i>SNS Kalvi Nagar, Sathy Main Road, Saravanampatti (PO),<br />Coimbatore - 641 107.</li>
                            <li><a href="tel:+919003655855" class="hover:text-white transition"><i class="fas fa-phone mr-2"></i>Admission - +91 90036 55855</a></li>
                            <li><a href="tel:+919384823868" class="hover:text-white transition"><i class="fas fa-phone mr-2"></i>Office - +91 9384823868</a></li>
                            <li><a href="mailto:principal@snscnursing.org" class="hover:text-white transition"><i class="fas fa-envelope mr-2"></i>Email - principal@snscnursing.org</a></li>
                            <li><a href="mailto:job@snsgroups.com" class="hover:text-white transition"><i class="fas fa-envelope mr-2"></i>Career - job@snsgroups.com</a></li>
                        </ul>
                        <div class="flex space-x-3">
                            <a href="https://www.facebook.com/snsinstitutions" target="_blank" class="w-10 h-10 bg-gray-800 hover:bg-orange-600 rounded-lg flex items-center justify-center transition">
                                <i class="fab fa-facebook-f"></i>
                            </a>
                            <a href="https://www.instagram.com/snsinstitutions/" target="_blank" class="w-10 h-10 bg-gray-800 hover:bg-orange-600 rounded-lg flex items-center justify-center transition">
                                <i class="fab fa-instagram"></i>
                            </a>
                            <a href="https://www.youtube.com/@snsinstitutions" target="_blank" class="w-10 h-10 bg-gray-800 hover:bg-orange-600 rounded-lg flex items-center justify-center transition">
                                <i class="fab fa-youtube"></i>
                            </a>
                            <a href="https://www.linkedin.com/school/snsinstitutions/" target="_blank" class="w-10 h-10 bg-gray-800 hover:bg-orange-600 rounded-lg flex items-center justify-center transition">
                                <i class="fab fa-linkedin-in"></i>
                            </a>
                        </div>
                    </div>
                </div>
                
                <div class="border-t border-gray-800 pt-8 text-center text-sm">
                    <p>&copy; 2026 SNS College of Nursing. All rights reserved.</p>
                    <p class="mt-2 text-orange-400 font-semibold">Redesigning Common Minds | We are Design Thinkers</p>
                    <p class="mt-1 text-xs">SNS Core Value: Sincerity, Nobility, Service</p>
                    <p class="mt-3 text-orange-400 font-bold"><i class="fas fa-headset mr-2"></i>Admission: 90036 55855</p>
                </div>
            </div>
        </footer>

        <!-- JavaScript -->
        <script src="https://cdn.jsdelivr.net/npm/axios@1.6.0/dist/axios.min.js"></script>
        <script>
            // Clean URL from tracking parameters immediately
            if (window.location.search.includes('_ga=') || window.location.search.includes('_gl=')) {
                const url = new URL(window.location.href);
                url.searchParams.delete('_ga');
                url.searchParams.delete('_gl');
                url.searchParams.delete('_gcl_au');
                window.history.replaceState({}, document.title, url.toString());
            }

            // Mobile menu toggle
            const mobileMenuBtn = document.getElementById('mobile-menu-btn');
            const mobileMenu = document.getElementById('mobile-menu');
            
            if (mobileMenuBtn && mobileMenu) {
                mobileMenuBtn.addEventListener('click', function() {
                    mobileMenu.classList.toggle('hidden');
                });
            }
            
            // Close mobile menu when clicking a link
            document.querySelectorAll('#mobile-menu a').forEach(link => {
                link.addEventListener('click', () => {
                    mobileMenu.classList.add('hidden');
                });
            });
        </script>
        <!-- Instagram Floating Icon -->
        <a href="https://www.instagram.com/snsinstitutions/" class="instagram-float" target="_blank" rel="noopener noreferrer"
            title="Follow us on Instagram">
            <i class="fab fa-instagram"></i>
        </a>
        <!-- WhatsApp Floating Icon -->
        <a href="https://wa.me/9190036 55855" class="whatsapp-float" target="_blank" rel="noopener noreferrer"
            title="Chat with us on WhatsApp">
            <i class="fab fa-whatsapp"></i>
        </a>
    <!-- ===================== ADMISSION ENQUIRY POPUP ===================== -->
    <style>
        .popup-overlay {
            position: fixed;
            inset: 0;
            z-index: 10000;
            background: rgba(15, 23, 42, 0.72);
            backdrop-filter: blur(5px);
            display: flex;
            align-items: center;
            justify-content: center;
            opacity: 0;
            visibility: hidden;
            transition: opacity 0.35s ease, visibility 0.35s ease;
        }

        .popup-overlay.active {
            opacity: 1;
            visibility: visible;
        }

        .popup-card {
            background: #fff;
            border-radius: 18px;
            width: 92%;
            max-width: 440px;
            max-height: 90vh;
            overflow-y: auto;
            padding: 2.25rem 1.75rem 1.75rem;
            position: relative;
            box-shadow: 0 20px 60px rgba(0, 0, 0, 0.25);
            transform: translateY(30px) scale(0.96);
            transition: transform 0.35s ease;
        }

        .popup-overlay.active .popup-card {
            transform: translateY(0) scale(1);
        }

        .popup-close {
            position: absolute;
            top: 14px;
            right: 16px;
            width: 32px;
            height: 32px;
            border: none;
            background: #f2f2f2;
            border-radius: 50%;
            font-size: 1.25rem;
            line-height: 1;
            cursor: pointer;
            display: flex;
            align-items: center;
            justify-content: center;
            color: #333;
            transition: background 0.2s;
        }

        .popup-close:hover {
            background: #e0e0e0;
        }

        .popup-header {
            text-align: center;
            margin-bottom: 1.25rem;
        }

        .popup-title {
            font-family: 'Poppins', 'Inter', sans-serif;
            font-size: 1.35rem;
            font-weight: 800;
            color: #0c4a6e;
            margin-bottom: 0.25rem;
        }

        .popup-subtitle {
            font-size: 0.85rem;
            color: #64748b;
        }

        .b24-form-container {
            min-height: 200px;
        }

        .popup-card .b24-form {
            font-family: 'Inter', sans-serif !important;
        }

        .popup-card .b24-form-wrapper {
            padding: 0 !important;
            background: transparent !important;
            border: 0 !important;
            box-shadow: none !important;
        }

        .popup-card .b24-form-control {
            width: 100% !important;
            background: #fff !important;
            border: 1px solid #dfe3e8 !important;
            border-radius: 12px !important;
            padding: 12px 14px !important;
            font-size: 14px !important;
            color: #111 !important;
        }

        .popup-card .b24-form-btn {
            width: 100% !important;
            margin-top: 16px !important;
            padding: 14px !important;
            border-radius: 12px !important;
            background: #0284c7 !important;
            color: #fff !important;
            font-size: 15px !important;
            font-weight: 600 !important;
            border: 0 !important;
            cursor: pointer !important;
        }

        .popup-card .b24-form-btn:hover {
            background: #0369a1 !important;
        }

        .otp-action-wrapper {
            margin-top: 8px;
            margin-bottom: 4px;
            width: 100%;
        }

        .btn-wa-action {
            display: flex;
            align-items: center;
            justify-content: center;
            gap: 8px;
            width: 100%;
            height: 42px;
            border-radius: 6px;
            font-family: 'Inter', sans-serif;
            font-size: 13.5px;
            font-weight: 600;
            cursor: pointer;
            border: none;
            transition: all 0.2s ease;
            box-sizing: border-box;
        }

        .btn-wa-send {
            background: linear-gradient(135deg, #25D366 0%, #1da851 100%);
            color: #ffffff;
            box-shadow: 0 2px 8px rgba(37, 211, 102, 0.28);
        }

        .btn-wa-send:hover:not(:disabled) {
            background: linear-gradient(135deg, #22bf5b 0%, #178e44 100%);
            transform: translateY(-1px);
            box-shadow: 0 4px 12px rgba(37, 211, 102, 0.38);
        }

        .btn-wa-send:disabled {
            opacity: 0.65;
            cursor: not-allowed;
            background: #a7f3d0;
            color: #065f46;
        }

        .btn-wa-verify {
            background: #0c4a6e;
            color: #ffffff;
            box-shadow: 0 2px 8px rgba(12, 74, 110, 0.2);
        }

        .btn-wa-verify:hover:not(:disabled) {
            background: #075985;
            transform: translateY(-1px);
        }

        .btn-wa-verify.verified-state {
            background: #16a34a !important;
            color: #ffffff !important;
            cursor: default !important;
        }

        .wa-status-badge {
            margin-top: 8px;
            padding: 8px 12px;
            border-radius: 6px;
            font-size: 12px;
            font-weight: 500;
            display: none;
            align-items: center;
            gap: 6px;
            line-height: 1.4;
        }

        .wa-status-badge.show {
            display: flex;
        }

        .wa-status-badge.success {
            background: #f0fdf4;
            color: #15803d;
            border: 1px solid #bbf7d0;
        }

        .wa-status-badge.error {
            background: #fef2f2;
            color: #b91c1c;
            border: 1px solid #fecaca;
        }

        .wa-status-badge.info {
            background: #fffbeb;
            color: #b45309;
            border: 1px solid #fde68a;
        }
    </style>

    <div class="popup-overlay" id="admissionPopup">
        <div class="popup-card">
            <button class="popup-close" id="popupClose" aria-label="Close popup">&times;</button>
           
            <div class="b24-form-container">
                <script data-b24-form="inline/52/2qc8ap" data-b24-form-telemetry-sign="v1:52:site.22160056541325f6e0af17a70b2cc0b2e5b8c805267af8683b364a9594359040" data-skip-moving="true">
                    (function (w, d, u) {
                        var s = d.createElement('script'); s.async = true; s.src = u + '?' + (Date.now() / 180000 | 0);
                        var h = d.getElementsByTagName('script')[0]; h.parentNode.insertBefore(s, h);
                    })(window, document, 'https://cdn.bitrix24.in/b11752903/crm/form/loader_52.js');
                </script>
            </div>
        </div>
    </div>

    <script>
        (function () {
            const popup = document.getElementById('admissionPopup');
            const popupClose = document.getElementById('popupClose');

                                                function closePopup() {
                popup.classList.remove('active');
                document.body.style.overflow = '';
            }

            window.addEventListener('DOMContentLoaded', () => {
                const path = window.location.pathname.toLowerCase();
                if (path !== '/' && path !== '/index.html') return;
                setTimeout(() => {
                    popup.classList.add('active');
                    document.body.style.overflow = 'hidden';
                }, 800);
            });

            popupClose.addEventListener('click', closePopup);
            popup.addEventListener('click', (e) => {
                if (e.target === popup) closePopup();
            });
            document.addEventListener('keydown', (e) => {
                if (e.key === 'Escape' && popup.classList.contains('active')) closePopup();
            });

            let isOtpVerified = false;
            let countdownTimer = null;
            const otpApiBase = '/api';

            function findFormInputs() {
                const allInputs = Array.from(document.querySelectorAll('.b24-form-container input:not([type="hidden"]):not([type="submit"]):not([type="button"])'));
                let nameInput = null;
                let phoneInput = null;
                let otpInput = null;

                allInputs.forEach((input) => {
                    const parent = input.closest('.b24-form-field') || input.parentElement;
                    const text = (parent ? parent.textContent : '').toLowerCase();
                    if (text.includes('name') || (input.name && input.name.toLowerCase().includes('name'))) {
                        nameInput = input;
                    } else if (text.includes('phone') || input.type === 'tel') {
                        phoneInput = input;
                    } else if (text.includes('otp')) {
                        otpInput = input;
                    }
                });

                if (!nameInput && allInputs.length >= 1) nameInput = allInputs[0];
                if (!phoneInput && allInputs.length >= 2) phoneInput = allInputs[1];
                if (!otpInput && allInputs.length >= 3) otpInput = allInputs[2];

                return { nameInput, phoneInput, otpInput };
            }

            let confirmationDispatched = false;
            async function sendAdmissionConfirmation() {
                if (confirmationDispatched) return;
                const { nameInput, phoneInput } = findFormInputs();
                const applicantName = nameInput && nameInput.value.trim() ? nameInput.value.trim() : 'Applicant';
                const rawPhone = phoneInput ? phoneInput.value.replace(/[^0-9]/g, '') : '';
                if (!rawPhone || rawPhone.length < 10) return;

                confirmationDispatched = true;
                try {
                    await fetch(\`\${otpApiBase}/send-confirmation.php\`, {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify({
                            phone: rawPhone,
                            name: applicantName
                        })
                    });
                } catch (err) {
                    console.error('[PayPerWA] Failed to dispatch confirmation:', err);
                }
            }

            window.addEventListener('b24:form:send:success', () => {
                sendAdmissionConfirmation();
            });

            function attachOtpButtons() {
                if (document.getElementById('waSendOtpWrapper')) return;

                const { phoneInput, otpInput } = findFormInputs();
                if (!phoneInput || !otpInput) return;

                const phoneFieldContainer = phoneInput.closest('.b24-form-field') || phoneInput.parentElement;
                const otpFieldContainer = otpInput.closest('.b24-form-field') || otpInput.parentElement;

                const sendWrapper = document.createElement('div');
                sendWrapper.id = 'waSendOtpWrapper';
                sendWrapper.className = 'otp-action-wrapper';
                sendWrapper.innerHTML = \`
                    <button type="button" id="btnSendWaOtp" class="btn-wa-action btn-wa-send">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413z"/>
                        </svg>
                        <span>Get OTP on WhatsApp</span>
                    </button>
                    <div id="waSendStatus" class="wa-status-badge"></div>
                \`;
                phoneFieldContainer.appendChild(sendWrapper);

                const verifyWrapper = document.createElement('div');
                verifyWrapper.id = 'waVerifyOtpWrapper';
                verifyWrapper.className = 'otp-action-wrapper';
                verifyWrapper.style.display = 'none';
                verifyWrapper.innerHTML = \`
                    <button type="button" id="btnVerifyWaOtp" class="btn-wa-action btn-wa-verify">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                            <polyline points="20 6 9 17 4 12"></polyline>
                        </svg>
                        <span>Verify OTP</span>
                    </button>
                    <div id="waVerifyStatus" class="wa-status-badge"></div>
                \`;
                otpFieldContainer.appendChild(verifyWrapper);

                const sendBtn = document.getElementById('btnSendWaOtp');
                const sendStatus = document.getElementById('waSendStatus');
                const verifyBtn = document.getElementById('btnVerifyWaOtp');
                const verifyStatus = document.getElementById('waVerifyStatus');

                sendBtn.addEventListener('click', async () => {
                    const { phoneInput } = findFormInputs();
                    const rawPhone = phoneInput ? phoneInput.value.replace(/[^0-9]/g, '') : '';

                    if (!rawPhone || rawPhone.length < 10) {
                        sendStatus.className = 'wa-status-badge show error';
                        sendStatus.innerText = 'Please enter a valid 10-digit mobile number above.';
                        if (phoneInput) phoneInput.focus();
                        return;
                    }

                    sendBtn.disabled = true;
                    sendStatus.className = 'wa-status-badge show info';
                    sendStatus.innerText = 'Sending OTP to WhatsApp (+91 ' + rawPhone.slice(-10) + ')...';

                    try {
                        const response = await fetch(\`\${otpApiBase}/send-otp.php\`, {
                            method: 'POST',
                            headers: { 'Content-Type': 'application/json' },
                            body: JSON.stringify({ phone: rawPhone })
                        });
                        const contentType = response.headers.get('content-type') || '';
                        if (!contentType.includes('application/json')) {
                            throw new Error('The WhatsApp OTP service returned an invalid response.');
                        }
                        const result = await response.json();

                        if (result.success) {
                            sendStatus.className = 'wa-status-badge show success';
                            sendStatus.innerText = \`WhatsApp OTP sent to +91 \${rawPhone.slice(-10)}! Enter code below.\`;
                            verifyWrapper.style.display = 'block';
                            if (otpInput) {
                                otpInput.value = '';
                                otpInput.scrollIntoView({ behavior: 'smooth', block: 'center' });
                                otpInput.focus();
                            }
                            startCountdown(sendBtn);
                        } else {
                            sendStatus.className = 'wa-status-badge show error';
                            sendStatus.innerText = (result.message || 'Failed to dispatch WhatsApp OTP.');
                            sendBtn.disabled = false;
                        }
                    } catch (err) {
                        console.error('OTP Send error:', err);
                        sendStatus.className = 'wa-status-badge show error';
                        sendStatus.innerText = (err.message || 'Could not reach server.');
                        sendBtn.disabled = false;
                    }
                });

                verifyBtn.addEventListener('click', async () => {
                    const { phoneInput, otpInput } = findFormInputs();
                    const rawPhone = phoneInput ? phoneInput.value.replace(/[^0-9]/g, '') : '';
                    const enteredOtp = otpInput ? otpInput.value.trim() : '';

                    if (!enteredOtp) {
                        verifyStatus.className = 'wa-status-badge show error';
                        verifyStatus.innerText = 'Please enter the code received on WhatsApp.';
                        if (otpInput) otpInput.focus();
                        return;
                    }

                    verifyBtn.disabled = true;
                    verifyStatus.className = 'wa-status-badge show info';
                    verifyStatus.innerText = 'Verifying code...';

                    try {
                        const response = await fetch(\`\${otpApiBase}/verify-otp.php\`, {
                            method: 'POST',
                            headers: { 'Content-Type': 'application/json' },
                            body: JSON.stringify({ phone: rawPhone, otp: enteredOtp })
                        });
                        const contentType = response.headers.get('content-type') || '';
                        if (!contentType.includes('application/json')) {
                            throw new Error('The WhatsApp OTP service returned an invalid response.');
                        }
                        const result = await response.json();

                        if (result.success) {
                            isOtpVerified = true;
                            verifyStatus.style.display = 'none';
                            verifyStatus.className = 'wa-status-badge';
                            verifyStatus.innerHTML = '';

                            verifyBtn.className = 'btn-wa-action btn-wa-verify verified-state';
                            verifyBtn.innerHTML = \`
                                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                                    <polyline points="20 6 9 17 4 12"></polyline>
                                </svg>
                                <span>Verified</span>
                            \`;
                            verifyBtn.disabled = true;
                            sendBtn.style.display = 'none';
                            sendStatus.style.display = 'none';
                            if (otpInput) otpInput.readOnly = true;
                            if (phoneInput) phoneInput.readOnly = true;
                        } else {
                            verifyBtn.disabled = false;
                            verifyStatus.className = 'wa-status-badge show error';
                            verifyStatus.innerText = (result.message || 'Incorrect OTP code. Please check WhatsApp.');
                            if (otpInput) otpInput.focus();
                        }
                    } catch (err) {
                        verifyBtn.disabled = false;
                        verifyStatus.className = 'wa-status-badge show error';
                        verifyStatus.innerText = 'Error verifying OTP code.';
                    }
                });

                const submitBtn = document.querySelector('.b24-form-container button[type="submit"]') ||
                                  document.querySelector('.b24-form-btn');
                if (submitBtn) {
                    submitBtn.addEventListener('click', (e) => {
                        if (!isOtpVerified) {
                            e.preventDefault();
                            e.stopPropagation();
                            alert('Please verify your mobile number with WhatsApp OTP before submitting.');
                            if (otpInput) {
                                otpInput.scrollIntoView({ behavior: 'smooth', block: 'center' });
                                otpInput.focus();
                            }
                            return false;
                        }
                        sendAdmissionConfirmation();
                    }, true);
                }
            }

            function startCountdown(btn) {
                let sec = 45;
                clearInterval(countdownTimer);
                countdownTimer = setInterval(() => {
                    sec--;
                    if (sec > 0) {
                        btn.innerHTML = \`<span>Resend OTP in \${sec}s</span>\`;
                    } else {
                        clearInterval(countdownTimer);
                        btn.disabled = false;
                        btn.innerHTML = \`
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413z"/>
                            </svg>
                            <span>Resend OTP</span>
                        \`;
                    }
                }, 1000);
            }

            const pollInterval = setInterval(() => {
                attachOtpButtons();
                if (document.getElementById('waSendOtpWrapper')) {
                    clearInterval(pollInterval);
                }
            }, 400);

            const observer = new MutationObserver(attachOtpButtons);
            observer.observe(document.body, { childList: true, subtree: true });
        })();
    </script>

</body>
    </html>
  `;
};

// Export PageHeader for use in other components
export { PageHeader };
