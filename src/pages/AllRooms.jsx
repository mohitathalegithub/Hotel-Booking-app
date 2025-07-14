
// import { facilityIcons, roomsDummyData } from '../assets/assets';

// import { useNavigate } from 'react-router-dom';
// import StarRating from '../components/StarRating';
// import { assets } from '../assets/assets';
// import { useState } from 'react';

// const AllRooms = () => {
//     const navigate = useNavigate()
//     const [openFilters, setOpenFilters] = useState(false)

// // data
//  const CheckBox=({label,selected=false,onChange=()=>{}})=>{
//     retrurn(
//         <label className='flex gap-3 items-center cursor-pointer mt-2 text-sm'>
//             <input type="checkbox" checked={selected} onChange={(e)=>onchange(e.target.checked,label)} />
// <span>{label}</span>
//         </label>
//     )

//  }
// //  radiobutton
// const RadioButton=({label,selected=false,onChange=()=>{}})=>{
//     retrurn(
//         <label className='flex gap-3 items-center cursor-pointer mt-2 text-sm'>
//             <input type="radio" name='sort option' checked={selected} onChange={(e)=>onchange(label)} />
// <span>{label}</span>
//         </label>
//     )

//  }
//     const roomTypes =
//         ['Sigle Bed', 'Double Bed', 'luxury Room', 'Family Suite']
//     const priceRanges = [
//         '0 to 500',
//         '500 to 1000',
//         '1000 to 2000',
//         '2000 to 3000',
//     ]
//     return (
//         <div>
//             <div className="pt-28 md:pt-35 px-4 md:px-16 lg:px-24 xl:px-32">
//                 <div className="flex flex-col items-start gap-4">
//                     <h1 className="font-playfair text-4xl font-bold">Hotel Rooms</h1>
//                     <p className="text-sm text-base text-gray-500 max-w-[174ch]">
//                         Take advantage of our limited-time offers and special packages to enhance your stay and create unforgettable memories.
//                     </p>
//                 </div>
//                 {roomsDummyData.map((room) => (
//                     <div key={room._id} className='flex flex-col md:flex-row items-start py-10 gap-6 border-b border-gray-300 last:pb-30 last:border-0'>
//                         <img onClick={() => { navigate(`/rooms/${room._id}`); scrollTo(0, 0) }} src={room.images[0]} alt="hotel image" title='view Room Details' className='max-h-65 md:w-100 rounded-xl shadow-lg object-cover cursor-pointer' />
//                         <div>
//                             <p className='text-gray-500 '>{room.hotel.city}</p>
//                             <p className='text-gray-800 text-3xl font-playfair cursor-pointer'>{room.hotel.name}</p>
//                             <div className='flex items-center'>
//                                 <StarRating />
//                                 <p className='ml-2'>200+ reviews</p>
//                             </div>
//                             <div className='flex items-center gap-1 text-gray-500 mt-2 text-sm'>
//                                 <img src={assets.locationIcon} alt="location icion" />
//                                 <span>{room.hotel.address}</span>
//                             </div>
//                             {/* room aminities */}
//                             <div className='flex flex-wrap items-center mt-3 mb-6 gap-4'>
//                                 {room.amenities.map((item, index) => (
//                                     <div key={index} className='flex items-center gap-2 px-3 py-2 rounded-lg bg-[#F5F5FF]/70'>
//                                         <img src={facilityIcons[item]} alt={item} className='w-5 h-5' />
//                                         <p className='text-xs'>{item}</p>
//                                     </div>
//                                 ))}
//                             </div>
//                             {/* room pricw per night */}
//                             <p className='tetx-xl font-medium text-gray-700'>
//                                 ${room.pricePerNight}/night
//                             </p>

//                         </div>
//                     </div>

//                 ))}

//             </div>
//             <div className='bg-white w-80 border-gray-300 text-gray-600 max:lg:mb-8 min-lg:mt-16'>
               
//                 <div className={`flex items-center justify-between px-5 py-2.5 min-lg:border-b border-gray-300 ${openFilters && 'border-b'} `}>
//                     <p className='text-base font-medium text-gray-800'>Filters</p>
//                     <div className='text-xs cursor-pointer'>
//                         <span onClick={()=>setOpenFilters(!openFilters)} className='lg:hidden'>{openFilters?'HIDE':
//                             'SHOW'}</span>
//                         <span className='hidden lg:block'>
//                             CLEAR
//                         </span>
//                     </div>
//                 </div>
//                 <div className={`${openFilters ?'h-auto' :'h-0 lg:h-auto over-flow-hidden transition-all duratoin-700'}`}>
// {/* <div className='px-5 pt-5'>
//     <p className='font-medium text-gray-800 pb-2'>popular filters</p>
//     {roomTypes.map((range,index)=>(
//         <CheckBox key={index} label={`${range}`}/>
//     ))}
// </div>
// <div className='px-5 pt-5'>
//     <p className='font-medium text-gray-800 pb-2'>
//         price range   </p>
// {priceRanges.map((range,index)=>(
//     <CheckBox key={index}label={`${range}`} />

// ))}
// </div>
// <div className='px-5 pt-5'>
// <p className='font-medium text-gray-800 pb-2'>
//         sort by   </p>
// </div> */}
//                 </div>
//             </div>

//         </div>



//     )
// }

// export default AllRooms

import { facilityIcons, roomsDummyData } from '../assets/assets';
import { useNavigate } from 'react-router-dom';
import StarRating from '../components/StarRating';
import { assets } from '../assets/assets';
import { useState } from 'react';

const CheckBox = ({ label, selected = false, onChange = () => {} }) => (
  <label className="flex gap-3 items-center cursor-pointer mt-2 text-sm">
    <input
      type="checkbox"
      checked={selected}
      onChange={(e) => onChange(e.target.checked, label)}
    />
    <span>{label}</span>
  </label>
);

