
// import { facilityIcons, roomsDummyData } from '../assets/assets';

// import { useNavigate } from 'react-router-dom';
// import StarRating from '../components/StarRating';
// import { assets } from '../assets/assets';
// import { useState } from 'react';

// const AllRooms = () => {
//     const navigate = useNavigate()
//     const [openFilters, setOpenFilters] = useState(false)
//     return (
//         <div className='flex flex-col-reverse  lg-flex-row item-start justify-between pt-28 md:pt-35 px-4 md:px-19'>

//             <div>
//                 <div className='flex flex-col items-start teext-left'>
//                     <h1 className='font-playfair text-4xl md:text-[40px]'>Hotel Rooms</h1>
//                     <p className='text-sm md:text-base text-gray-500/90 mt-2 max-w-174'>Take advantage of our limited offers  and special pacages to enhance youyr stay ansd create unforgettale memories</p>

//                 </div>
//                 {roomsDummyData.map((room) => (
//                     <div key={room._id} className='flex flex-col md:flex-row items-start py-10 gap-6 border-b border-gray-300 last:pb-30 last:border-0'>
//                         <img onClick={() => { navigate(`/rooms/${room._id}) `) }} src={room.images[0]} alt='view room detrails' className='max-h-65 md:w-80 rounded-xl shadow-lg object-cover cursor-pointer' />
//                         <div>
//                             <p>{room.hotel.city}</p>
//                             <p>{room.hotel.name}</p>
//                             <div className='flex items-center'>
//                                 <StarRating />
//                                 <p className='ml-2'>200+ reviews</p>
//                             </div>
//                             <div className='flex items-center gap-1 text-gray-500 mt-2 text-sm'>
//                                 <img src={assets.locationIcon} alt='location ickon ' />
//                                 <span>{room.hotel.address}</span>


//                             </div>
//                             {/* Room aminities */}
//                             <div className='flex flex-wrap items-center mt-3 mb-6 gap-4'>
//                                 {room.amenities.map((item, index) => (
//                                     <div key={index} className='flex items-center gap-2 px-3 py-2 rounded-lg bg-[#F5F5FF]/70'>
//                                         <img src={facilityIcons[item]} alt={item} className='w-5 h-5' />
//                                         <p>{item}</p>
//                                     </div>
//                                 ))}
//                             </div>
//                             {/* room price per night */}
//                             <p className='tetx-xl font-medium text-gray-700'>
//                                 ${room.pricePerNight}/night
//                             </p>
//                         </div>
//                     </div>
//                 ))}

//             </div>


//             <div className='bg-white w-80 border border-gray-300 text-gray-600 max-lg:mb-8 min-lg:mt-16'>
//                 <div className={`flex items-center justify-between px-5 py-2.5 `}>
//                     <p className='tetx-base font-medium text-gray-800'>FILTERS</p>
//                     <div className='text-xs cursor-pointer'>
//                         <span onClick={() => setOpenFilters(!openFilters)} className='lg:hidden'>{openFilters ? 'HIDE' : 'SHOW'}HIDE</span>
//                         <span className='hidden lg:block'>CLEAR</span>
//                     </div>
//                 </div>
//                 <div className={`${openFilters ? 'h-auto ' : 'h-0 lg-h-auto overflow-hidden transition-all duration-700'}`}>
//                     <div className='px-5 pt-5'>
//                         <p className='font-medium text-gray-800 pb-2'>Popular Filters</p>
//                     </div>
//                 </div>
//             </div>



//         </div>



//     )
// }

// export default AllRooms

//    {roomsDummyData.map((room) => (
//                     <div key={room._id} className='flex flex-col md:flex-row items-start py-10 gap-6 border-b border-gray-300 last:pb-30 last:border-0'>
//                         <img onClick={() => { navigate(`/rooms/${room._id}) `) }} src={room.images[0]} alt='view room detrails' className='max-h-65 md:w-80 rounded-xl shadow-lg object-cover cursor-pointer' />
//                         <div>
//                             <p>{room.hotel.city}</p>
//                             <p>{room.hotel.name}</p>
//                             <div className='flex items-center'>
//                                 <StarRating />
//                                 <p className='ml-2'>200+ reviews</p>
//                             </div>
//                             <div className='flex items-center gap-1 text-gray-500 mt-2 text-sm'>
//                                 <img src={assets.locationIcon} alt='location ickon ' />
//                                 <span>{room.hotel.address}</span>


//                             </div>
//                             {/* Room aminities */}
//                             <div className='flex flex-wrap items-center mt-3 mb-6 gap-4'>
//                                 {room.amenities.map((item, index) => (
//                                     <div key={index} className='flex items-center gap-2 px-3 py-2 rounded-lg bg-[#F5F5FF]/70'>
//                                         <img src={facilityIcons[item]} alt={item} className='w-5 h-5' />
//                                         <p>{item}</p>
//                                     </div>
//                                 ))}
//                             </div>
//                             {/* room price per night */}
//                             <p className='tetx-xl font-medium text-gray-700'>
//                                 ${room.pricePerNight}/night
//                             </p>
//                         </div>
//                     </div>
//                 ))}
// import React from 'react'

// const mt = () => {
//   return (
//     <div>
      
//     </div>
//   )
// }

// export default mt
