
function RoomCard(props) {
  return (
    <article className="room-card">

      {/* Foto ruangan */}
      <img
        className="room-card__image"
        src={props.room.image}
        alt={props.room.name}
      />

      {/* Informasi ruangan */}
      <div className="room-card__info">

        {/* Nama ruangan */}
        <h3 className="room-card__name">
          {props.room.name}
        </h3>

        {/* Jadwal ruangan */}
        <p className="room-card__time">
          <span>◷</span>
          {props.room.time}
        </p>

      </div>

      {/* Status dan ikon panah */}
      <div className="room-card__right">

        <span
          className={`room-card__status status-${props.room.status.toLowerCase()}`}
        >
          {props.room.status}
        </span>

        <span className="room-card__arrow">
          ›
        </span>

      </div>

    </article>
  )
}

export default RoomCard
