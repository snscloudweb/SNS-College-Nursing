import { PageHeader } from '../components/page-header'

export const FacilitiesPage = () => {
    return `
    ${PageHeader(
        'Nursing Excellence Infrastructure',
        'Advanced clinical laboratories and holistic development centers designed for the next generation of healthcare leaders',
        '/assets/images/image.png',
        'Facilities'
    )}

    <!-- Student Life (SPINE) -->
    <section class="py-24 bg-gray-50">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div class="text-center mb-16">
                <span class="text-orange-600 font-bold tracking-wider uppercase text-sm mb-2 block">Student Life</span>
                <h2 class="text-4xl font-bold text-gray-900 mb-4">SNS SPINE Activity Center</h2>
                <p class="text-xl text-gray-600 max-w-3xl mx-auto">
                    A 5-level world-class activity center for sports, arts, entertainment, and wellness—designed to nurture holistic growth.
                </p>
            </div>

            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                <!-- Swimming Pool -->
                <div class="bg-white rounded-2xl overflow-hidden shadow-lg border border-gray-100 group hover:-translate-y-2 transition duration-300">
                    <div class="h-48 bg-gray-200 overflow-hidden">
                        <img src="/assets/images/image copy.png" alt="Swimming Pool" class="w-full h-full object-cover">
                    </div>
                    <div class="p-6">
                        <h3 class="font-bold text-xl mb-2">Swimming Pool</h3>
                        <p class="text-gray-600 text-sm">Professional-grade swimming pool with trained coaches. Swimming regularly lowers stress, reduces anxiety, and builds physical endurance.</p>
                    </div>
                </div>

                <!-- Indoor Cricket -->
                <div class="bg-white rounded-2xl overflow-hidden shadow-lg border border-gray-100 group hover:-translate-y-2 transition duration-300">
                    <div class="h-48 bg-gray-200 overflow-hidden">
                        <img src="/assets/images/image copy 2.png" alt="Indoor Cricket Center" class="w-full h-full object-cover">
                    </div>
                    <div class="p-6">
                        <h3 class="font-bold text-xl mb-2">Indoor Cricket Center</h3>
                        <p class="text-gray-600 text-sm">All-weather cricket pitch with bowling machines and nets. Professional coaching available for all skill levels, day or night.</p>
                    </div>
                </div>

                <!-- Fitness Center -->
                <div class="bg-white rounded-2xl overflow-hidden shadow-lg border border-gray-100 group hover:-translate-y-2 transition duration-300">
                    <div class="h-48 bg-gray-200 overflow-hidden">
                        <img src="/assets/images/image copy 7.png" alt="Fitness Center" class="w-full h-full object-cover">
                    </div>
                    <div class="p-6">
                        <h3 class="font-bold text-xl mb-2">Fitness Center</h3>
                        <p class="text-gray-600 text-sm">Fully-equipped gym with treadmills, strength machines, weights, and boxing kits to ensure students stay healthy and toned.</p>
                    </div>
                </div>

                <!-- Music Studio -->
                <div class="bg-white rounded-2xl overflow-hidden shadow-lg border border-gray-100 group hover:-translate-y-2 transition duration-300">
                    <div class="h-48 bg-gray-200 overflow-hidden">
                        <img src="/assets/images/image copy 2.png" alt="Music Studio" class="w-full h-full object-cover">
                    </div>
                    <div class="p-6">
                        <h3 class="font-bold text-xl mb-2">Music Studio</h3>
                        <p class="text-gray-600 text-sm">Professional music studio with recording equipment and instruments. A space for students to compose, practice, and create.</p>
                    </div>
                </div>

                <!-- Dance Studio -->
                <div class="bg-white rounded-2xl overflow-hidden shadow-lg border border-gray-100 group hover:-translate-y-2 transition duration-300">
                    <div class="h-48 bg-gray-200 overflow-hidden">
                        <img src="/assets/images/image copy 3.png" alt="Beats Dance Studio" class="w-full h-full object-cover">
                    </div>
                    <div class="p-6">
                        <h3 class="font-bold text-xl mb-2">Dance Studio</h3>
                        <p class="text-gray-600 text-sm">Dedicated space for various dance styles—from classical to contemporary. Enriching life through movement and expression.</p>
                    </div>
                </div>

                <!-- Art Room -->
                <div class="bg-white rounded-2xl overflow-hidden shadow-lg border border-gray-100 group hover:-translate-y-2 transition duration-300">
                    <div class="h-48 bg-gray-200 overflow-hidden">
                        <img src="/assets/images/image copy 3.png" alt="Art Studio" class="w-full h-full object-cover">
                    </div>
                    <div class="p-6">
                        <h3 class="font-bold text-xl mb-2">Art Studio</h3>
                        <p class="text-gray-600 text-sm">Creative space for drawing, painting, and sculpting. Allowing students to visualize concepts and express emotions.</p>
                    </div>
                </div>

                <!-- Bioskop Theater -->
                <div class="bg-white rounded-2xl overflow-hidden shadow-lg border border-gray-100 group hover:-translate-y-2 transition duration-300">
                    <div class="h-48 bg-gray-200 overflow-hidden">
                        <img src="/assets/images/image copy.png" alt="Bioskop Theater" class="w-full h-full object-cover">
                    </div>
                    <div class="p-6">
                        <h3 class="font-bold text-xl mb-2">Bioskop Theater</h3>
                        <p class="text-gray-600 text-sm">Compact digital theater with superior sound and projection. A unique venue for educational films and entertainment.</p>
                    </div>
                </div>

                <!-- Gaming Arena -->
                <div class="bg-white rounded-2xl overflow-hidden shadow-lg border border-gray-100 group hover:-translate-y-2 transition duration-300">
                    <div class="h-48 bg-gray-200 overflow-hidden">
                        <img src="/assets/images/image copy 7.png" alt="Gaming Arena" class="w-full h-full object-cover">
                    </div>
                    <div class="p-6">
                        <h3 class="font-bold text-xl mb-2">Gaming Arena</h3>
                        <p class="text-gray-600 text-sm">State-of-the-art gaming space for recreational and competitive esports, fostering strategic thinking and teamwork.</p>
                    </div>
                </div>

                <!-- Rooftop Restaurant -->
                <div class="bg-white rounded-2xl overflow-hidden shadow-lg border border-gray-100 group hover:-translate-y-2 transition duration-300">
                    <div class="h-48 bg-gray-200 overflow-hidden">
                        <img src="/assets/images/image copy 5.png" alt="Rooftop Dinning" class="w-full h-full object-cover">
                    </div>
                    <div class="p-6">
                        <h3 class="font-bold text-xl mb-2">Rooftop Dinning</h3>
                        <p class="text-gray-600 text-sm">Fine dining experience with healthy, seasonal meals. A perfect setting for community interaction and relaxation.</p>
                    </div>
                </div>
            </div>
        </div>
    </section>

    <!-- Academic Infrastructure -->
    <section class="py-24 bg-white">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div class="text-center mb-16">
                <span class="text-blue-600 font-bold tracking-wider uppercase text-sm mb-2 block">Academic Ecosystem</span>
                <h2 class="text-4xl font-bold text-gray-900 mb-6">Academic Infrastructure</h2>
                <p class="text-xl text-gray-600 max-w-2xl mx-auto">Modern learning spaces designed to foster innovation and collaboration.</p>
            </div>

            <div class="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                <div class="bg-gray-50 rounded-xl p-8 text-center hover:shadow-lg transition">
                    <div class="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6 text-blue-600">
                        <i class="fas fa-chalkboard-user text-3xl"></i>
                    </div>
                    <h3 class="font-bold text-gray-900 text-lg mb-2">Nursing Labs</h3>
                    <p class="text-sm text-gray-600">Simulated clinical environment with smart monitoring</p>
                </div>
                <div class="bg-gray-50 rounded-xl p-8 text-center hover:shadow-lg transition">
                    <div class="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6 text-green-600">
                        <i class="fas fa-microscope text-3xl"></i>
                    </div>
                    <h3 class="font-bold text-gray-900 text-lg mb-2">Specialized Labs</h3>
                    <p class="text-sm text-gray-600">Anatomy, Physiology & Clinical Nutrition labs</p>
                </div>
                <div class="bg-gray-50 rounded-xl p-8 text-center hover:shadow-lg transition">
                    <div class="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-6 text-orange-600">
                        <i class="fas fa-laptop-code text-3xl"></i>
                    </div>
                    <h3 class="font-bold text-gray-900 text-lg mb-2">Computer Labs</h3>
                    <p class="text-sm text-gray-600">State-of-the-art computing facilities</p>
                </div>
                <div class="bg-gray-50 rounded-xl p-8 text-center hover:shadow-lg transition">
                    <div class="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6 text-blue-600">
                        <i class="fas fa-book-open text-3xl"></i>
                    </div>
                    <h3 class="font-bold text-gray-900 text-lg mb-2">Library</h3>
                    <p class="text-sm text-gray-600">Comprehensive resource collection</p>
                </div>
            </div>
        </div>
    </section>

    <!-- CTA Section -->
    <section class="py-20 bg-gradient-to-r from-orange-600 to-red-600 text-white">
        <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 class="text-4xl lg:text-5xl font-bold mb-4">
                Begin Your Journey in Healthcare Excellence
            </h2>
            <p class="text-xl opacity-90 mb-8 font-medium">
                Admissions open for Academic Year 2026-27. Secure your seat at Coimbatore's premier nursing college.
            </p>
            <div class="flex flex-col sm:flex-row gap-4 justify-center">
                <a href="/admissions" class="bg-white text-orange-600 hover:bg-gray-100 px-8 py-4 rounded-xl font-bold text-lg transition shadow-xl">
                    <i class="fas fa-pen-to-square mr-2"></i>
                    Apply for Admission
                </a>
                <a href="/contact" class="bg-white/20 backdrop-blur-lg hover:bg-white/30 text-white px-8 py-4 rounded-xl font-bold text-lg transition">
                    <i class="fas fa-hospital mr-2"></i>
                    Visit Clinical Campus
                </a>
            </div>
        </div>
    </section>
    `;
};
