
function StatusFilter(props) {
  return (
    <div className="status-filter">

      <button
        className={
          props.status === 'Semua'
            ? 'status-btn active'
            : 'status-btn'
        }
        onClick={() => props.onStatusChange('Semua')}
      >
        Semua
      </button>

      <button
        className={
          props.status === 'Tersedia'
            ? 'status-btn active'
            : 'status-btn'
        }
        onClick={() => props.onStatusChange('Tersedia')}
      >
        Tersedia
      </button>

      <button
        className={
          props.status === 'Terisi'
            ? 'status-btn active'
            : 'status-btn'
        }
        onClick={() => props.onStatusChange('Terisi')}
      >
        Terisi
      </button>

      <button
        className={
          props.status === 'Perbaikan'
            ? 'status-btn active'
            : 'status-btn'
        }
        onClick={() => props.onStatusChange('Perbaikan')}
      >
        Perbaikan
      </button>

    </div>
  )
}

export default StatusFilter
