
function Navbar() {
  return (
    <nav className="bottom-navbar">

      {/* Menu Beranda */}
      <a href="#" className="nav-item">
        <span className="nav-icon">🏠</span>
        <span>Beranda</span>
      </a>

      {/* Menu Ruangan */}
      <a href="#" className="nav-item active">
        <span className="nav-icon">🔍</span>
        <span>Ruangan</span>
      </a>

      {/* Menu Riwayat */}
      <a href="#" className="nav-item">
        <span className="nav-icon">🕒</span>
        <span>Riwayat</span>
      </a>

      {/* Menu Akun */}
      <a href="#" className="nav-item">
        <span className="nav-icon">👤</span>
        <span>Akun</span>
      </a>

    </nav>
  )
}

export default Navbar
