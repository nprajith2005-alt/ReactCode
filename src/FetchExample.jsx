import React, { useEffect, useState } from 'react'

const FetchExample = () => {
    const [photos,setPhotos]= useState([])

    useEffect(()=>{
        fetch('https://jsonplaceholder.typicode.com/users')
      .then(response => response.json())
      .then((data) => {
      setPhotos(data)
    })
})
  return (
    <div>
       <ul>
        <li>{photos.map((a)=><li>{a.username}-{a.email}-{a.title}-{a.thumbnailUrl}</li> )}</li>
       </ul>
    </div>
  )
}

export default FetchExample