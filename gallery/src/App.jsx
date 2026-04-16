import React, { useState, useEffect } from 'react'
import "./App.css"
import Card from './Card'
import axios from 'axios';
import Footer from './Footer';





const App = () => {
  const [data, setData] = useState([])
  const [page, setPage] = useState(1)
  const [limit, setLimit] = useState(20)
   useEffect(() => {
   const fetching = async () =>{
     const api = `https://picsum.photos/v2/list?page=${page}&limit=${limit}`
     const response = await axios.get(api)
  const data = response.data
  setData(data)
  console.log(data)
   }
   
   fetching()
  }, [page, limit])
   
return (
  <div className='min-h-screen flex flex-col'>
      <div className="w-full p-10 flex-grow ">
<h1 className='text-center  text-5xl'>Gallery</h1>
 <div className="container flex flex-grow  flex-wrap justify-center gap-10 mt-10">
      {data.map((item) => (
        <Card
          key={item.id}
          img={item.download_url}
          name={item.author}
        />
      ))}
    </div>
  </div>
  <Footer 
  limit={limit}
  page={page}
  setLimit={setLimit}
  setPage={setPage}
  />
  </div>


)
}



export default App



