import { PageHeader } from '../components/page-header'

// Success Stories Page
export const SuccessStoriesPage = () => {
    return `
    ${PageHeader(
        'Success Stories',
        'Celebrating the inspiring journeys and outstanding achievements of our nursing students',
        '/assets/images/success-stories-hero.jpg',
        'Success Stories'
    )}

    <!-- Featured Story Section -->
    <section class="py-14 bg-white">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div class="bg-orange-50 rounded-2xl overflow-hidden shadow-xl flex flex-col lg:flex-row items-stretch min-h-[350px]">
                <div class="lg:w-1/2 h-[300px] lg:h-auto overflow-hidden relative">
                    <img src="/assets/images/nursing-hero-group.jpg" alt="Featured Success Story" class="w-full h-full object-cover">
                </div>
                <div class="lg:w-1/2 p-8 md:p-10 flex flex-col justify-center">
                    <span class="inline-flex items-center gap-2 bg-pink-600 text-white text-xs font-bold uppercase px-5 py-2 rounded-full w-fit mb-5">
                        <i class="fas fa-star text-[10px]"></i> Featured Story
                    </span>
                    <h2 class="text-3xl md:text-4xl font-bold text-gray-900 mb-5 leading-tight">
                        Paramedical Induction & ARP Awards 2025
                    </h2>
                    <p class="text-gray-600 text-base md:text-lg leading-relaxed mb-6">
                        The 2025–26 academic year began with a vibrant and inspiring celebration at SNS Institutions, marking a memorable start for the new batch of students. The event warmly welcomed over 200 freshers from Allied Health Sciences, Pharmacy, Nursing, and Physiotherapy.
                    </p>
                    <div class="flex flex-wrap gap-4 text-sm font-semibold text-gray-400 mb-6">
                        <span class="text-pink-600">SNS Institutions</span>
                        <span>•</span>
                        <span>Induction Programme</span>
                        <span>•</span>
                        <span>Dec 2024</span>
                    </div>
                    <a href="https://www.instagram.com/p/DQk08PjE4fW/?img_index=4" target="_blank" class="text-pink-600 font-semibold text-base flex items-center gap-2 hover:gap-3 transition-all">
                        Read Full Story <i class="fas fa-arrow-right text-sm"></i>
                    </a>
                </div>
            </div>
        </div>
    </section>

    <!-- Stories Grid -->
    <section class="py-16 pb-24 bg-gray-50">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
                <!-- Story 1: Global Placements -->
                <div class="bg-white rounded-[2rem] overflow-hidden shadow-xl flex flex-col">
                    <div class="h-64 overflow-hidden relative">
                        <img src="/assets/images/nursing-hero-group.jpg" alt="Global Placements" class="w-full h-full object-cover">
                        <span class="absolute top-4 left-4 bg-pink-600 text-white text-[10px] font-black uppercase tracking-widest px-4 py-1.5 rounded-full z-10">Placement</span>
                    </div>
                    <div class="p-8 flex-1 flex flex-col">
                        <h3 class="text-2xl font-bold text-gray-900 mb-4 leading-tight">USA & UK Placements – Alumni Globally Recognized</h3>
                        <p class="text-gray-600 text-sm leading-relaxed mb-8 flex-1">
                            Our graduates are making significant impact in prestigious healthcare systems across the United States and the UK. SNS College of Nursing ensures that our students are globally competent, providing them with international exposure and placement assistance.
                        </p>
                        <div class="flex items-center justify-between mt-auto pt-6 border-t border-gray-100">
                            <span class="text-xs font-bold text-gray-400"><i class="fas fa-calendar-alt text-pink-600 mr-1"></i> Jan 2025</span>
                            <a href="https://www.instagram.com/snsinstitutions/" target="_blank" class="text-pink-600 font-extrabold text-sm flex items-center gap-2">Read More <i class="fas fa-arrow-right text-xs"></i></a>
                        </div>
                    </div>
                </div>

                <!-- Story 2: Community Outreach -->
                <div class="bg-white rounded-[2rem] overflow-hidden shadow-xl flex flex-col">
                    <div class="h-64 overflow-hidden relative">
                        <img src="/assets/images/WhatsApp Image 2026-03-04 at 10.25.04 AM.jpeg" alt="Community Outreach" class="w-full h-full object-cover">
                        <span class="absolute top-4 left-4 bg-pink-600 text-white text-[10px] font-black uppercase tracking-widest px-4 py-1.5 rounded-full z-10">Impact</span>
                    </div>
                    <div class="p-8 flex-1 flex flex-col">
                        <h3 class="text-2xl font-bold text-gray-900 mb-4 leading-tight">Social Responsibility – Community Outreach Excellence</h3>
                        <p class="text-gray-600 text-sm leading-relaxed mb-8 flex-1">
                            True nursing begins with community service. Our students actively participate in health awareness camps, rural healthcare initiatives, and preventive medicine workshops across Coimbatore.
                        </p>
                        <div class="flex items-center justify-between mt-auto pt-6 border-t border-gray-100">
                            <span class="text-xs font-bold text-gray-400"><i class="fas fa-calendar-alt text-pink-600 mr-1"></i> Feb 2025</span>
                            <a href="https://www.instagram.com/snsinstitutions/" target="_blank" class="text-pink-600 font-extrabold text-sm flex items-center gap-2">Read More <i class="fas fa-arrow-right text-xs"></i></a>
                        </div>
                    </div>
                </div>

                <!-- Story 3: Sports Champions -->
                <div class="bg-white rounded-[2rem] overflow-hidden shadow-xl flex flex-col">
                    <div class="h-64 overflow-hidden relative">
                        <img src="/assets/images/WhatsApp Image 2026-03-04 at 10.15.52 AM.jpeg" alt="Sports Achievement" class="w-full h-full object-cover">
                        <span class="absolute top-4 left-4 bg-pink-600 text-white text-[10px] font-black uppercase tracking-widest px-4 py-1.5 rounded-full z-10">Sports</span>
                    </div>
                    <div class="p-8 flex-1 flex flex-col">
                        <h3 class="text-2xl font-bold text-gray-900 mb-4 leading-tight">Inter-University Sports – Holistic Excellence</h3>
                        <p class="text-gray-600 text-sm leading-relaxed mb-8 flex-1">
                            Excellence at SNS goes beyond the classroom. Our nursing students have consistently brought home trophies from state-level Inter-University Sports meets, demonstrating exceptional team spirit and physical fitness.
                        </p>
                        <div class="flex items-center justify-between mt-auto pt-6 border-t border-gray-100">
                            <span class="text-xs font-bold text-gray-400"><i class="fas fa-calendar-alt text-pink-600 mr-1"></i> Mar 2025</span>
                            <a href="https://www.instagram.com/snsinstitutions/" target="_blank" class="text-pink-600 font-extrabold text-sm flex items-center gap-2">Read More <i class="fas fa-arrow-right text-xs"></i></a>
                        </div>
                    </div>
                </div>

                <!-- Story 4: Top Placements -->
                <div class="bg-white rounded-[2rem] overflow-hidden shadow-xl flex flex-col">
                    <div class="h-64 overflow-hidden relative">
                        <img src="/assets/images/nursing-hero-students.jpg" alt="Placement Success" class="w-full h-full object-cover">
                        <span class="absolute top-4 left-4 bg-pink-600 text-white text-[10px] font-black uppercase tracking-widest px-4 py-1.5 rounded-full z-10">Placement</span>
                    </div>
                    <div class="p-8 flex-1 flex flex-col">
                        <h3 class="text-2xl font-bold text-gray-900 mb-4 leading-tight">Top Hospital Placements – Apollo & Fortis Network</h3>
                        <p class="text-gray-600 text-sm leading-relaxed mb-8 flex-1">
                            We take immense pride in our students being recruited by India's top super-specialty hospital chains including Apollo, Fortis, and Max Healthcare.
                        </p>
                        <div class="flex items-center justify-between mt-auto pt-6 border-t border-gray-100">
                            <span class="text-xs font-bold text-gray-400"><i class="fas fa-calendar-alt text-pink-600 mr-1"></i> Apr 2025</span>
                            <a href="https://www.instagram.com/snsinstitutions/" target="_blank" class="text-pink-600 font-extrabold text-sm flex items-center gap-2">Read More <i class="fas fa-arrow-right text-xs"></i></a>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>

    <!-- Main CTA Section -->
    <section class="py-20 bg-pink-600 text-white">
        <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 class="text-4xl lg:text-5xl font-bold mb-4">Begin Your Journey in Healthcare Excellence</h2>
            <p class="text-xl opacity-90 mb-8 font-medium">
                Admissions open for Academic Year 2026-27. Secure your seat at Coimbatore's premier nursing college.
            </p>
            <div class="flex flex-col sm:flex-row gap-4 justify-center">
                <a href="/admissions" class="bg-white text-pink-600 hover:bg-gray-100 px-8 py-4 rounded-xl font-bold text-lg transition shadow-xl">
                    <i class="fas fa-pen-to-square mr-2"></i>Apply for Admission
                </a>
                <a href="/contact" class="bg-white/20 backdrop-blur-lg hover:bg-white/30 text-white px-8 py-4 rounded-xl font-bold text-lg transition border border-white/30">
                    <i class="fas fa-hospital mr-2"></i>Visit Clinical Campus
                </a>
            </div>
        </div>
    </section>
  `;
};
