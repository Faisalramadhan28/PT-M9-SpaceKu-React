
import { useState } from 'react'

import './App.css'

// Import komponen
import Header from './components/Header'
import SearchFilter from './components/SearchFilter'
import StatusFilter from './components/StatusFilter'
import RoomList from './components/RoomList'
import Navbar from './components/Navbar'

// Import data ruangan
import rooms from './data/rooms'

function App() {

  // State untuk menyimpan kata pencarian
  const [search, setSearch] = useState('')

  // State untuk menyimpan filter status
  const [status, setStatus] = useState('Semua')


  // Fungsi untuk menangani pencarian
  function handleSearchChange(event) {
    setSearch(event.target.value)
  }


  // Fungsi untuk menangani perubahan filter status
  function handleStatusChange(selectedStatus) {
    setStatus(selectedStatus)
  }


  // Filter data ruangan berdasarkan pencarian dan status
  const filteredRooms = rooms.filter((room) => {

    // Check nama ruangan
    const matchesSearch = room.name
      .toLowerCase()
      .includes(search.toLowerCase())

    // Check status ruangan
    const matchesStatus =
      status === 'Semua' || room.status === status

    // Kedua kondisi harus terpenuhi
    return matchesSearch && matchesStatus

  })


  return (
    <div className="app">

      {/* Header halaman */}
      <Header title="Cari Ruangan" />


      {/* Konten utama */}
      <main className="content">

        {/* Kolom pencarian */}
        <SearchFilter
          search={search}
          onSearchChange={handleSearchChange}
        />


        {/* Filter status */}
        <StatusFilter
          status={status}
          onStatusChange={handleStatusChange}
        />


        {/* Jumlah ruangan */}
        <p className="room-count">
          {filteredRooms.length} ruangan ditemukan
        </p>


        {/* Daftar kartu ruangan */}
        <RoomList
          rooms={filteredRooms}
        />

      </main>


      {/* Navigasi*/}
      <Navbar />

    </div>
  )
}

export default App
