
function Header(props) {
  return (
    <header className="topbar">

      <button
        type="button"
        className="icon-btn"
        aria-label="Kembali"
      >
        &larr;
      </button>

      <h1 className="topbar__title">
        {props.title}
      </h1>

      <button
        type="button"
        className="icon-btn icon-btn--raised"
        aria-label="Urutkan nama A-Z"
      >
        &#8645;
      </button>

    </header>
  )
}

export default Header
