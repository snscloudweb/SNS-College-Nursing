import { PageHeader } from '../components/page-header'

// Events & Celebrations Page
export const EventsPage = () => {
    return `
    ${PageHeader(
        'Events & Celebrations',
        'Fostering community, professional growth, and cultural heritage at SNS College of Nursing',
        '/assets/images/events_hero.png',
        'Events'
    )}

    <section class="py-16 bg-gray-50">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                <!-- 1. Health Campaign -->
                <div class="relative h-[450px] rounded-3xl overflow-hidden bg-black group shadow-xl">
                    <img src="/assets/images/health-campaign.jpg" alt="Health Campaign" class="absolute inset-0 w-full h-full object-cover opacity-80 group-hover:scale-110 transition duration-700">
                    <div class="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent"></div>
                    <span class="absolute top-5 left-5 px-3.5 py-1.5 rounded-full text-[11px] font-extrabold uppercase tracking-wider bg-sky-600 text-white z-10">Awareness Day</span>
                    <div class="absolute bottom-0 left-0 right-0 p-7 text-white z-10">
                        <h3 class="text-2xl font-bold mb-2">Health Campaign</h3>
                        <p class="text-sm text-gray-200 mb-4 leading-relaxed">Spreading awareness and providing essential healthcare services to the community through our dedicated team.</p>
                        <a href="https://www.instagram.com/p/DNj1YvbT4PI/?img_index=4" target="_blank" class="inline-flex items-center gap-2 px-4 py-2 bg-white text-black rounded-lg text-xs font-bold hover:bg-pink-600 hover:text-white transition">
                            Read More <i class="fas fa-arrow-right"></i>
                        </a>
                    </div>
                </div>

                <!-- 2. Candle Ceremony -->
                <div class="relative h-[450px] rounded-3xl overflow-hidden bg-black group shadow-xl">
                    <img src="/assets/images/WhatsApp Image 2026-03-04 at 10.22.51 AM.jpeg" alt="Candle Ceremony" class="absolute inset-0 w-full h-full object-cover opacity-80 group-hover:scale-110 transition duration-700">
                    <div class="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent"></div>
                    <span class="absolute top-5 left-5 px-3.5 py-1.5 rounded-full text-[11px] font-extrabold uppercase tracking-wider bg-blue-500 text-white z-10">Clinical Event</span>
                    <div class="absolute bottom-0 left-0 right-0 p-7 text-white z-10">
                        <h3 class="text-2xl font-bold mb-2">Candle Ceremony</h3>
                        <p class="text-sm text-gray-200 mb-4 leading-relaxed">A solemn event marking the dedication and commitment of nursing students to their professional calling.</p>
                        <a href="https://www.instagram.com/p/CfXoPrfBfC1/" target="_blank" class="inline-flex items-center gap-2 px-4 py-2 bg-white text-black rounded-lg text-xs font-bold hover:bg-pink-600 hover:text-white transition">
                            Read More <i class="fas fa-arrow-right"></i>
                        </a>
                    </div>
                </div>

                <!-- 3. Nutrition Fest -->
                <div class="relative h-[450px] rounded-3xl overflow-hidden bg-black group shadow-xl">
                    <img src="/assets/images/image copy 12.png" alt="Nutrition Fest" class="absolute inset-0 w-full h-full object-cover opacity-80 group-hover:scale-110 transition duration-700">
                    <div class="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent"></div>
                    <span class="absolute top-5 left-5 px-3.5 py-1.5 rounded-full text-[11px] font-extrabold uppercase tracking-wider bg-amber-600 text-white z-10">Festival</span>
                    <div class="absolute bottom-0 left-0 right-0 p-7 text-white z-10">
                        <h3 class="text-2xl font-bold mb-2">Nutrition Fest</h3>
                        <p class="text-sm text-gray-200 mb-4 leading-relaxed">Promoting healthy eating habits and nutrition awareness among students and the local community.</p>
                        <a href="https://www.facebook.com/snsinstitutions/posts/sns-college-of-nursing-and-the-department-of-catering-science-and-management-of-/5765875903494678/" target="_blank" class="inline-flex items-center gap-2 px-4 py-2 bg-white text-black rounded-lg text-xs font-bold hover:bg-pink-600 hover:text-white transition">
                            Read More <i class="fas fa-arrow-right"></i>
                        </a>
                    </div>
                </div>

                <!-- 4. International Nurses Day -->
                <div class="relative h-[450px] rounded-3xl overflow-hidden bg-black group shadow-xl">
                    <img src="/assets/images/image copy 15.png" alt="International Nurses Day" class="absolute inset-0 w-full h-full object-cover opacity-80 group-hover:scale-110 transition duration-700">
                    <div class="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent"></div>
                    <span class="absolute top-5 left-5 px-3.5 py-1.5 rounded-full text-[11px] font-extrabold uppercase tracking-wider bg-blue-600 text-white z-10">Healthcare Day</span>
                    <div class="absolute bottom-0 left-0 right-0 p-7 text-white z-10">
                        <h3 class="text-2xl font-bold mb-2">International Nurses Day</h3>
                        <p class="text-sm text-gray-200 mb-4 leading-relaxed">Celebrating the dedication, compassion, and invaluable contributions of nurses in delivering quality healthcare and saving lives.</p>
                        <a href="https://www.instagram.com/p/DJiJDjHzv0Q/" target="_blank" class="inline-flex items-center gap-2 px-4 py-2 bg-white text-black rounded-lg text-xs font-bold hover:bg-pink-600 hover:text-white transition">
                            Read More <i class="fas fa-arrow-right"></i>
                        </a>
                    </div>
                </div>

                <!-- 5. International Yoga Day -->
                <div class="relative h-[450px] rounded-3xl overflow-hidden bg-black group shadow-xl">
                    <img src="/assets/images/yoga-day.jpg" alt="International Yoga Day" class="absolute inset-0 w-full h-full object-cover opacity-80 group-hover:scale-110 transition duration-700">
                    <div class="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent"></div>
                    <span class="absolute top-5 left-5 px-3.5 py-1.5 rounded-full text-[11px] font-extrabold uppercase tracking-wider bg-green-600 text-white z-10">Wellness</span>
                    <div class="absolute bottom-0 left-0 right-0 p-7 text-white z-10">
                        <h3 class="text-2xl font-bold mb-2">International Yoga Day</h3>
                        <p class="text-sm text-gray-200 mb-4 leading-relaxed">Celebrating health and mindfulness through yoga, fostering physical and mental well-being for our students.</p>
                        <a href="https://www.instagram.com/p/CfEMym2p-oj/?img_index=5" target="_blank" class="inline-flex items-center gap-2 px-4 py-2 bg-white text-black rounded-lg text-xs font-bold hover:bg-pink-600 hover:text-white transition">
                            Read More <i class="fas fa-arrow-right"></i>
                        </a>
                    </div>
                </div>

                <!-- 6. Farewell Event -->
                <div class="relative h-[450px] rounded-3xl overflow-hidden bg-black group shadow-xl">
                    <img src="/assets/images/image copy 14.png" alt="Farewell Event" class="absolute inset-0 w-full h-full object-cover opacity-80 group-hover:scale-110 transition duration-700">
                    <div class="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent"></div>
                    <span class="absolute top-5 left-5 px-3.5 py-1.5 rounded-full text-[11px] font-extrabold uppercase tracking-wider bg-purple-600 text-white z-10">Farewell</span>
                    <div class="absolute bottom-0 left-0 right-0 p-7 text-white z-10">
                        <h3 class="text-2xl font-bold mb-2">Farewell Event</h3>
                        <p class="text-sm text-gray-200 mb-4 leading-relaxed">A heartfelt farewell event celebrating the memories and achievements of our graduating students.</p>
                        <a href="https://www.instagram.com/p/DMZLAxMzi94/?img_index=1" target="_blank" class="inline-flex items-center gap-2 px-4 py-2 bg-white text-black rounded-lg text-xs font-bold hover:bg-pink-600 hover:text-white transition">
                            Read More <i class="fas fa-arrow-right"></i>
                        </a>
                    </div>
                </div>
            </div>
        </div>
    </section>

    <!-- CTA Section -->
    <section class="py-16 bg-white">
        <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 class="text-4xl font-bold text-gray-900 mb-6">Be Part of Our Vibrant Community</h2>
            <p class="text-xl text-gray-600 mb-8">
                Join SNS College of Nursing and create professional networks and lifelong memories!
            </p>
            <a href="/admissions" class="inline-flex items-center bg-pink-600 hover:bg-pink-700 text-white px-8 py-4 rounded-xl font-bold text-lg shadow-xl transition transform hover:-translate-y-1">
                <i class="fas fa-pen-to-square mr-2"></i>
                Apply for Admission
            </a>
        </div>
    </section>
  `;
};
