import { setUserProfile } from '@/redux/authSlice'
import axios from 'axios'
import { useEffect, useState } from 'react'
import { useDispatch } from 'react-redux'


// This basically setting the User Profile to redux store using setUserProfile
const useGetUserProfile = (userId) => {
    const dispatch = useDispatch()
    // const [userProfile,setUserProfile] = useState(null)
    useEffect(() => {
        const fetchUserProfile = async () => {
            try {
                const res = await axios.get(`http://localhost:8000/api/v1/user/${userId}/profile`,{
                    withCredentials: true
                })
                if(res.data.success){
                    dispatch(setUserProfile(res.data.user))
                    // console.log(res.data)
                }
            } catch (error) {
                console.log(error)
            }
        }
        fetchUserProfile()
    },[userId])
}

export default useGetUserProfile;