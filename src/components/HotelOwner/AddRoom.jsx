import { useState } from 'react'
import Title from '../Title'
// import assets from '../path/to/assets';
import { assets } from '../../assets/assets'

const AddRoom = () => {
  const [images, setImages] = useState({
    1: null,
    2: null,
    3: null,
    4: null,


  })
  const [inputs, setInputs] = useState({
    roomType: ''
    , pricePerNight: 0,
    amenities: {
      'Free Wifi': false,
      'Free Breakfast': false,
      'Room service': false,
      'Mountain View': false,
      'Pool Access': false
    }
  })
  return (
    <div>
      <form>
        <Title align='left' font='outfit' title='Add Room' subTitle='Fill in the details carefully and accurate room details,pricing,and amenities,to enhance the user experience' />
        {/* Uplaod area for image */}
        <p className='text-gray-800 mt-10'>Images</p>
        <div className='grid grid-cols-2 sm:flex gap-4 my-2 flex-wrap' >

          {Object.keys(images).map((key) => (
            <label htmlFor={`roomImage${key}`} key={key}>
              <img className='max-13 cursor-pointer opacity-80' src={images[key] ? URL.createObjectURL(images[key]) : assets.uploadArea} alt="" />
              <input type='file' accept='image/*' id={`roomImage${key}`} hidden onChange={e => setImages({ ...images, [key]: e.target.files[0] })} />
            </label>
          ))}
        </div>
        <div className='w-full flex max-sm:flex-col sm:gap-4 mt-4 '>
          <div className='flex-1 max-w-48'>
            <p className='text-gray-800 mt-4'> select Room type</p>
            <select onChange={e => setInputs({ ...inputs, roomType: e.target.value })} name="" id="">
              <option value="single bed">single bed</option>
              <option value="Double bde">Double bed</option>
              <option value="Luxury Room">Luxury Room</option>
              <option value="Family suite">Family suite</option>

            </select>
          </div>
          <div>
            <p className='mt-4 text-gray-800'>
              price<span className='text-xs'>/night</span>

            </p>
            <input type="number" placeholder='0' className='border border-gray-300 mt-1 rounded p-2 w-24' onChange={e => setInputs({ ...inputs, pricePerNight: e.target.value })} />

          </div>
          
        </div>
             <p className='text-gray-800 mt-4'>Amenities</p>
        

<div className='flex flex-col flex-wrap mt-1 text-gray-400 max-w-sm'>
{Object.keys(inputs.amenities).map((amenity,index)=>(
  <div key={index}>
    <input type="checkbox" id={`amenities${index+1} `} checked ={inputs.amenities[amenity]} onChange={()=>setInputs({...inputs,amenities:{...inputs,amenities,[amenity]:!inputs.amenities}})}/>



 <label htmlFor={`amenities${index+1}`}>{amenity}</label>
  </div>
))}



        </div>
        <button className='bg-primary text-white px-8 rounded mt-8 cursor-pointer'>Add room</button>
      </form>

    </div>
  )
}

export default AddRoom

