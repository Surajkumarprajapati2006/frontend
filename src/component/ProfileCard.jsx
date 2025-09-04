import React from 'react'

function ProfileCard({memberData}) {
  return (
    <div className='conatiner m-10 '>
      <h2 className='m-10 text-green-500 font-bold text-3xl text-center underline'>CardData</h2>
      <div className='grid grid-cols-4 gap-10 '>
      {
        memberData.map((m) =>(
      <div className='h-80 w-70 border-2 rounded-lg p-5  hover:shadow-2xl' key={m.id}>
       <img src={m.url} alt={m.title} className='w-full h-57 object-cover rounded-t-lg hover:shadow-2xl'/>
       <h4 className='bg-gray-300 text-center'>{m.title}</h4>
       <p className='bg-red-300 text-center'>{m.albumId}</p>
       </div>
        ))
      }
      </div>
      </div>
  )
}

export default ProfileCard

