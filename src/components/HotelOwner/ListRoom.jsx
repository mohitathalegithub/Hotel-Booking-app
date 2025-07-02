// import React, { useState } from 'react'
// import { roomsDummyData } from '../../assets/assets'
// import Title from '../Title'

// const ListRoom = () => {
//   const [rooms,setRooms]=useState(roomsDummyData)
//   return (
//     <div>
//       <Title align='left' font='outfit' title='Room listings' subtitle='view,edit or manage all rooms.keep the information up-to-date to provide the bet experince for users' />
//       <p className=''>All Rooms</p>
//       <div className='w-full max-w-3xl text-left border border-gray-300 rounded-lg max-h-80 overflow-scroll mt-3'>
// <table className='w-full'>


//    <thead className='bg-gray-50'>

// <tr>
//  <th className='py-3 px-4 text-gray-800 font-medium'> Name</th>
 
//  <th className='py-3 px-4 text-gray-800 font-medium'>Facility</th>
//  <th className='py-3 px-4 text-gray-800 font-medium text-center'>Price/night</th>
//  <th className='py-3 px-4 text-gray-800 font-medium'>Actions</th>
// </tr>
//     </thead>
// </table>
// <tbody>
//   {
//     rooms.map((item,index)=>(
//       <tr>
// <td className='py-3 px-4 text-gray border-t border-gray-300'>
// {item.roomType}
  
// </td>
// <td className='py-3 px-4 text-gray border-t border-gray-300'>
// {item.amenities.join(',')}
  
// </td>
// <td className='py-3 px-4 text-gray-700 border-t border-gray-300 '>
// {item.pricePerNight}
  
// </td>
// <td className='py-3 px-4 text-gray border-t border-gray-300 text-sm text-red-500 text-center'>
// <label htmlFor="" className='relative inline-flex items-center cursor-pointer text-gray-900 gap-3'>

// <input type="checkbox" className='sr-only-peer ' checked={item.isAvailable} />
// <div className='w-12 h-7 bg-slate-300 rounded-full peer peer-checked:bg-blue-600 transition-colors duration-200'>
// <span className='dot absolute left-1 top-1 w-5 h-5 bg-white rounded-full transition-transform duration-200 ease-in-out peer-checked:translate-x-5'>

// </span>

// </div>
// </label>
  
// </td>
// </tr>
//     ))
//   }
// </tbody>
//       </div>
//     </div>
//   )
// }

// export default ListRoom
import React, { useState } from 'react'
import { roomsDummyData } from '../../assets/assets'
import Title from '../Title'

const ListRoom = () => {
  const [rooms, setRooms] = useState(roomsDummyData)

  // Optional: toggle availability
  const toggleAvailability = (index) => {
    const updatedRooms = [...rooms]
    updatedRooms[index].isAvailable = !updatedRooms[index].isAvailable
    setRooms(updatedRooms)
  }

  return (
    <div>
      <Title
        align='left'
        font='outfit'
        title='Room listings'
        subtitle='View, edit or manage all rooms. Keep the information up-to-date to provide the best experience for users.'
      />

      <p className='mt-4 font-semibold'>All Rooms</p>

      <div className='w-full max-w-3xl text-left border border-gray-300 rounded-lg max-h-80 overflow-scroll mt-3'>
        <table className='w-full'>
          <thead className='bg-gray-50'>
            <tr>
              <th className='py-3 px-4 text-gray-800 font-medium'>Name</th>
              <th className='py-3 px-4 text-gray-800 font-medium'>Facility</th>
              <th className='py-3 px-4 text-gray-800 font-medium text-center'>Price/night</th>
              <th className='py-3 px-4 text-gray-800 font-medium text-center'>Actions</th>
            </tr>
          </thead>

          <tbody>
            {rooms.map((item, index) => (
              <tr key={index}>
                <td className='py-3 px-4 border-t border-gray-300'>{item.roomType}</td>
                <td className='py-3 px-4 border-t border-gray-300'>{item.amenities.join(', ')}</td>
                <td className='py-3 px-4 border-t border-gray-300 text-center'>${item.pricePerNight}</td>
                <td className='py-3 px-4 border-t border-gray-300 text-center'>
                  <label className='relative inline-flex items-center cursor-pointer gap-3'>
                    <input
                      type="checkbox"
                      className='sr-only peer'
                      checked={item.isAvailable}
                      onChange={() => toggleAvailability(index)}
                    />
                    <div className='w-12 h-7 bg-slate-300 rounded-full peer peer-checked:bg-blue-600 transition-colors duration-200'>
                      <span className='dot absolute left-1 top-1 w-5 h-5 bg-white rounded-full transition-transform duration-200 ease-in-out peer-checked:translate-x-5'></span>
                    </div>
                  </label>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default ListRoom
