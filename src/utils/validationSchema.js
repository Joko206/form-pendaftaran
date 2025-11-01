import * as yup from 'yup';

export const registrationSchema = yup.object({
  // Identitas Peserta
  namaLengkap: yup
    .string()
    .required('Nama Lengkap wajib diisi')
    .min(2, 'Nama Lengkap minimal 2 karakter'),
  
  email: yup
    .string()
    .email('Format email tidak valid')
    .required('Email wajib diisi'),
  
  nomorWhatsApp: yup
    .string()
    .required('Nomor WhatsApp wajib diisi')
    .matches(/^(\+62|62|0)8[1-9][0-9]{6,9}$/, 'Format nomor WhatsApp tidak valid'),

  // Akademik
  universitas: yup
    .string()
    .required('Universitas wajib diisi')
    .min(2, 'Nama universitas minimal 2 karakter'),
  
  jurusan: yup
    .string()
    .required('Jurusan wajib diisi')
    .min(2, 'Nama jurusan minimal 2 karakter'),
  
  semester: yup
    .string()
    .required('Semester wajib dipilih'),

  // Kelas
  mataKuliah: yup
    .string()
    .required('Mata Kuliah wajib diisi')
    .min(2, 'Nama mata kuliah minimal 2 karakter'),
  
  jenisPaket: yup
    .string()
    .required('Jenis Paket wajib dipilih'),
  
  jumlahPertemuan: yup
    .string()
    .required('Jumlah Pertemuan wajib dipilih'),
  
  hariBelajar: yup
    .array()
    .min(1, 'Minimal pilih 1 hari belajar')
    .required('Hari Belajar wajib dipilih'),
  
  waktuBelajar: yup
    .string()
    .required('Waktu Belajar wajib dipilih'),

  // Tambahan
  metodePembelajaran: yup
    .string()
    .required('Metode Pembelajaran wajib dipilih'),
  
  kotaDomisili: yup
    .string()
    .when('metodePembelajaran', {
      is: 'offline',
      then: (schema) => schema.required('Kota Domisili wajib diisi untuk pembelajaran offline'),
      otherwise: (schema) => schema.notRequired(),
    }),
  
  catatanTambahan: yup
    .string()
    .notRequired(),
  
  uploadBuktiMahasiswa: yup
    .mixed()
    .notRequired()
    .test('fileSize', 'Ukuran file maksimal 5MB', (value) => {
      if (!value || value.length === 0) return true;
      return value[0].size <= 5 * 1024 * 1024; // 5MB
    })
    .test('fileType', 'Format file harus JPG, JPEG, atau PDF', (value) => {
      if (!value || value.length === 0) return true;
      const allowedTypes = ['image/jpeg', 'image/jpg', 'application/pdf'];
      return allowedTypes.includes(value[0].type);
    }),
});