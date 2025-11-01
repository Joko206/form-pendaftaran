import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle, Download, QrCode, Mail, Phone } from 'lucide-react';

const Success = () => {
  const [registrationData, setRegistrationData] = useState(null);
  const [registrationId, setRegistrationId] = useState('');

  useEffect(() => {
    // Get registration ID from URL parameters
    const urlParams = new URLSearchParams(window.location.search);
    const id = urlParams.get('id');
    setRegistrationId(id);

    // Simulate fetching registration data
    // In a real app, this would fetch from API using the ID
    const mockData = {
      id: id,
      namaLengkap: 'John Doe',
      email: 'john@example.com',
      mataKuliah: 'Kalkulus 1',
      jenisPaket: 'Regular',
      createdAt: new Date().toISOString(),
    };
    setRegistrationData(mockData);
  }, []);

  const generateQRCode = () => {
    // Simple QR code generation simulation
    const qrData = `COOLYEAH-REG-${registrationId}`;
    return `https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(qrData)}`;
  };

  const downloadConfirmation = () => {
    // Generate and download confirmation letter
    const confirmationData = `
      BUKTI PENDAFTARAN KELAS COOLYEAH
      
      ID Pendaftaran: ${registrationId}
      Nama: ${registrationData?.namaLengkap}
      Email: ${registrationData?.email}
      Mata Kuliah: ${registrationData?.mataKuliah}
      Paket: ${registrationData?.jenisPaket}
      Tanggal Daftar: ${new Date(registrationData?.createdAt).toLocaleDateString('id-ID')}
      
      Harap screenshot/simpan bukti pendaftaran ini.
      Terima kasih telah mendaftar di CoolYeah!
    `;
    
    const blob = new Blob([confirmationData], { type: 'text/plain' });
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `coolyeah-registration-${registrationId}.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    window.URL.revokeObjectURL(url);
  };

  if (!registrationData) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Memuat data pendaftaran...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navigation */}
      <nav className="bg-white shadow-sm">
        <div className="container">
          <div className="flex items-center py-4">
            <div className="flex items-center">
              <span className="text-2xl font-bold text-gray-900">CoolYeah</span>
            </div>
          </div>
        </div>
      </nav>

      <div className="py-8">
        <div className="container">
          <div className="max-w-2xl mx-auto">
            {/* Success Header */}
            <div className="text-center mb-8">
              <div className="flex justify-center mb-4">
                <CheckCircle className="h-16 w-16 text-green-500" />
              </div>
              <h1 className="text-4xl font-bold text-gray-900 mb-4">
                Pendaftaran Berhasil! 🎉
              </h1>
              <p className="text-lg text-gray-600">
                Selamat! Anda telah berhasil mendaftar kelas CoolYeah
              </p>
            </div>

            {/* Registration Details Card */}
            <div className="card mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 mb-6">
                Detail Pendaftaran
              </h2>
              
              <div className="space-y-4">
                <div className="flex justify-between items-center border-b pb-2">
                  <span className="font-medium text-gray-700">ID Pendaftaran:</span>
                  <span className="font-bold text-blue-600">{registrationId}</span>
                </div>
                
                <div className="flex justify-between items-center border-b pb-2">
                  <span className="font-medium text-gray-700">Nama Lengkap:</span>
                  <span className="text-gray-900">{registrationData.namaLengkap}</span>
                </div>
                
                <div className="flex justify-between items-center border-b pb-2">
                  <span className="font-medium text-gray-700">Email:</span>
                  <span className="text-gray-900">{registrationData.email}</span>
                </div>
                
                <div className="flex justify-between items-center border-b pb-2">
                  <span className="font-medium text-gray-700">Mata Kuliah:</span>
                  <span className="text-gray-900">{registrationData.mataKuliah}</span>
                </div>
                
                <div className="flex justify-between items-center border-b pb-2">
                  <span className="font-medium text-gray-700">Paket:</span>
                  <span className="text-gray-900">{registrationData.jenisPaket}</span>
                </div>
                
                <div className="flex justify-between items-center">
                  <span className="font-medium text-gray-700">Tanggal Daftar:</span>
                  <span className="text-gray-900">
                    {new Date(registrationData.createdAt).toLocaleDateString('id-ID', {
                      weekday: 'long',
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric'
                    })}
                  </span>
                </div>
              </div>
            </div>

            {/* QR Code Section */}
            <div className="card mb-8 text-center">
              <h3 className="text-xl font-semibold text-gray-900 mb-4">
                QR Code Pendaftaran
              </h3>
              <p className="text-gray-600 mb-4">
                Simpan QR code ini sebagai bukti pendaftaran
              </p>
              <div className="flex justify-center mb-4">
                <img
                  src={generateQRCode()}
                  alt="QR Code Pendaftaran"
                  className="border rounded-lg"
                />
              </div>
              <p className="text-sm text-gray-500">
                Tunjukkan QR code ini saat konfirmasi
              </p>
            </div>

            {/* Next Steps */}
            <div className="card mb-8">
              <h3 className="text-xl font-semibold text-gray-900 mb-4">
                Langkah Selanjutnya
              </h3>
              
              <div className="space-y-4">
                <div className="flex items-start">
                  <div className="flex-shrink-0 w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center mr-3">
                    <Mail className="h-4 w-4 text-blue-600" />
                  </div>
                  <div>
                    <h4 className="font-medium text-gray-900">Konfirmasi Email</h4>
                    <p className="text-gray-600 text-sm">
                      Kami akan mengirim email konfirmasi ke {registrationData.email} dalam 24 jam
                    </p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <div className="flex-shrink-0 w-8 h-8 bg-green-100 rounded-full flex items-center justify-center mr-3">
                    <Phone className="h-4 w-4 text-green-600" />
                  </div>
                  <div>
                    <h4 className="font-medium text-gray-900">Hubungi Tim CoolYeah</h4>
                    <p className="text-gray-600 text-sm">
                      Tim kami akan menghubungi Anda untuk konfirmasi jadwal dan pembayaran
                    </p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <div className="flex-shrink-0 w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center mr-3">
                    <QrCode className="h-4 w-4 text-purple-600" />
                  </div>
                  <div>
                    <h4 className="font-medium text-gray-900">Persiapan Kelas</h4>
                    <p className="text-gray-600 text-sm">
                      Pastikan Anda siap dengan materi dan jadwal yang telah ditentukan
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 mb-8">
              <button
                onClick={downloadConfirmation}
                className="btn btn-primary flex items-center justify-center"
              >
                <Download className="h-4 w-4 mr-2" />
                Download Bukti Pendaftaran
              </button>
              
              <Link
                to="/"
                className="btn btn-secondary text-center"
              >
                Kembali ke Beranda
              </Link>
            </div>

            {/* Contact Info */}
            <div className="card bg-blue-50 border-blue-200">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">
                Butuh Bantuan?
              </h3>
              <p className="text-gray-600 mb-4">
                Jika ada pertanyaan tentang pendaftaran Anda, jangan ragu untuk menghubungi kami:
              </p>
              <div className="space-y-2">
                <div className="flex items-center">
                  <Mail className="h-4 w-4 text-blue-600 mr-2" />
                  <span className="text-gray-700">info@coolyeah.com</span>
                </div>
                <div className="flex items-center">
                  <Phone className="h-4 w-4 text-blue-600 mr-2" />
                  <span className="text-gray-700">WhatsApp: 0812-3456-7890</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Success;