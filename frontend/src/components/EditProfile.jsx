import React, { useRef, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar'
import axios from 'axios'
import { Loader2 } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { toast } from 'sonner'
import { setAuthUser } from '@/redux/authSlice'

const EditProfile = () => {

    const imageRef = useRef()
    const {user} = useSelector(store => store.auth)
    const [loading,setLoading] = useState(false)
    const [input,setInput] = useState({
        profilePhoto: user?.profilePicture,
        bio: user?.bio,
        gender: user?.gender || "male"
    })
    const navigate = useNavigate()
    const dispatch = useDispatch()

    const fileChangeHandler = (e) => {
        const file = e.target.files?.[0]
        if(file){
            setInput({...input,profilePhoto:file})
        }
    }

    const selectChangeHandler = (value) => {
        setInput({...input,gender:value})
    }

    const editProfileHandler = async () => {
        // console.log(input)
        const formData = new FormData()
        formData.append("bio",input.bio)
        formData.append("gender",input.gender)
        if(input.profilePhoto){
            formData.append("profilePhoto",input.profilePhoto)
        }
        try {
            setLoading(true)
            const res = await axios.post("http://localhost:8000/api/v1/user/profile/edit",formData,{
                headers:{
                    'Content-Type':'multipart/form-data'
                },
                withCredentials:true
            })
            if(res.data.success){
                const updatedUserData = {
                    ...user,
                    bio:res.data.user?.bio,
                    profilePicture:res.data.user?.profilePicture,
                    gender:res.data.user?.gender
                }
                dispatch(setAuthUser(updatedUserData))
                navigate(`/profile/${user?._id}`)
                toast.success(res.data.message)
            }
        } catch (error) {
            console.log(error)
            toast.error(error.response.data.message)
        }finally{
            setLoading(false)
        }
    }

  return (
    <div className='flex max-w-2xl ml-[16%] pl-20'>
        <section className='flex flex-col gap-6 w-full mt-8'>
            <h1 className='font-bold text-xl'>Edit Profile</h1>
            <div className='bg-gray-100 rounded-lg p-3 flex items-center justify-between'>
                <div className='flex flex-row items-center gap-2'>
                    <Avatar className='w-15 h-15'>
                        <AvatarImage
                            src={user?.profilePicture}
                            alt='post_image'
                            className='h-full w-full object-cover'
                        />
                        <AvatarFallback>
                            {
                                user?.username ? user.username.slice(0.2).toUpperCase() : '?'
                            }
                        </AvatarFallback>
                    </Avatar>
                    <span className='font-bold'>{user?.username}</span>
                </div>
                <input type='file' ref={imageRef} onChange={fileChangeHandler} className='hidden' />
                <button
                    className='bg-[#4a5df9] text-[#ffffff] h-8 w-fit hover:bg-[#4150f7] px-2 font-semibold rounded-sm cursor-pointer'
                    onClick={() => imageRef.current.click()}
                >Change photo</button>
            </div>
            <div>
                <h1 className='font-bold text-10px'>Bio</h1>
                <textarea
                    name='bio'
                    value={input.bio}
                    onChange={(e) => setInput({...input,bio:e.target.value})}
                    placeholder='Bio here...'
                    className='
                        mt-3
                        p-2
                        w-full 
                        rounded-lg
                        border-[1px] 
                        border-gray-500
                        resize-none
                        focus:outline-none
                        focus:border-[1.5px] 
                        focus:border-black'
                />
            </div>
            <div>
                <h1 className='font-bold text-10px'>Gender</h1>
                <select
                    className='p-2 mt-3 w-[150px] border border-gray-500 rounded-lg shadow-sm'
                    defaultValue={input.gender} //this react way of selecting the default option value
                    onChange={(e) => selectChangeHandler(e.target.value)}
                >
                    <option value="male" >Male</option>
                    <option value="female" >Female</option>
                </select>
            </div>
            <div className='flex justify-end'>
                {
                    loading ? (
                            <button className='w-fit py-2 px-3 rounded-md bg-[#4150f7] text-white hover:bg-[#2537f9] cursor-pointer text-[17px] flex items-center' 
                            >
                                <Loader2 className='mr-2 h-4 w-4 animate-spin' />Please wait
                            </button>
                    ) : (
                            <button className='w-fit py-2 px-3 rounded-md bg-[#4150f7] text-white hover:bg-[#2537f9] cursor-pointer text-[17px]'
                            onClick={editProfileHandler}
                            >Submit</button>
                    )
                }
                
            </div>
        </section>
    </div>
  )
}

export default EditProfile