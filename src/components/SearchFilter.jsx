
function SearchFilter(props) {
  return (
    <div className="search" role="search">

      <span className="search__icon">
        🔍
      </span>

      <input
        className="search__input"
        type="search"
        placeholder="Cari nama ruangan..."
        value={props.search}
        onChange={props.onSearchChange}
      />

    </div>
  )
}

export default SearchFilter