const RadioButton = ({ label, selected = false, onChange = () => {} }) => (
  <label className="flex gap-3 items-center cursor-pointer mt-2 text-sm">
    <input
      type="radio"
      name="sort-option"
      checked={selected}
      onChange={() => onChange(label)}
    />
    <span>{label}</span>
  </label>
);


const AllRooms = () => {
  const navigate = useNavigate();
  const [openFilters, setOpenFilters] = useState(false);
const handleClearFilters = () => {
  setSelectedRoomTypes([]);
  setSelectedPriceRanges([]);
  setSelectedSort('');
};



  // handler funcitons
// NEW: function to add/remove checked room types
const handleRoomTypeChange = (checked, label) => {
  setSelectedRoomTypes((prev) =>
    checked ? [...prev, label] : prev.filter((item) => item !== label)
  );
};

// NEW: function to add/remove checked price ranges
const handlePriceRangeChange = (checked, label) => {
  setSelectedPriceRanges((prev) =>
    checked ? [...prev, label] : prev.filter((item) => item !== label)
  );
};

// NEW: function for radio button
const handleSortChange = (label) => {
  setSelectedSort(label);
};


  // NEW: states for checkboxes and radio buttons
const [selectedRoomTypes, setSelectedRoomTypes] = useState([]);
const [selectedPriceRanges, setSelectedPriceRanges] = useState([]);
const [selectedSort, setSelectedSort] = useState('');


  // Example filter state
  const roomTypes = ['Single Bed', 'Double Bed', 'Luxury Room', 'Family Suite'];
  const priceRanges = ['0 to 500', '500 to 1000', '1000 to 2000', '2000 to 3000'];

  return (
    <div className="pt-28 md:pt-35 px-4 md:px-16 lg:px-24 xl:px-32">
      <div className="flex flex-col lg:flex-row gap-8">
        {/* Rooms List */}
        <div className="flex-1">
          <div className="flex flex-col items-start gap-4 mb-8">
            <h1 className="font-playfair text-4xl font-bold">Hotel Rooms</h1>
            <p className="text-sm text-gray-500 max-w-[174ch]">
              Take advantage of our limited-time offers and special packages to enhance your stay
              and create unforgettable memories.
            </p>
          </div>

          {roomsDummyData.map((room) => (
            <div
              key={room._id}
              className="flex flex-col md:flex-row items-start py-10 gap-6 border-b border-gray-300 last:pb-30 last:border-0"
            >
              <img
                onClick={() => {
                  navigate(`/rooms/${room._id}`);
                  scrollTo(0, 0);
                }}
                src={room.images[0]}
                alt="hotel"
                title="View Room Details"
                className="max-h-65 md:w-100 rounded-xl shadow-lg object-cover cursor-pointer"
              />
              <div>
                <p className="text-gray-500">{room.hotel.city}</p>
                <p className="text-gray-800 text-3xl font-playfair cursor-pointer">
                  {room.hotel.name}
                </p>
                <div className="flex items-center">
                  <StarRating />
                  <p className="ml-2">200+ reviews</p>
                </div>
                <div className="flex items-center gap-1 text-gray-500 mt-2 text-sm">
                  <img src={assets.locationIcon} alt="location" />
                  <span>{room.hotel.address}</span>
                </div>
                <div className="flex flex-wrap items-center mt-3 mb-6 gap-4">
                  {room.amenities.map((item, index) => (
                    <div
                      key={index}
                      className="flex items-center gap-2 px-3 py-2 rounded-lg bg-[#F5F5FF]/70"
                    >
                      <img src={facilityIcons[item]} alt={item} className="w-5 h-5" />
                      <p className="text-xs">{item}</p>
                    </div>
                  ))}
                </div>
                <p className="text-xl font-medium text-gray-700">${room.pricePerNight}/night</p>
              </div>
            </div>
          ))}
        </div>

        {/* Filters Section */}
        <div className="bg-white w-full lg:w-80 border border-gray-300 text-gray-600">
          <div className="flex items-center justify-between px-5 py-2.5 border-b border-gray-300">
            <p className="text-base font-medium text-gray-800">Filters</p>
            <div className="text-xs cursor-pointer">
              <span onClick={() => setOpenFilters(!openFilters)} className="lg:hidden">
                {openFilters ? 'HIDE' : 'SHOW'}
              </span>
              <span  onClick={handleClearFilters}  className="hidden lg:block">CLEAR</span>
            </div>
          </div>

          <div
            className={`${
              openFilters ? 'h-auto' : 'h-0 lg:h-auto'
            } overflow-hidden transition-all duration-700`}
          >
            {/* Popular Filters */}
            <div className="px-5 pt-5">
              <p className="font-medium text-gray-800 pb-2">Popular Filters</p>
              {roomTypes.map((type, index) => (
                <CheckBox key={index} label={type}     selected={selectedRoomTypes.includes(type)}    onChange={handleRoomTypeChange}  />
              ))}
            </div>

            {/* Price Range */}
            <div className="px-5 pt-5">
              <p className="font-medium text-gray-800 pb-2">Price Range</p>
              {priceRanges.map((range, index) => (
                <CheckBox key={index} label={range}     selected={selectedPriceRanges.includes(range)} onChange={handlePriceRangeChange}  />
              ))}
            </div>

            {/* Sort By */}
            <div className="px-5 pt-5 pb-5">
              <p className="font-medium text-gray-800 pb-2">Sort By</p>
              <RadioButton label="Low to High"  selected={selectedSort === 'Low to High'} onChange={handleSortChange} />
              <RadioButton label="High to Low"  selected={selectedSort === 'High to Low'}  onChange={handleSortChange} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AllRooms;
