import { useEffect, useState } from 'react';
import './App.css'

// interface: define the shape of the data

interface Device {
  id: number;
  model_name: string;
  price: string;
}

function App() {
  const [devices, setDevices]=useState<Device[]>([])
  const [email, setEmail]=useState('')
  const [selectedDevice, setSelectedDevice]=useState('')
  const [message, setMessage]=useState('')

  // use effect, fetch from backend on load
  useEffect(() => {
    fetch('http://localhost:5000/api/devices').then((res)=>res.json()).then((data)=>setDevices(data)).catch((err)=>console.error('Failed to fetch devices:',err))
  },[])

  const handleSubmit = async (e:React.SubmitEvent) => {
    e.preventDefault()
    setMessage('')

    try {
      const response = await fetch('http://localhost:5000/api/waitlist', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          email:email,
          device_id:Number(selectedDevice)
        })
      })

      const data=response.json()

      if (response.ok) {
        setMessage('Successfully joined the waitlist!')
        setEmail('')
      } 
      else {
        setMessage(data.error || 'Something went wrong')
      }
    } catch (error) {
      setMessage('Failed to connect to the server.')
    }
  }

  return (
    <div className="container">
      <h2>Samsung Pre-Order</h2>
      <form onSubmit={handleSubmit}>
        <select value={selectedDevice} name="" id="" onChange={(e) => setSelectedDevice(e.target.value)} required>
          <option value="" disabled>Select your Device</option>
          { devices.map((device) => (
            <option value={device.id} key={device.id}>{device.model_name} - {device.price}</option>
          ))}
        </select>
        <input type="email" name="" id="" placeholder='Enter your email' value={email} onChange={(e) => setEmail(e.target.value)} required/>

        <button type="submit">Join Waitlist</button>
      </form>

      {message && <p className='message'>{message}</p>}
    </div>
  )
}

export default App
