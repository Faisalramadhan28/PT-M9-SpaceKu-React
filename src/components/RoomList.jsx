
import RoomCard from './RoomCard'

function RoomList(props) {
  return (
    <section className="room-list">

      {props.rooms.length > 0 ? (

        props.rooms.map((room) => (
          <RoomCard
            key={room.id}
            room={room}
          />
        ))

      ) : (

        <div className="empty-state">
          <h3>Ruangan tidak ditemukan</h3>

          <p>
            Coba gunakan kata pencarian atau
            filter status yang berbeda.
          </p>
        </div>

      )}

    </section>
  )
}

export default RoomList
