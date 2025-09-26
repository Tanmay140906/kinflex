import React, {useState} from 'react'
import Axios from 'axios'
import { useEffect } from 'react';
function App() {
  const [data,setData]=useState("");
  const [err,setErr]=useState(null);
  const [loading,setLoading]=useState(true);

  const getData=async()=>{
    try {
      const response= await Axios.get(`http://localhost:8100/getData`);
      setData(response.data);
    } catch (error) {
      console.error('Error fetching data:', error);
      setErr(error.message || 'Something went wrong');
    }finally{
      setLoading(false);
    }
    
  }
  useEffect(()=>{
    getData()
  },[])

  if (loading) return <p>Loading...</p>;
  if (err) return <p>Error: {err}</p>;
  return (
    <div>{data}</div>
  );
}

export default App
