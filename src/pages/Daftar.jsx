import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { registrationSchema } from '../utils/validationSchema';
import { 
  ArrowLeft, 
  Upload, 
  Eye, 
  X, 
  User, 
  Mail, 
  Phone, 
  GraduationCap, 
  BookOpen, 
  Calendar,
  Clock,
  MapPin,
  FileText,
  CheckCircle
} from 'lucide-react';

const Daftar = () => {
  const [showPreview, setShowPreview] = useState(false);
  const [formData, setFormData] = useState(null);
  const [currentStep, setCurrentStep] = useState(1);

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isValid, isSubmitting },
    reset
  } = useForm({
    resolver: yupResolver(registrationSchema),
    mode: 'onChange'
  });

  const watchedFields = watch();
  const metodePembelajaran = watchedFields.metodePembelajaran;

  const universities = [
    'Universitas Indonesia',
    'Institut Teknologi Bandung',
    'Universitas Gadjah Mada',
    'Universitas Brawijaya',
    'Institut Teknologi Sepuluh Nopember',
    'Universitas Padjadjaran',
    'Universitas Sebelas Maret',
    'Universitas Airlanga',
    'Universitas Diponegoro',
    'Lainnya'
  ];

  const majors = [
    'Teknik Informatika',
    'Sistem Informasi',
    'Ilmu Komputer',
    'Teknik Elektro',
    'Teknik Mesin',
    'Teknik Industri',
    'Matematika',
    'Fisika',
    'Kimia',
    'Statistika',
    'Akuntansi',
    'Manajemen',
    'Ekonomi',
    'Lainnya'
  ];

  const days = [
    { id: 'senin', name: 'Senin', color: 'bg-blue-500' },
    { id: 'selasa', name: 'Selasa', color: 'bg-green-500' },
    { id: 'rabu', name: 'Rabu', color: 'bg-yellow-500' },
    { id: 'kamis', name: 'Kamis', color: 'bg-purple-500' },
    { id: 'jumat', name: 'Jumat', color: 'bg-pink-500' },
    { id: 'sabtu', name: 'Sabtu', color: 'bg-indigo-500' },
    { id: 'minggu', name: 'Minggu', color: 'bg-red-500' }
  ];

  const timeSlots = [
    { value: 'pagi', label: 'Pagi (06:00 - 12:00)', icon: '🌅' },
    { value: 'siang', label: 'Siang (12:00 - 18:00)', icon: '☀️' },
    { value: 'malam', label: 'Malam (18:00 - 23:00)', icon: '🌙' }
  ];

  const packages = [
    {
      value: 'basic',
      name: 'Basic',
      price: 'Rp 500.000',
      description: 'Cocok untuk pemula',
      features: ['4x Pertemuan', 'Materi Basic', 'Tutor Online'],
      color: 'border-blue-200 hover:border-blue-300',
      bgColor: 'bg-blue-50',
      textColor: 'text-blue-600'
    },
    {
      value: 'regular',
      name: 'Regular',
      price: 'Rp 800.000',
      description: 'Paket paling populer',
      features: ['8x Pertemuan', 'Materi Komprehensif', 'Tutor Online & Offline'],
      color: 'border-green-200 hover:border-green-300',
      bgColor: 'bg-green-50',
      textColor: 'text-green-600',
      popular: true
    },
    {
      value: 'premium',
      name: 'Premium',
      price: 'Rp 1.200.000',
      description: 'Layanan premium lengkap',
      features: ['12x Pertemuan', 'Tutor Pribadi', 'Konsultasi 24/7'],
      color: 'border-purple-200 hover:border-purple-300',
      bgColor: 'bg-purple-50',
      textColor: 'text-purple-600'
    }
  ];

  const onSubmit = async (data) => {
    try {
      await new Promise(resolve => setTimeout(resolve, 2000));
      console.log('Registration Data:', data);
      setFormData(data);
      
      const registrationId = 'REG' + Date.now();
      window.location.href = `/success?id=${registrationId}`;
    } catch (error) {
      console.error('Registration failed:', error);
      alert('Pendaftaran gagal, silakan coba lagi');
    }
  };

  const handlePreview = () => {
    if (Object.keys(errors).length > 0) {
      alert('Mohon lengkapi semua field yang wajib diisi');
      return;
    }
    setShowPreview(true);
  };

  const steps = [
    { number: 1, title: 'Identitas', icon: User },
    { number: 2, title: 'Akademik', icon: GraduationCap },
    { number: 3, title: 'Kelas', icon: BookOpen },
    { number: 4, title: 'Tambahan', icon: FileText }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
      {/* Navigation */}
      <nav className="bg-white/80 backdrop-blur-md shadow-sm sticky top-0 z-50 border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <Link
              to="/"
              className="flex items-center text-blue-600 hover:text-blue-700 font-medium transition-colors"
            >
              <ArrowLeft className="h-5 w-5 mr-2" />
              Kembali
            </Link>
            <div className="flex items-center">
              <BookOpen className="h-8 w-8 text-blue-600 mr-2" />
              <span className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">CoolYeah</span>
            </div>
          </div>
        </div>
      </nav>

      <div className="py-8">
        <div className="max-w-4xl mx-auto px-4">
          {/* Header */}
          <div className="text-center mb-8">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Pendaftaran Kelas CoolYeah
            </h1>
            <p className="text-lg text-gray-600">
              Isi form berikut untuk mendaftar paket kelas yang sesuai dengan kebutuhanmu
            </p>
          </div>

          {/* Progress Steps */}
          <div className="flex justify-center mb-12">
            <div className="flex items-center space-x-4">
              {steps.map((step, index) => (
                <React.Fragment key={step.number}>
                  <div className={`flex items-center justify-center w-12 h-12 rounded-full border-2 transition-all ${
                    currentStep >= step.number 
                      ? 'bg-blue-600 border-blue-600 text-white' 
                      : 'bg-white border-gray-300 text-gray-400'
                  }`}>
                    <step.icon className="h-5 w-5" />
                  </div>
                  <span className={`text-sm font-medium ${
                    currentStep >= step.number ? 'text-blue-600' : 'text-gray-400'
                  }`}>
                    {step.title}
                  </span>
                  {index < steps.length - 1 && (
                    <div className={`w-16 h-1 rounded-full ${
                      currentStep > step.number ? 'bg-blue-600' : 'bg-gray-300'
                    }`} />
                  )}
                </React.Fragment>
              ))}
            </div>
          </div>

          <form onSubmit={handleSubmit(handlePreview)} className="bg-white rounded-3xl shadow-2xl p-8 md:p-12">
            {/* Identitas Peserta */}
            {currentStep === 1 && (
              <div className="space-y-8">
                <div className="text-center mb-8">
                  <div className="bg-blue-100 rounded-2xl p-4 w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                    <User className="h-8 w-8 text-blue-600" />
                  </div>
                  <h2 className="text-3xl font-bold text-gray-900 mb-2">Identitas Peserta</h2>
                  <p className="text-gray-600">Masukkan data pribadi Anda</p>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div className="form-group">
                    <label className="form-label">
                      <User className="h-4 w-4 inline mr-2" />
                      Nama Lengkap <span className="text-red-500">*</span>
                    </label>
                    <input
                      {...register('namaLengkap')}
                      className={`form-input ${errors.namaLengkap ? 'error' : ''}`}
                      placeholder="Masukkan nama lengkap sesuai KTP"
                    />
                    {errors.namaLengkap && (
                      <div className="form-error flex items-center">
                        <X className="h-4 w-4 mr-1" />
                        {errors.namaLengkap.message}
                      </div>
                    )}
                  </div>

                  <div className="form-group">
                    <label className="form-label">
                      <Mail className="h-4 w-4 inline mr-2" />
                      Email <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="email"
                      {...register('email')}
                      className={`form-input ${errors.email ? 'error' : ''}`}
                      placeholder="contoh@email.com"
                    />
                    {errors.email && (
                      <div className="form-error flex items-center">
                        <X className="h-4 w-4 mr-1" />
                        {errors.email.message}
                      </div>
                    )}
                  </div>

                  <div className="form-group md:col-span-2">
                    <label className="form-label">
                      <Phone className="h-4 w-4 inline mr-2" />
                      Nomor WhatsApp <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="tel"
                      {...register('nomorWhatsApp')}
                      className={`form-input ${errors.nomorWhatsApp ? 'error' : ''}`}
                      placeholder="08123456789"
                    />
                    {errors.nomorWhatsApp && (
                      <div className="form-error flex items-center">
                        <X className="h-4 w-4 mr-1" />
                        {errors.nomorWhatsApp.message}
                      </div>
                    )}
                  </div>
                </div>

                <div className="flex justify-end">
                  <button
                    type="button"
                    onClick={() => setCurrentStep(2)}
                    className="btn btn-primary"
                  >
                    Lanjut
                  </button>
                </div>
              </div>
            )}

            {/* Akademik */}
            {currentStep === 2 && (
              <div className="space-y-8">
                <div className="text-center mb-8">
                  <div className="bg-green-100 rounded-2xl p-4 w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                    <GraduationCap className="h-8 w-8 text-green-600" />
                  </div>
                  <h2 className="text-3xl font-bold text-gray-900 mb-2">Informasi Akademik</h2>
                  <p className="text-gray-600">Data pendidikan Anda</p>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div className="form-group">
                    <label className="form-label">
                      <GraduationCap className="h-4 w-4 inline mr-2" />
                      Universitas <span className="text-red-500">*</span>
                    </label>
                    <select
                      {...register('universitas')}
                      className={`form-select ${errors.universitas ? 'error' : ''}`}
                    >
                      <option value="">Pilih Universitas</option>
                      {universities.map((univ) => (
                        <option key={univ} value={univ}>
                          {univ}
                        </option>
                      ))}
                    </select>
                    {errors.universitas && (
                      <div className="form-error flex items-center">
                        <X className="h-4 w-4 mr-1" />
                        {errors.universitas.message}
                      </div>
                    )}
                  </div>

                  <div className="form-group">
                    <label className="form-label">
                      <BookOpen className="h-4 w-4 inline mr-2" />
                      Jurusan <span className="text-red-500">*</span>
                    </label>
                    <select
                      {...register('jurusan')}
                      className={`form-select ${errors.jurusan ? 'error' : ''}`}
                    >
                      <option value="">Pilih Jurusan</option>
                      {majors.map((major) => (
                        <option key={major} value={major}>
                          {major}
                        </option>
                      ))}
                    </select>
                    {errors.jurusan && (
                      <div className="form-error flex items-center">
                        <X className="h-4 w-4 mr-1" />
                        {errors.jurusan.message}
                      </div>
                    )}
                  </div>

                  <div className="form-group md:col-span-2">
                    <label className="form-label">
                      <Calendar className="h-4 w-4 inline mr-2" />
                      Semester <span className="text-red-500">*</span>
                    </label>
                    <div className="grid grid-cols-4 md:grid-cols-8 gap-3">
                      {[1, 2, 3, 4, 5, 6, 7, 8].map((sem) => (
                        <label
                          key={sem}
                          className={`relative flex items-center justify-center p-3 border-2 rounded-xl cursor-pointer transition-all hover:border-blue-300 ${
                            watchedFields.semester == sem
                              ? 'border-blue-500 bg-blue-50 text-blue-700'
                              : 'border-gray-200 bg-white text-gray-700'
                          }`}
                        >
                          <input
                            type="radio"
                            value={sem}
                            {...register('semester')}
                            className="sr-only"
                          />
                          <span className="text-sm font-medium">Sem {sem}</span>
                        </label>
                      ))}
                    </div>
                    {errors.semester && (
                      <div className="form-error flex items-center mt-2">
                        <X className="h-4 w-4 mr-1" />
                        {errors.semester.message}
                      </div>
                    )}
                  </div>
                </div>

                <div className="flex justify-between">
                  <button
                    type="button"
                    onClick={() => setCurrentStep(1)}
                    className="btn btn-secondary"
                  >
                    Kembali
                  </button>
                  <button
                    type="button"
                    onClick={() => setCurrentStep(3)}
                    className="btn btn-primary"
                  >
                    Lanjut
                  </button>
                </div>
              </div>
            )}

            {/* Kelas */}
            {currentStep === 3 && (
              <div className="space-y-8">
                <div className="text-center mb-8">
                  <div className="bg-purple-100 rounded-2xl p-4 w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                    <BookOpen className="h-8 w-8 text-purple-600" />
                  </div>
                  <h2 className="text-3xl font-bold text-gray-900 mb-2">Pilihan Kelas</h2>
                  <p className="text-gray-600">Pilih mata kuliah dan paket yang diinginkan</p>
                </div>

                <div className="form-group">
                  <label className="form-label">
                    <BookOpen className="h-4 w-4 inline mr-2" />
                    Mata Kuliah <span className="text-red-500">*</span>
                  </label>
                  <input
                    {...register('mataKuliah')}
                    className={`form-input ${errors.mataKuliah ? 'error' : ''}`}
                    placeholder="Contoh: Kalkulus 1, Fisika Dasar, Struktur Data"
                  />
                  {errors.mataKuliah && (
                    <div className="form-error flex items-center">
                      <X className="h-4 w-4 mr-1" />
                      {errors.mataKuliah.message}
                    </div>
                  )}
                </div>

                <div className="form-group">
                  <label className="form-label">
                    Jenis Paket <span className="text-red-500">*</span>
                  </label>
                  <div className="grid md:grid-cols-3 gap-4">
                    {packages.map((pkg) => (
                      <label
                        key={pkg.value}
                        className={`relative cursor-pointer p-6 border-2 rounded-2xl transition-all ${pkg.color} ${
                          watchedFields.jenisPaket === pkg.value ? pkg.bgColor : 'bg-white'
                        } ${pkg.popular ? 'ring-2 ring-green-500 ring-offset-2' : ''}`}
                      >
                        {pkg.popular && (
                          <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                            <span className="bg-green-500 text-white px-3 py-1 rounded-full text-xs font-bold">
                              Populer
                            </span>
                          </div>
                        )}
                        <input
                          type="radio"
                          value={pkg.value}
                          {...register('jenisPaket')}
                          className="sr-only"
                        />
                        <div className="text-center">
                          <h3 className="font-bold text-lg text-gray-900 mb-1">{pkg.name}</h3>
                          <p className="text-sm text-gray-600 mb-3">{pkg.description}</p>
                          <div className="text-2xl font-bold text-blue-600 mb-3">{pkg.price}</div>
                          <ul className="text-sm text-gray-700 space-y-1">
                            {pkg.features.map((feature, idx) => (
                              <li key={idx} className="flex items-center justify-center">
                                <CheckCircle className="h-3 w-3 text-green-500 mr-1" />
                                {feature}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </label>
                    ))}
                  </div>
                  {errors.jenisPaket && (
                    <div className="form-error flex items-center mt-2">
                      <X className="h-4 w-4 mr-1" />
                      {errors.jenisPaket.message}
                    </div>
                  )}
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div className="form-group">
                    <label className="form-label">
                      Jumlah Pertemuan <span className="text-red-500">*</span>
                    </label>
                    <div className="grid grid-cols-3 gap-3">
                      {[
                        { value: '4', label: '4x', subtitle: 'Pertemuan' },
                        { value: '8', label: '8x', subtitle: 'Pertemuan' },
                        { value: '12', label: '12x', subtitle: 'Pertemuan' }
                      ].map((option) => (
                        <label
                          key={option.value}
                          className={`relative cursor-pointer p-4 border-2 rounded-xl transition-all ${
                            watchedFields.jumlahPertemuan === option.value
                              ? 'border-blue-500 bg-blue-50'
                              : 'border-gray-200 bg-white hover:border-blue-300'
                          }`}
                        >
                          <input
                            type="radio"
                            value={option.value}
                            {...register('jumlahPertemuan')}
                            className="sr-only"
                          />
                          <div className="text-center">
                            <div className="font-bold text-lg text-gray-900">{option.label}</div>
                            <div className="text-sm text-gray-600">{option.subtitle}</div>
                          </div>
                        </label>
                      ))}
                    </div>
                    {errors.jumlahPertemuan && (
                      <div className="form-error flex items-center mt-2">
                        <X className="h-4 w-4 mr-1" />
                        {errors.jumlahPertemuan.message}
                      </div>
                    )}
                  </div>

                  <div className="form-group">
                    <label className="form-label">
                      <Clock className="h-4 w-4 inline mr-2" />
                      Waktu Belajar <span className="text-red-500">*</span>
                    </label>
                    <div className="space-y-3">
                      {timeSlots.map((slot) => (
                        <label
                          key={slot.value}
                          className={`relative cursor-pointer p-4 border-2 rounded-xl transition-all flex items-center ${
                            watchedFields.waktuBelajar === slot.value
                              ? 'border-blue-500 bg-blue-50'
                              : 'border-gray-200 bg-white hover:border-blue-300'
                          }`}
                        >
                          <input
                            type="radio"
                            value={slot.value}
                            {...register('waktuBelajar')}
                            className="sr-only"
                          />
                          <span className="text-2xl mr-3">{slot.icon}</span>
                          <span className="font-medium text-gray-900">{slot.label}</span>
                        </label>
                      ))}
                    </div>
                    {errors.waktuBelajar && (
                      <div className="form-error flex items-center mt-2">
                        <X className="h-4 w-4 mr-1" />
                        {errors.waktuBelajar.message}
                      </div>
                    )}
                  </div>
                </div>

                <div className="form-group">
                  <label className="form-label">
                    Hari Belajar <span className="text-red-500">*</span>
                  </label>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                    {days.map((day) => (
                      <label
                        key={day.id}
                        className={`relative cursor-pointer p-4 border-2 rounded-xl transition-all flex items-center justify-center ${
                          watchedFields.hariBelajar?.includes(day.name)
                            ? `${day.color} text-white border-transparent`
                            : 'border-gray-200 bg-white text-gray-700 hover:border-gray-300'
                        }`}
                      >
                        <input
                          type="checkbox"
                          value={day.name}
                          {...register('hariBelajar')}
                          className="sr-only"
                        />
                        <span className="font-medium text-sm">{day.name}</span>
                      </label>
                    ))}
                  </div>
                  {errors.hariBelajar && (
                    <div className="form-error flex items-center mt-2">
                      <X className="h-4 w-4 mr-1" />
                      {errors.hariBelajar.message}
                    </div>
                  )}
                </div>

                <div className="flex justify-between">
                  <button
                    type="button"
                    onClick={() => setCurrentStep(2)}
                    className="btn btn-secondary"
                  >
                    Kembali
                  </button>
                  <button
                    type="button"
                    onClick={() => setCurrentStep(4)}
                    className="btn btn-primary"
                  >
                    Lanjut
                  </button>
                </div>
              </div>
            )}

            {/* Tambahan */}
            {currentStep === 4 && (
              <div className="space-y-8">
                <div className="text-center mb-8">
                  <div className="bg-indigo-100 rounded-2xl p-4 w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                    <FileText className="h-8 w-8 text-indigo-600" />
                  </div>
                  <h2 className="text-3xl font-bold text-gray-900 mb-2">Informasi Tambahan</h2>
                  <p className="text-gray-600">Detail terakhir untuk melengkapi pendaftaran</p>
                </div>

                <div className="form-group">
                  <label className="form-label">
                    Metode Pembelajaran <span className="text-red-500">*</span>
                  </label>
                  <div className="grid md:grid-cols-2 gap-4">
                    <label className={`relative cursor-pointer p-6 border-2 rounded-2xl transition-all flex items-center ${
                      watchedFields.metodePembelajaran === 'online'
                        ? 'border-blue-500 bg-blue-50'
                        : 'border-gray-200 bg-white hover:border-blue-300'
                    }`}>
                      <input
                        type="radio"
                        value="online"
                        {...register('metodePembelajaran')}
                        className="sr-only"
                      />
                      <div className="text-center w-full">
                        <div className="text-3xl mb-2">💻</div>
                        <div className="font-bold text-lg text-gray-900">Online</div>
                        <div className="text-sm text-gray-600">Belajar dari rumah</div>
                      </div>
                    </label>
                    
                    <label className={`relative cursor-pointer p-6 border-2 rounded-2xl transition-all flex items-center ${
                      watchedFields.metodePembelajaran === 'offline'
                        ? 'border-blue-500 bg-blue-50'
                        : 'border-gray-200 bg-white hover:border-blue-300'
                    }`}>
                      <input
                        type="radio"
                        value="offline"
                        {...register('metodePembelajaran')}
                        className="sr-only"
                      />
                      <div className="text-center w-full">
                        <div className="text-3xl mb-2">🏢</div>
                        <div className="font-bold text-lg text-gray-900">Offline</div>
                        <div className="text-sm text-gray-600">Tatap muka langsung</div>
                      </div>
                    </label>
                  </div>
                  {errors.metodePembelajaran && (
                    <div className="form-error flex items-center mt-2">
                      <X className="h-4 w-4 mr-1" />
                      {errors.metodePembelajaran.message}
                    </div>
                  )}
                </div>

                {metodePembelajaran === 'offline' && (
                  <div className="form-group">
                    <label className="form-label">
                      <MapPin className="h-4 w-4 inline mr-2" />
                      Kota Domisili <span className="text-red-500">*</span>
                    </label>
                    <input
                      {...register('kotaDomisili')}
                      className={`form-input ${errors.kotaDomisili ? 'error' : ''}`}
                      placeholder="Masukkan nama kota domisili"
                    />
                    {errors.kotaDomisili && (
                      <div className="form-error flex items-center">
                        <X className="h-4 w-4 mr-1" />
                        {errors.kotaDomisili.message}
                      </div>
                    )}
                  </div>
                )}

                <div className="form-group">
                  <label className="form-label">
                    Catatan Tambahan
                  </label>
                  <textarea
                    {...register('catatanTambahan')}
                    className="form-textarea"
                    rows="4"
                    placeholder="Contoh: Butuh tutor wanita, memiliki jadwal khusus, preferensi belajar, dll"
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">
                    Upload Bukti Mahasiswa (Opsional)
                  </label>
                  <div className="border-2 border-dashed border-gray-300 rounded-2xl p-8 text-center hover:border-blue-400 transition-colors">
                    <Upload className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                    <p className="text-gray-600 mb-2 font-medium">
                      Drag & drop file here atau klik untuk upload
                    </p>
                    <p className="text-sm text-gray-500 mb-4">
                      Format: JPG, JPEG, PDF | Maksimal 5MB
                    </p>
                    <input
                      type="file"
                      {...register('uploadBuktiMahasiswa')}
                      accept=".jpg,.jpeg,.pdf"
                      className="hidden"
                      id="file-upload"
                    />
                    <label
                      htmlFor="file-upload"
                      className="btn btn-primary cursor-pointer inline-flex items-center"
                    >
                      <Upload className="h-4 w-4 mr-2" />
                      Pilih File
                    </label>
                  </div>
                  {errors.uploadBuktiMahasiswa && (
                    <div className="form-error flex items-center mt-2">
                      <X className="h-4 w-4 mr-1" />
                      {errors.uploadBuktiMahasiswa.message}
                    </div>
                  )}
                </div>

                <div className="flex justify-between">
                  <button
                    type="button"
                    onClick={() => setCurrentStep(3)}
                    className="btn btn-secondary"
                  >
                    Kembali
                  </button>
                  <div className="flex gap-4">
                    <button
                      type="button"
                      onClick={handlePreview}
                      className="btn btn-white"
                    >
                      <Eye className="h-4 w-4 mr-2" />
                      Preview Data
                    </button>
                    <button
                      type="submit"
                      disabled={!isValid || isSubmitting}
                      className="btn btn-primary"
                    >
                      {isSubmitting ? 'Memproses...' : 'Daftar Sekarang'}
                    </button>
                  </div>
                </div>
              </div>
            )}
          </form>
        </div>
      </div>

      {/* Preview Modal */}
      {showPreview && (
        <div className="modal-overlay">
          <div className="modal-content max-w-2xl animate-slide-up">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-2xl font-bold text-gray-900">Preview Pendaftaran</h3>
              <button
                onClick={() => setShowPreview(false)}
                className="text-gray-500 hover:text-gray-700 p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="space-y-6 mb-8 max-h-96 overflow-y-auto">
              <div className="bg-blue-50 p-4 rounded-xl">
                <h4 className="font-bold text-blue-900 mb-3 flex items-center">
                  <User className="h-4 w-4 mr-2" />
                  Identitas Peserta
                </h4>
                <div className="grid grid-cols-1 gap-2 text-sm">
                  <p><span className="font-medium">Nama:</span> {watchedFields.namaLengkap}</p>
                  <p><span className="font-medium">Email:</span> {watchedFields.email}</p>
                  <p><span className="font-medium">WhatsApp:</span> {watchedFields.nomorWhatsApp}</p>
                </div>
              </div>

              <div className="bg-green-50 p-4 rounded-xl">
                <h4 className="font-bold text-green-900 mb-3 flex items-center">
                  <GraduationCap className="h-4 w-4 mr-2" />
                  Akademik
                </h4>
                <div className="grid grid-cols-1 gap-2 text-sm">
                  <p><span className="font-medium">Universitas:</span> {watchedFields.universitas}</p>
                  <p><span className="font-medium">Jurusan:</span> {watchedFields.jurusan}</p>
                  <p><span className="font-medium">Semester:</span> {watchedFields.semester}</p>
                </div>
              </div>

              <div className="bg-purple-50 p-4 rounded-xl">
                <h4 className="font-bold text-purple-900 mb-3 flex items-center">
                  <BookOpen className="h-4 w-4 mr-2" />
                  Kelas
                </h4>
                <div className="grid grid-cols-1 gap-2 text-sm">
                  <p><span className="font-medium">Mata Kuliah:</span> {watchedFields.mataKuliah}</p>
                  <p><span className="font-medium">Paket:</span> {watchedFields.jenisPaket}</p>
                  <p><span className="font-medium">Pertemuan:</span> {watchedFields.jumlahPertemuan}x</p>
                  <p><span className="font-medium">Waktu:</span> {watchedFields.waktuBelajar}</p>
                  <p><span className="font-medium">Hari:</span> {watchedFields.hariBelajar?.join(', ')}</p>
                </div>
              </div>

              <div className="bg-indigo-50 p-4 rounded-xl">
                <h4 className="font-bold text-indigo-900 mb-3 flex items-center">
                  <FileText className="h-4 w-4 mr-2" />
                  Tambahan
                </h4>
                <div className="grid grid-cols-1 gap-2 text-sm">
                  <p><span className="font-medium">Metode:</span> {watchedFields.metodePembelajaran}</p>
                  {watchedFields.kotaDomisili && (
                    <p><span className="font-medium">Kota:</span> {watchedFields.kotaDomisili}</p>
                  )}
                  {watchedFields.catatanTambahan && (
                    <p><span className="font-medium">Catatan:</span> {watchedFields.catatanTambahan}</p>
                  )}
                </div>
              </div>
            </div>

            <div className="flex gap-4">
              <button
                onClick={() => setShowPreview(false)}
                className="btn btn-secondary flex-1"
              >
                Edit Data
              </button>
              <button
                onClick={() => handleSubmit(onSubmit)()}
                className="btn btn-primary flex-1"
              >
                Konfirmasi & Daftar
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Daftar;