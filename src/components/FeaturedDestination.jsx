
import { roomsDummyData } from '../assets/assets'
import Hotelcard from './Hotelcard'
import Title from './Title'
import { useNavigate } from 'react-router-dom'

const FeaturedDestination = () => {
  const navigate = useNavigate()
  return (
    <div className='px-4 md:px-24 bg-slate-50 py-20'>
  <Title title='Featured Destination' subtitle='Discover our handipicked selection of exceptional properties around the world, offering unparalleled luxury and unforgettable experiences' />

  <div className='flex flex-wrap items-center justify-center gap-6 mt-20'>
    {roomsDummyData.slice(0, 4).map((room, index) => (
      <Hotelcard key={room._id} room={room} index={index} />
    ))}
  </div>

  <div className="flex justify-center">
    <button
      onClick={() => {
        navigate('/rooms')
        scrollTo(0, 0)
      }}
      className='my-16 px-4 text-sm font-medium border border-gray-300 rounded bg-white hover:bg-gray-100 transition-all cursor-pointer'
    >
      View all destinations
    </button>
  </div>
</div>
   
  )
}

export default FeaturedDestination


