import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { mockAPI } from '../api/pendaftaran';
import { 
  Users, 
  Search, 
  Filter, 
  Download, 
  Eye, 
  CheckCircle, 
  XCircle, 
  Clock,
  Mail,
  Phone,
  BookOpen,
  GraduationCap,
  Calendar
} from 'lucide-react';

const Admin = () => {
  const [registrations, setRegistrations] = useState([]);
  const [filteredRegistrations, setFilteredRegistrations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedRegistration, setSelectedRegistration] = useState(null);
  const [showDetailModal, setShowDetailModal] = useState(false);
  const [filters, setFilters] = useState({
    search: '',
    status: '',
    university: '',
    package: ''
  });

  // Load registrations
  useEffect(() => {
    loadRegistrations();
  }, []);

  // Apply filters
  useEffect(() => {
    applyFilters();
  }, [registrations, filters]);

  const loadRegistrations = async () => {
    setLoading(true);
    try {
      const result = await mockAPI.getAllRegistrations();
      if (result.success) {
        setRegistrations(result.data);
      }
    } catch (error) {
      console.error('Failed to load registrations:', error);
    } finally {
      setLoading(false);
    }
  };

  const applyFilters = () => {
    let filtered = [...registrations];

    // Search filter
    if (filters.search) {
      const searchLower = filters.search.toLowerCase();
      filtered = filtered.filter(reg => 
        reg.namaLengkap.toLowerCase().includes(searchLower) ||
        reg.email.toLowerCase().includes(searchLower) ||
        reg.mataKuliah.toLowerCase().includes(searchLower) ||
        reg.id.toLowerCase().includes(searchLower)
      );
    }

    // Status filter
    if (filters.status) {
      filtered = filtered.filter(reg => reg.status === filters.status);
    }

    // University filter
    if (filters.university) {
      filtered = filtered.filter(reg => reg.universitas === filters.university);
    }

    // Package filter
    if (filters.package) {
      filtered = filtered.filter(reg => reg.jenisPaket === filters.package);
    }

    setFilteredRegistrations(filtered);
  };

  const handleStatusUpdate = async (id, newStatus, notes = '') => {
    try {
      const result = await mockAPI.updateRegistrationStatus(id, newStatus, notes);
      if (result.success) {
        await loadRegistrations(); // Reload data
        setShowDetailModal(false);
        setSelectedRegistration(null);
      }
    } catch (error) {
      console.error('Failed to update status:', error);
      alert('Gagal mengupdate status pendaftaran');
    }
  };

  const getUniqueValues = (field) => {
    return [...new Set(registrations.map(reg => reg[field]))].filter(Boolean);
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'confirmed':
        return <CheckCircle className="h-4 w-4 text-green-600" />;
      case 'rejected':
        return <XCircle className="h-4 w-4 text-red-600" />;
      default:
        return <Clock className="h-4 w-4 text-yellow-600" />;
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'confirmed':
        return 'text-green-700 bg-green-100';
      case 'rejected':
        return 'text-red-700 bg-red-100';
      default:
        return 'text-yellow-700 bg-yellow-100';
    }
  };

  const exportToCSV = () => {
    const headers = ['ID', 'Nama', 'Email', 'Universitas', 'Jurusan', 'Mata Kuliah', 'Paket', 'Status', 'Tanggal Daftar'];
    const csvData = [
      headers.join(','),
      ...filteredRegistrations.map(reg => [
        reg.id,
        `"${reg.namaLengkap}"`,
        reg.email,
        `"${reg.universitas}"`,
        `"${reg.jurusan}"`,
        `"${reg.mataKuliah}"`,
        reg.jenisPaket,
        reg.status,
        new Date(reg.createdAt).toLocaleDateString('id-ID')
      ].join(','))
    ].join('\n');

    const blob = new Blob([csvData], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `pendaftaran-${new Date().toISOString().split('T')[0]}.csv`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    window.URL.revokeObjectURL(url);
  };

  if (loading) {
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
          <div className="flex items-center justify-between py-4">
            <div className="flex items-center">
              <BookOpen className="h-8 w-8 text-blue-600 mr-2" />
              <span className="text-2xl font-bold text-gray-900">CoolYeah Admin</span>
            </div>
            <Link
              to="/"
              className="text-blue-600 hover:text-blue-700 font-medium"
            >
              Kembali ke Beranda
            </Link>
          </div>
        </div>
      </nav>

      <div className="py-8">
        <div className="container">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Dashboard Admin</h1>
            <p className="text-gray-600">Kelola pendaftaran kelas CoolYeah</p>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            <div className="card">
              <div className="flex items-center">
                <Users className="h-8 w-8 text-blue-600" />
                <div className="ml-4">
                  <p className="text-2xl font-bold text-gray-900">{registrations.length}</p>
                  <p className="text-gray-600">Total Pendaftaran</p>
                </div>
              </div>
            </div>
            
            <div className="card">
              <div className="flex items-center">
                <Clock className="h-8 w-8 text-yellow-600" />
                <div className="ml-4">
                  <p className="text-2xl font-bold text-gray-900">
                    {registrations.filter(reg => reg.status === 'pending').length}
                  </p>
                  <p className="text-gray-600">Pending</p>
                </div>
              </div>
            </div>
            
            <div className="card">
              <div className="flex items-center">
                <CheckCircle className="h-8 w-8 text-green-600" />
                <div className="ml-4">
                  <p className="text-2xl font-bold text-gray-900">
                    {registrations.filter(reg => reg.status === 'confirmed').length}
                  </p>
                  <p className="text-gray-600">Confirmed</p>
                </div>
              </div>
            </div>
            
            <div className="card">
              <div className="flex items-center">
                <GraduationCap className="h-8 w-8 text-purple-600" />
                <div className="ml-4">
                  <p className="text-2xl font-bold text-gray-900">
                    {getUniqueValues('universitas').length}
                  </p>
                  <p className="text-gray-600">Universitas</p>
                </div>
              </div>
            </div>
          </div>

          {/* Filters */}
          <div className="card mb-8">
            <div className="flex flex-col lg:flex-row gap-4">
              <div className="flex-1">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Cari nama, email, mata kuliah, atau ID..."
                    className="form-input pl-10"
                    value={filters.search}
                    onChange={(e) => setFilters({...filters, search: e.target.value})}
                  />
                </div>
              </div>
              
              <div className="flex gap-4">
                <select
                  className="form-select"
                  value={filters.status}
                  onChange={(e) => setFilters({...filters, status: e.target.value})}
                >
                  <option value="">Semua Status</option>
                  <option value="pending">Pending</option>
                  <option value="confirmed">Confirmed</option>
                  <option value="rejected">Rejected</option>
                </select>
                
                <select
                  className="form-select"
                  value={filters.university}
                  onChange={(e) => setFilters({...filters, university: e.target.value})}
                >
                  <option value="">Semua Universitas</option>
                  {getUniqueValues('universitas').map(univ => (
                    <option key={univ} value={univ}>{univ}</option>
                  ))}
                </select>
                
                <select
                  className="form-select"
                  value={filters.package}
                  onChange={(e) => setFilters({...filters, package: e.target.value})}
                >
                  <option value="">Semua Paket</option>
                  <option value="basic">Basic</option>
                  <option value="regular">Regular</option>
                  <option value="premium">Premium</option>
                </select>
                
                <button
                  onClick={exportToCSV}
                  className="btn btn-primary"
                >
                  <Download className="h-4 w-4 mr-2" />
                  Export
                </button>
              </div>
            </div>
          </div>

          {/* Registrations Table */}
          <div className="card">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-semibold text-gray-900">
                Daftar Pendaftaran ({filteredRegistrations.length})
              </h2>
            </div>

            {filteredRegistrations.length === 0 ? (
              <div className="text-center py-8">
                <Users className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-600">Belum ada pendaftaran yang sesuai dengan filter</p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full table-auto">
                  <thead>
                    <tr className="border-b">
                      <th className="text-left py-3 px-4 font-medium text-gray-900">ID</th>
                      <th className="text-left py-3 px-4 font-medium text-gray-900">Nama</th>
                      <th className="text-left py-3 px-4 font-medium text-gray-900">Universitas</th>
                      <th className="text-left py-3 px-4 font-medium text-gray-900">Mata Kuliah</th>
                      <th className="text-left py-3 px-4 font-medium text-gray-900">Paket</th>
                      <th className="text-left py-3 px-4 font-medium text-gray-900">Status</th>
                      <th className="text-left py-3 px-4 font-medium text-gray-900">Tanggal</th>
                      <th className="text-left py-3 px-4 font-medium text-gray-900">Aksi</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredRegistrations.map((registration) => (
                      <tr key={registration.id} className="border-b hover:bg-gray-50">
                        <td className="py-3 px-4">
                          <span className="font-mono text-sm text-gray-600">{registration.id}</span>
                        </td>
                        <td className="py-3 px-4">
                          <div>
                            <p className="font-medium text-gray-900">{registration.namaLengkap}</p>
                            <p className="text-sm text-gray-600">{registration.email}</p>
                          </div>
                        </td>
                        <td className="py-3 px-4">
                          <span className="text-gray-700">{registration.universitas}</span>
                        </td>
                        <td className="py-3 px-4">
                          <span className="text-gray-700">{registration.mataKuliah}</span>
                        </td>
                        <td className="py-3 px-4">
                          <span className="text-gray-700">{registration.jenisPaket}</span>
                        </td>
                        <td className="py-3 px-4">
                          <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(registration.status)}`}>
                            {getStatusIcon(registration.status)}
                            <span className="ml-1">{registration.status}</span>
                          </span>
                        </td>
                        <td className="py-3 px-4">
                          <span className="text-gray-600 text-sm">
                            {new Date(registration.createdAt).toLocaleDateString('id-ID')}
                          </span>
                        </td>
                        <td className="py-3 px-4">
                          <button
                            onClick={() => {
                              setSelectedRegistration(registration);
                              setShowDetailModal(true);
                            }}
                            className="text-blue-600 hover:text-blue-700 text-sm font-medium"
                          >
                            <Eye className="h-4 w-4" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Detail Modal */}
      {showDetailModal && selectedRegistration && (
        <div className="modal-overlay">
          <div className="modal-content max-w-2xl">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-xl font-semibold">Detail Pendaftaran</h3>
              <button
                onClick={() => setShowDetailModal(false)}
                className="text-gray-500 hover:text-gray-700"
              >
                <XCircle className="h-6 w-6" />
              </button>
            </div>

            <div className="space-y-6">
              {/* Basic Info */}
              <div>
                <h4 className="font-medium text-gray-900 mb-3">Informasi Dasar</h4>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="text-gray-600">ID Pendaftaran:</span>
                    <p className="font-mono">{selectedRegistration.id}</p>
                  </div>
                  <div>
                    <span className="text-gray-600">Status:</span>
                    <div className="mt-1">
                      <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(selectedRegistration.status)}`}>
                        {getStatusIcon(selectedRegistration.status)}
                        <span className="ml-1">{selectedRegistration.status}</span>
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Personal Info */}
              <div>
                <h4 className="font-medium text-gray-900 mb-3">Identitas Peserta</h4>
                <div className="grid grid-cols-1 gap-3 text-sm">
                  <div className="flex items-center">
                    <Users className="h-4 w-4 text-gray-400 mr-2" />
                    <span className="text-gray-600 mr-2">Nama:</span>
                    <span className="font-medium">{selectedRegistration.namaLengkap}</span>
                  </div>
                  <div className="flex items-center">
                    <Mail className="h-4 w-4 text-gray-400 mr-2" />
                    <span className="text-gray-600 mr-2">Email:</span>
                    <span className="font-medium">{selectedRegistration.email}</span>
                  </div>
                  <div className="flex items-center">
                    <Phone className="h-4 w-4 text-gray-400 mr-2" />
                    <span className="text-gray-600 mr-2">WhatsApp:</span>
                    <span className="font-medium">{selectedRegistration.nomorWhatsApp}</span>
                  </div>
                </div>
              </div>

              {/* Academic Info */}
              <div>
                <h4 className="font-medium text-gray-900 mb-3">Informasi Akademik</h4>
                <div className="grid grid-cols-1 gap-3 text-sm">
                  <div className="flex items-center">
                    <GraduationCap className="h-4 w-4 text-gray-400 mr-2" />
                    <span className="text-gray-600 mr-2">Universitas:</span>
                    <span className="font-medium">{selectedRegistration.universitas}</span>
                  </div>
                  <div className="flex items-center">
                    <BookOpen className="h-4 w-4 text-gray-400 mr-2" />
                    <span className="text-gray-600 mr-2">Jurusan:</span>
                    <span className="font-medium">{selectedRegistration.jurusan}</span>
                  </div>
                  <div className="flex items-center">
                    <Calendar className="h-4 w-4 text-gray-400 mr-2" />
                    <span className="text-gray-600 mr-2">Semester:</span>
                    <span className="font-medium">{selectedRegistration.semester}</span>
                  </div>
                </div>
              </div>

              {/* Class Info */}
              <div>
                <h4 className="font-medium text-gray-900 mb-3">Pilihan Kelas</h4>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="text-gray-600">Mata Kuliah:</span>
                    <p className="font-medium">{selectedRegistration.mataKuliah}</p>
                  </div>
                  <div>
                    <span className="text-gray-600">Paket:</span>
                    <p className="font-medium">{selectedRegistration.jenisPaket}</p>
                  </div>
                  <div>
                    <span className="text-gray-600">Pertemuan:</span>
                    <p className="font-medium">{selectedRegistration.jumlahPertemuan}x</p>
                  </div>
                  <div>
                    <span className="text-gray-600">Waktu:</span>
                    <p className="font-medium">{selectedRegistration.waktuBelajar}</p>
                  </div>
                  <div className="col-span-2">
                    <span className="text-gray-600">Hari:</span>
                    <p className="font-medium">{selectedRegistration.hariBelajar?.join(', ')}</p>
                  </div>
                </div>
              </div>

              {/* Additional Info */}
              {selectedRegistration.catatanTambahan && (
                <div>
                  <h4 className="font-medium text-gray-900 mb-3">Catatan Tambahan</h4>
                  <p className="text-sm text-gray-600 bg-gray-50 p-3 rounded">
                    {selectedRegistration.catatanTambahan}
                  </p>
                </div>
              )}

              {/* Status Actions */}
              {selectedRegistration.status === 'pending' && (
                <div className="flex gap-3 pt-4 border-t">
                  <button
                    onClick={() => handleStatusUpdate(selectedRegistration.id, 'confirmed')}
                    className="btn btn-primary flex-1"
                  >
                    <CheckCircle className="h-4 w-4 mr-2" />
                    Konfirmasi
                  </button>
                  <button
                    onClick={() => handleStatusUpdate(selectedRegistration.id, 'rejected')}
                    className="btn btn-secondary flex-1"
                  >
                    <XCircle className="h-4 w-4 mr-2" />
                    Tolak
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Admin;