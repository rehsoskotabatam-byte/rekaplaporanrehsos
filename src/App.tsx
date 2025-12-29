import React, { useState, useEffect } from 'react';
import { BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { Users, FileText, TrendingUp, Plus, Home, ClipboardList, Search, Edit2, Trash2, X, Filter } from 'lucide-react';
import { SpeedInsights } from '@vercel/speed-insights/react';

const App = () => {
  const [activeMenu, setActiveMenu] = useState('dashboard');
  const [pmksData, setPmksData] = useState([]);
  const [filteredData, setFilteredData] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterKecamatan, setFilterKecamatan] = useState('');
  const [filterKategori, setFilterKategori] = useState('');
  const [editingId, setEditingId] = useState(null);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [deleteId, setDeleteId] = useState(null);
  const [formData, setFormData] = useState({
    nama: '',
    nik: '',
    alamat: '',
    kelurahan: '',
    kecamatan: '',
    jenisKelamin: '',
    usia: '',
    kategoriPMKS: '',
    tanggalPendataan: new Date().toISOString().split('T')[0]
  });

  const kategoriPMKS = [
    'Anak Terlantar',
    'Anak Jalanan',
    'Lanjut Usia Terlantar',
    'Penyandang Disabilitas',
    'Korban Tindak Kekerasan',
    'Pekerja Migran Bermasalah',
    'Korban Penyalahgunaan NAPZA',
    'Keluarga Fakir Miskin',
    'Komunitas Adat Terpencil',
    'Gelandangan dan Pengemis'
  ];

  const kelurahan = ['Baloi Permai', 'Sei Panas', 'Tanjung Uncang', 'Batu Selicin', 'Bengkong Laut', 'Sagulung', 'Sei Jodoh'];
  const kecamatan = ['Batam Kota', 'Bengkong', 'Sagulung', 'Sekupang', 'Batu Aji', 'Nongsa', 'Lubuk Baja'];

  useEffect(() => {
    applyFilters();
  }, [pmksData, searchQuery, filterKecamatan, filterKategori]);

  const applyFilters = () => {
    let filtered = [...pmksData];

    // Search filter
    if (searchQuery) {
      filtered = filtered.filter(item =>
        item.nama.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.nik.includes(searchQuery) ||
        item.alamat.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // Kecamatan filter
    if (filterKecamatan) {
      filtered = filtered.filter(item => item.kecamatan === filterKecamatan);
    }

    // Kategori filter
    if (filterKategori) {
      filtered = filtered.filter(item => item.kategoriPMKS === filterKategori);
    }

    setFilteredData(filtered);
  };

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (editingId) {
      // Update existing data
      const updatedData = pmksData.map(item =>
        item.id === editingId ? { ...formData, id: editingId, tanggalInput: item.tanggalInput } : item
      );
      setPmksData(updatedData);
      alert('Data PMKS berhasil diperbarui!');
      setEditingId(null);
    } else {
      // Add new data
      const newData = {
        ...formData,
        id: Date.now(),
        tanggalInput: new Date().toLocaleString('id-ID')
      };
      setPmksData([...pmksData, newData]);
      alert('Data PMKS berhasil disimpan!');
    }
    
    resetForm();
    setActiveMenu('laporan');
  };

  const handleEdit = (item) => {
    setFormData({
      nama: item.nama,
      nik: item.nik,
      alamat: item.alamat,
      kelurahan: item.kelurahan,
      kecamatan: item.kecamatan,
      jenisKelamin: item.jenisKelamin,
      usia: item.usia,
      kategoriPMKS: item.kategoriPMKS,
      tanggalPendataan: item.tanggalPendataan
    });
    setEditingId(item.id);
    setActiveMenu('input');
  };

  const handleDelete = (id) => {
    setDeleteId(id);
    setShowDeleteModal(true);
  };

  const confirmDelete = () => {
    setPmksData(pmksData.filter(item => item.id !== deleteId));
    setShowDeleteModal(false);
    setDeleteId(null);
    alert('Data berhasil dihapus!');
  };

  const resetForm = () => {
    setFormData({
      nama: '',
      nik: '',
      alamat: '',
      kelurahan: '',
      kecamatan: '',
      jenisKelamin: '',
      usia: '',
      kategoriPMKS: '',
      tanggalPendataan: new Date().toISOString().split('T')[0]
    });
  };

  const resetFilters = () => {
    setSearchQuery('');
    setFilterKecamatan('');
    setFilterKategori('');
  };

  const getStatistik = () => {
    const kategoriCount = {};
    kategoriPMKS.forEach(k => kategoriCount[k] = 0);
    pmksData.forEach(item => {
      if (kategoriCount.hasOwnProperty(item.kategoriPMKS)) {
        kategoriCount[item.kategoriPMKS]++;
      }
    });
    return Object.keys(kategoriCount).map(key => ({
      name: key,
      value: kategoriCount[key]
    }));
  };

  const getKecamatanStats = () => {
    const kecCount = {};
    kecamatan.forEach(k => kecCount[k] = 0);
    pmksData.forEach(item => {
      if (kecCount.hasOwnProperty(item.kecamatan)) {
        kecCount[item.kecamatan]++;
      }
    });
    return Object.keys(kecCount).map(key => ({
      name: key,
      total: kecCount[key]
    }));
  };

  const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884D8', '#82CA9D', '#FFC658', '#FF6B6B', '#4ECDC4', '#45B7D1'];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-blue-700 text-white shadow-lg">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="bg-white p-2 rounded-lg">
                <Users className="w-8 h-8 text-blue-700" />
              </div>
              <div>
                <h1 className="text-2xl font-bold">Dinas Sosial dan Pemberdayaan Masyarakat</h1>
                <p className="text-blue-100">Kota Batam - Bidang Rehabilitasi Sosial</p>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Navigation */}
      <nav className="bg-white shadow-md border-b">
        <div className="container mx-auto px-4">
          <div className="flex space-x-1">
            <button
              onClick={() => setActiveMenu('dashboard')}
              className={`flex items-center space-x-2 px-6 py-4 font-medium transition-colors ${
                activeMenu === 'dashboard' 
                  ? 'text-blue-700 border-b-2 border-blue-700' 
                  : 'text-gray-600 hover:text-blue-700'
              }`}
            >
              <Home className="w-5 h-5" />
              <span>Dashboard</span>
            </button>
            <button
              onClick={() => {
                setActiveMenu('input');
                if (editingId) {
                  setEditingId(null);
                  resetForm();
                }
              }}
              className={`flex items-center space-x-2 px-6 py-4 font-medium transition-colors ${
                activeMenu === 'input' 
                  ? 'text-blue-700 border-b-2 border-blue-700' 
                  : 'text-gray-600 hover:text-blue-700'
              }`}
            >
              <Plus className="w-5 h-5" />
              <span>Input Data PMKS</span>
            </button>
            <button
              onClick={() => setActiveMenu('laporan')}
              className={`flex items-center space-x-2 px-6 py-4 font-medium transition-colors ${
                activeMenu === 'laporan' 
                  ? 'text-blue-700 border-b-2 border-blue-700' 
                  : 'text-gray-600 hover:text-blue-700'
              }`}
            >
              <ClipboardList className="w-5 h-5" />
              <span>Laporan Rekap</span>
            </button>
          </div>
        </div>
      </nav>

      {/* Content */}
      <main className="container mx-auto px-4 py-8">
        {/* Dashboard */}
        {activeMenu === 'dashboard' && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-3xl font-bold text-gray-800">Dashboard PMKS</h2>
              <div className="text-sm text-gray-600">
                Terakhir diperbarui: {new Date().toLocaleString('id-ID')}
              </div>
            </div>

            {/* Statistics Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-gradient-to-br from-blue-500 to-blue-600 text-white rounded-lg shadow-lg p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-blue-100 text-sm font-medium">Total PMKS</p>
                    <p className="text-4xl font-bold mt-2">{pmksData.length}</p>
                  </div>
                  <Users className="w-12 h-12 text-blue-200" />
                </div>
              </div>
              <div className="bg-gradient-to-br from-green-500 to-green-600 text-white rounded-lg shadow-lg p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-green-100 text-sm font-medium">Kategori Aktif</p>
                    <p className="text-4xl font-bold mt-2">
                      {getStatistik().filter(d => d.value > 0).length}
                    </p>
                  </div>
                  <FileText className="w-12 h-12 text-green-200" />
                </div>
              </div>
              <div className="bg-gradient-to-br from-purple-500 to-purple-600 text-white rounded-lg shadow-lg p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-purple-100 text-sm font-medium">Bulan Ini</p>
                    <p className="text-4xl font-bold mt-2">
                      {pmksData.filter(d => {
                        const itemDate = new Date(d.tanggalPendataan);
                        const now = new Date();
                        return itemDate.getMonth() === now.getMonth() && 
                               itemDate.getFullYear() === now.getFullYear();
                      }).length}
                    </p>
                  </div>
                  <TrendingUp className="w-12 h-12 text-purple-200" />
                </div>
              </div>
            </div>

            {/* Charts */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Bar Chart */}
              <div className="bg-white rounded-lg shadow-lg p-6">
                <h3 className="text-xl font-bold text-gray-800 mb-4">Distribusi PMKS per Kecamatan</h3>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={getKecamatanStats()}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" angle={-45} textAnchor="end" height={100} />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey="total" fill="#3B82F6" />
                  </BarChart>
                </ResponsiveContainer>
              </div>

              {/* Pie Chart */}
              <div className="bg-white rounded-lg shadow-lg p-6">
                <h3 className="text-xl font-bold text-gray-800 mb-4">Kategori PMKS</h3>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={getStatistik().filter(d => d.value > 0)}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={(entry) => `${entry.name}: ${entry.value}`}
                      outerRadius={80}
                      fill="#8884d8"
                      dataKey="value"
                    >
                      {getStatistik().filter(d => d.value > 0).map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        )}

        {/* Form Input */}
        {activeMenu === 'input' && (
          <div className="max-w-4xl mx-auto">
            <div className="bg-white rounded-lg shadow-lg p-8">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-3xl font-bold text-gray-800">
                  {editingId ? 'Edit Data PMKS' : 'Form Input Data PMKS'}
                </h2>
                {editingId && (
                  <button
                    onClick={() => {
                      setEditingId(null);
                      resetForm();
                    }}
                    className="px-4 py-2 bg-gray-500 text-white rounded-lg hover:bg-gray-600 transition-colors"
                  >
                    Batal Edit
                  </button>
                )}
              </div>
              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Nama Lengkap *
                    </label>
                    <input
                      type="text"
                      name="nama"
                      value={formData.nama}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="Masukkan nama lengkap"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      NIK *
                    </label>
                    <input
                      type="text"
                      name="nik"
                      value={formData.nik}
                      onChange={handleInputChange}
                      required
                      pattern="[0-9]{16}"
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="16 digit NIK"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Alamat *
                  </label>
                  <textarea
                    name="alamat"
                    value={formData.alamat}
                    onChange={handleInputChange}
                    required
                    rows="3"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Masukkan alamat lengkap"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Kelurahan *
                    </label>
                    <select
                      name="kelurahan"
                      value={formData.kelurahan}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option value="">Pilih Kelurahan</option>
                      {kelurahan.map(k => (
                        <option key={k} value={k}>{k}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Kecamatan *
                    </label>
                    <select
                      name="kecamatan"
                      value={formData.kecamatan}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option value="">Pilih Kecamatan</option>
                      {kecamatan.map(k => (
                        <option key={k} value={k}>{k}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Jenis Kelamin *
                    </label>
                    <select
                      name="jenisKelamin"
                      value={formData.jenisKelamin}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option value="">Pilih</option>
                      <option value="Laki-laki">Laki-laki</option>
                      <option value="Perempuan">Perempuan</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Usia *
                    </label>
                    <input
                      type="number"
                      name="usia"
                      value={formData.usia}
                      onChange={handleInputChange}
                      required
                      min="0"
                      max="150"
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="Tahun"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Tanggal Pendataan *
                    </label>
                    <input
                      type="date"
                      name="tanggalPendataan"
                      value={formData.tanggalPendataan}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Kategori PMKS *
                  </label>
                  <select
                    name="kategoriPMKS"
                    value={formData.kategoriPMKS}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="">Pilih Kategori PMKS</option>
                    {kategoriPMKS.map(k => (
                      <option key={k} value={k}>{k}</option>
                    ))}
                  </select>
                </div>

                <div className="flex justify-end space-x-4 pt-4">
                  <button
                    onClick={() => {
                      setActiveMenu('dashboard');
                      if (editingId) {
                        setEditingId(null);
                        resetForm();
                      }
                    }}
                    className="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors font-medium"
                  >
                    Batal
                  </button>
                  <button
                    onClick={handleSubmit}
                    className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium shadow-lg"
                  >
                    {editingId ? 'Update Data' : 'Simpan Data'}
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Laporan Rekap */}
        {activeMenu === 'laporan' && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-3xl font-bold text-gray-800">Laporan Rekap Data PMKS</h2>
              <button
                onClick={() => {
                  const csv = [
                    ['No', 'Nama', 'NIK', 'Alamat', 'Kelurahan', 'Kecamatan', 'Jenis Kelamin', 'Usia', 'Kategori PMKS', 'Tanggal Pendataan'],
                    ...filteredData.map((d, i) => [
                      i + 1, d.nama, d.nik, d.alamat, d.kelurahan, d.kecamatan, d.jenisKelamin, d.usia, d.kategoriPMKS, d.tanggalPendataan
                    ])
                  ].map(row => row.join(',')).join('\n');
                  const blob = new Blob([csv], { type: 'text/csv' });
                  const url = window.URL.createObjectURL(blob);
                  const a = document.createElement('a');
                  a.href = url;
                  a.download = `laporan-pmks-${new Date().toISOString().split('T')[0]}.csv`;
                  a.click();
                }}
                className="px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors font-medium shadow-lg"
              >
                Ekspor CSV
              </button>
            </div>

            {/* Search and Filter Section */}
            <div className="bg-white rounded-lg shadow-lg p-6">
              <div className="flex items-center gap-2 mb-4">
                <Filter className="w-5 h-5 text-gray-600" />
                <h3 className="text-lg font-semibold text-gray-800">Pencarian & Filter</h3>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div className="md:col-span-2">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                    <input
                      type="text"
                      placeholder="Cari berdasarkan nama, NIK, atau alamat..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                </div>
                
                <div>
                  <select
                    value={filterKecamatan}
                    onChange={(e) => setFilterKecamatan(e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="">Semua Kecamatan</option>
                    {kecamatan.map(k => (
                      <option key={k} value={k}>{k}</option>
                    ))}
                  </select>
                </div>
                
                <div>
                  <select
                    value={filterKategori}
                    onChange={(e) => setFilterKategori(e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="">Semua Kategori</option>
                    {kategoriPMKS.map(k => (
                      <option key={k} value={k}>{k}</option>
                    ))}
                  </select>
                </div>
              </div>

              {(searchQuery || filterKecamatan || filterKategori) && (
                <div className="mt-4 flex items-center justify-between">
                  <p className="text-sm text-gray-600">
                    Menampilkan {filteredData.length} dari {pmksData.length} data
                  </p>
                  <button
                    onClick={resetFilters}
                    className="text-sm text-blue-600 hover:text-blue-700 font-medium"
                  >
                    Reset Filter
                  </button>
                </div>
              )}
            </div>

            {/* Table */}
            <div className="bg-white rounded-lg shadow-lg overflow-hidden">
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-blue-700 text-white">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider">No</th>
                      <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider">Nama</th>
                      <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider">NIK</th>
                      <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider">Kelurahan</th>
                      <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider">Kecamatan</th>
                      <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider">L/P</th>
                      <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider">Usia</th>
                      <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider">Kategori PMKS</th>
                      <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider">Tanggal</th>
                      <th className="px-6 py-3 text-center text-xs font-medium uppercase tracking-wider">Aksi</th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {filteredData.length === 0 ? (
                      <tr>
                        <td colSpan="10" className="px-6 py-8 text-center text-gray-500">
                          {pmksData.length === 0 ? 'Belum ada data PMKS yang diinput' : 'Tidak ada data yang sesuai dengan filter'}
                        </td>
                      </tr>
                    ) : (
                      filteredData.map((data, index) => (
                        <tr key={data.id} className="hover:bg-gray-50">
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{index + 1}</td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{data.nama}</td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{data.nik}</td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{data.kelurahan}</td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{data.kecamatan}</td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{data.jenisKelamin}</td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{data.usia}</td>
                          <td className="px-6 py-4 text-sm text-gray-900">{data.kategoriPMKS}</td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{data.tanggalPendataan}</td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-center">
                            <div className="flex items-center justify-center space-x-2">
                              <button
                                onClick={() => handleEdit(data)}
                                className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                                title="Edit"
                              >
                                <Edit2 className="w-4 h-4" />
                              </button>
                              <button
                                onClick={() => handleDelete(data.id)}
                                className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                                title="Hapus"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Delete Confirmation Modal */}
      {showDeleteModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg shadow-xl max-w-md w-full p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-bold text-gray-800">Konfirmasi Hapus</h3>
              <button
                onClick={() => setShowDeleteModal(false)}
                className="text-gray-400 hover:text-gray-600"
              >
                <X className="w-6 h-6" />
              </button>
            </div>
            <p className="text-gray-600 mb-6">
              Apakah Anda yakin ingin menghapus data ini? Tindakan ini tidak dapat dibatalkan.
            </p>
            <div className="flex justify-end space-x-4">
              <button
                onClick={() => setShowDeleteModal(false)}
                className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
              >
                Batal
              </button>
              <button
                onClick={confirmDelete}
                className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
              >
                Ya, Hapus
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Footer */}
      <footer className="bg-gray-800 text-white mt-12">
        <div className="container mx-auto px-4 py-6">
          <div className="text-center">
            <p className="text-sm">
              © 2024 Dinas Sosial dan Pemberdayaan Masyarakat Kota Batam
            </p>
            <p className="text-xs text-gray-400 mt-1">
              Bidang Rehabilitasi Sosial - Sistem Informasi PMKS
            </p>
          </div>
        </div>
      </footer>
      <SpeedInsights />
    </div>
  );
};

export default App;