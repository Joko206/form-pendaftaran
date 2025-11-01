import React from 'react';
import { Link } from 'react-router-dom';
import { Rocket, BookOpen, Clock, CheckCircle, Users, Star, ArrowRight } from 'lucide-react';

const Home = () => {
  const packages = [
    {
      name: 'Basic',
      price: 'Rp 500.000',
      description: 'Cocok untuk pemula',
      features: [
        '4x Pertemuan',
        'Materi Basic', 
        'Tutor Online',
        'Grup WhatsApp'
      ],
      color: 'from-blue-500 to-blue-600',
      bgColor: 'bg-blue-50',
      borderColor: 'border-blue-200',
      buttonColor: 'bg-blue-600 hover:bg-blue-700'
    },
    {
      name: 'Regular',
      price: 'Rp 800.000',
      description: 'Paket paling populer',
      features: [
        '8x Pertemuan',
        'Materi Komprehensif',
        'Tutor Online & Offline', 
        'Grup Eksklusif',
        'Tugas & Quiz'
      ],
      color: 'from-green-500 to-green-600',
      bgColor: 'bg-green-50',
      borderColor: 'border-green-200',
      buttonColor: 'bg-green-600 hover:bg-green-700',
      popular: true
    },
    {
      name: 'Premium',
      price: 'Rp 1.200.000',
      description: 'Layanan premium lengkap',
      features: [
        '12x Pertemuan',
        'Materi Lengkap',
        'Tutor Pribadi',
        'Konsultasi 24/7',
        'Sertifikat',
        'Career Guidance'
      ],
      color: 'from-purple-500 to-purple-600',
      bgColor: 'bg-purple-50',
      borderColor: 'border-purple-200',
      buttonColor: 'bg-purple-600 hover:bg-purple-700'
    }
  ];

  const features = [
    {
      icon: BookOpen,
      title: 'Tutor Berpengalaman',
      description: 'Tutor-tutor kami telah berpengalaman mengajar dan sertifikasi di bidangnya',
      color: 'text-blue-600',
      bgColor: 'bg-blue-100'
    },
    {
      icon: Clock,
      title: 'Fleksibel',
      description: 'Jadwal yang fleksibel, online/offline, sesuai dengan kesibukanmu',
      color: 'text-green-600',
      bgColor: 'bg-green-100'
    },
    {
      icon: CheckCircle,
      title: 'Hasil Terjamin',
      description: 'Sistem pembelajaran yang terbukti efektif dengan tracking progress',
      color: 'text-purple-600',
      bgColor: 'bg-purple-100'
    }
  ];

  const stats = [
    { number: '10,000+', label: 'Siswa Aktif' },
    { number: '500+', label: 'Tutor Berkualitas' },
    { number: '50+', label: 'Mata Kuliah' },
    { number: '95%', label: 'Tingkat Kepuasan' }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="bg-white shadow-sm border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <BookOpen className="h-8 w-8 text-blue-600" />
              <span className="ml-2 text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">CoolYeah</span>
            </div>
            <div className="flex items-center space-x-4">
              <Link
                to="/admin"
                className="text-gray-600 hover:text-gray-900 font-medium"
              >
                Admin
              </Link>
              <Link
                to="/daftar"
                className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg font-medium transition-colors"
              >
                Daftar Sekarang
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative py-20 px-4 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50"></div>
        <div className="relative max-w-7xl mx-auto">
          <div className="text-center">
            <div className="flex justify-center mb-8">
              <div className="bg-gradient-to-r from-blue-600 to-purple-600 p-4 rounded-2xl">
                <Rocket className="h-12 w-12 text-white" />
              </div>
            </div>
            <h1 className="text-5xl md:text-7xl font-bold text-gray-900 mb-6 leading-tight">
              Daftar Kelas CoolYeah dan
              <span className="block bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                Tingkatkan Skill-mu 🚀
              </span>
            </h1>
            <p className="text-xl text-gray-600 mb-12 max-w-3xl mx-auto leading-relaxed">
              Platform pembelajaran online terpercaya untuk mahasiswa dan pelajar. 
              Dapatkan bimbingan langsung dari tutor berpengalaman dengan paket fleksibel sesuai kebutuhanmu.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Link
                to="/daftar"
                className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-xl text-lg font-semibold transition-all transform hover:scale-105 flex items-center shadow-lg"
              >
                Mulai Daftar Sekarang
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
              <div className="flex items-center text-gray-600">
                <Star className="h-5 w-5 text-yellow-400 mr-1" />
                <span>4.9/5 dari 10,000+ siswa</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-blue-600 mb-2">{stat.number}</div>
                <div className="text-gray-600 font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Package Options */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Pilih Paket yang Tepat
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Setiap paket dirancang khusus untuk memenuhi kebutuhan belajarmu dengan harga yang terjangkau
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8 lg:gap-12">
            {packages.map((pkg, index) => (
              <div
                key={index}
                className={`relative bg-white rounded-3xl shadow-xl border-2 ${pkg.borderColor} hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 ${
                  pkg.popular ? 'scale-105 md:scale-110' : ''
                }`}
              >
                {pkg.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <span className="bg-gradient-to-r from-green-500 to-green-600 text-white px-6 py-2 rounded-full text-sm font-bold shadow-lg">
                      Paling Populer
                    </span>
                  </div>
                )}
                
                <div className="p-8">
                  <div className="text-center mb-8">
                    <div className={`inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r ${pkg.color} rounded-2xl mb-4`}>
                      <BookOpen className="h-8 w-8 text-white" />
                    </div>
                    <h3 className="text-2xl font-bold text-gray-900 mb-2">{pkg.name}</h3>
                    <p className="text-gray-600 mb-4">{pkg.description}</p>
                    <div className="text-4xl font-bold bg-gradient-to-r ${pkg.color} bg-clip-text text-transparent mb-6">
                      {pkg.price}
                    </div>
                  </div>
                  
                  <ul className="space-y-4 mb-8">
                    {pkg.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center">
                        <CheckCircle className="h-5 w-5 text-green-500 mr-3 flex-shrink-0" />
                        <span className="text-gray-700">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  
                  <Link
                    to="/daftar"
                    className={`w-full ${pkg.buttonColor} text-white py-4 px-6 rounded-xl font-semibold text-center transition-all duration-300 hover:shadow-lg transform hover:scale-105 flex items-center justify-center`}
                  >
                    Pilih Paket Ini
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Mengapa Memilih CoolYeah?
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Kami berkomitmen memberikan pengalaman belajar terbaik untuk kesuksesan akademismu
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="text-center bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-shadow">
                <div className={`inline-flex items-center justify-center w-16 h-16 ${feature.bgColor} rounded-2xl mb-6`}>
                  <feature.icon className={`h-8 w-8 ${feature.color}`} />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">{feature.title}</h3>
                <p className="text-gray-600 leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Kata Mereka
            </h2>
            <p className="text-xl text-gray-600">
              Testimoni dari siswa-siswa CoolYeah
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                name: 'Sari Dewi',
                university: 'Universitas Indonesia',
                message: 'CoolYeah sangat membantu saya memahami materi kalkulus. Tutor-nya ramah dan объяснения sangat jelas.',
                rating: 5
              },
              {
                name: 'Ahmad Rizki',
                university: 'ITB',
                message: 'Package premium worth it banget! Tutor pribadi dan konsultasi 24/7 benar-benar membantu.',
                rating: 5
              },
              {
                name: 'Maya Putri',
                university: 'UGM',
                message: 'Sistem pembelajaran yang fleksibel, cocok dengan jadwal saya yang padat. Highly recommended!',
                rating: 5
              }
            ].map((testimonial, index) => (
              <div key={index} className="bg-white p-6 rounded-2xl shadow-lg">
                <div className="flex mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                  ))}
                </div>
                <p className="text-gray-700 mb-4 italic">"{testimonial.message}"</p>
                <div className="flex items-center">
                  <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-white font-bold mr-4">
                    {testimonial.name.charAt(0)}
                  </div>
                  <div>
                    <div className="font-semibold text-gray-900">{testimonial.name}</div>
                    <div className="text-sm text-gray-600">{testimonial.university}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-700">
        <div className="max-w-4xl mx-auto text-center px-4">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Siap Meningkatkan Skill Akademikmu?
          </h2>
          <p className="text-xl text-blue-100 mb-10 leading-relaxed">
            Bergabunglah dengan ribuan pelajar yang telah merasakan manfaat pembelajaran di CoolYeah. 
            Mulai transformasi akademismu hari ini!
          </p>
          <Link
            to="/daftar"
            className="inline-flex items-center bg-white hover:bg-gray-100 text-blue-600 px-10 py-5 rounded-xl text-lg font-bold transition-all transform hover:scale-105 shadow-lg"
          >
            Mulai Daftar Sekarang
            <ArrowRight className="ml-3 h-6 w-6" />
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8">
            <div className="md:col-span-2">
              <div className="flex items-center mb-4">
                <BookOpen className="h-8 w-8 text-blue-400 mr-3" />
                <span className="text-2xl font-bold">CoolYeah</span>
              </div>
              <p className="text-gray-400 mb-6 leading-relaxed">
                Platform pembelajaran online terpercaya untuk mahasiswa dan pelajar Indonesia. 
                Kami berkomitmen memberikan pendidikan berkualitas dengan teknologi terdepan.
              </p>
              <div className="flex space-x-4">
                <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
                  <Users className="h-5 w-5" />
                </div>
                <div className="w-10 h-10 bg-green-600 rounded-lg flex items-center justify-center">
                  <CheckCircle className="h-5 w-5" />
                </div>
                <div className="w-10 h-10 bg-purple-600 rounded-lg flex items-center justify-center">
                  <Star className="h-5 w-5" />
                </div>
              </div>
            </div>
            
            <div>
              <h3 className="text-lg font-semibold mb-4">Layanan</h3>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">Tutor Online</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Tutor Offline</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Konsultasi Akademik</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Program Karir</a></li>
              </ul>
            </div>
            
            <div>
              <h3 className="text-lg font-semibold mb-4">Kontak</h3>
              <ul className="space-y-2 text-gray-400">
                <li>info@coolyeah.com</li>
                <li>WhatsApp: 0812-3456-7890</li>
                <li>Instagram: @coolyeah_id</li>
                <li>LinkedIn: CoolYeah Indonesia</li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-gray-800 mt-12 pt-8 text-center text-gray-400">
            <p>&copy; 2024 CoolYeah. All rights reserved. Dibuat dengan ❤️ untuk pendidikan Indonesia.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Home;