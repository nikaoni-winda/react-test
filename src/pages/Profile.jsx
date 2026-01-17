import { useEffect, useState } from "react"
import axios from "axios"
import Navbar from '../components/Navbar'

const Profile = () => {
  const [user, setUser] = useState({});

  useEffect(() => {
    const token = localStorage.getItem("access_token")

    const config = {
      headers : {
        Authorization: `Bearer ${token}`
      }
    }

    const getProfile = async () => {
      try {
        const res = await axios.get(
          "https://dummyjson.com/auth/me", config);

        console.log(res)

        setUser(res.data)
      } catch (error) {
        console.error("Gagal ambil profile:", error.response)
      }
    }

    getProfile()
  }, [])


  if (!user) return <p>Profile tidak ditemukan</p>

  return (
    <div>
      <Navbar />
      <h1>Profile</h1>
      <img src={user.image} alt={user.username} />
      <p><b>Username:</b> {user.username}</p>
      <p><b>Email:</b> {user.email}</p>
      <p><b>First Name:</b> {user.firstName}</p>
      <p><b>Last Name:</b> {user.lastName}</p>
    </div>
  )
}

export default Profile
