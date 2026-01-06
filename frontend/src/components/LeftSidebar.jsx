import { Heart, House, LogOut, Search, Send, SquarePlus } from "lucide-react";
import React, { useState } from "react";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { toast } from "sonner";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { setAuthUser } from "@/redux/authSlice";
import { FaRegCompass } from "react-icons/fa";
import CreatePost from "./CreatePost";
import { Popover, PopoverContent, PopoverTrigger } from "./ui/popover";



const LeftSidebar = () => {
  const navigate = useNavigate()
  const { user } = useSelector(store => store.auth)
  const {likeNotification} = useSelector(store => store.realTimeNotification)
  const dispatch = useDispatch()
  const [open,setOpen] = useState(false)
  // const [isNotificaionOpen,setIsNotificationOpen] = useState(false)

  const logoutHandler = async () => {
    try {
      const res = await axios.get('http://localhost:8000/api/v1/user/logout',{withCredentials:true})
      if(res.data.success){
        dispatch(setAuthUser(null))
        navigate('/login')
        toast.success(res.data.message)
      }
    } catch (error) {
      toast.error(error.response.data.message)
    }
  }


  const sidebarHandler = (textType) => {
    if(textType === 'Home'){
      navigate('/')
    }else if(textType === 'Message'){
      navigate('/chat')
    }else if(textType === 'Create'){
      setOpen(true)
    }else if(textType === 'Profile'){
      navigate(`/profile/${user?._id}`)
    }else if(textType === 'Logout'){
      logoutHandler()
    }
  }


  const sidebarItems = [
  { icon: <House />, text: "Home" },
  { icon: <Search />, text: "Search" },
  { icon: <FaRegCompass className="text-[22px]"/>, text: "Explore" },
  { icon: <Send />, text: "Message" },
  { icon: <Heart />, text: "Notifications" },
  { icon: <SquarePlus />, text: "Create" },
  {
    icon: (
      <Avatar className="w-6 h-6">
        <AvatarImage src={user?.profilePicture || null} className="w-full h-full object-cover" />
        <AvatarFallback>
          {
            user?.username ? (
              user.username.slice(0,2).toUpperCase()
            ) : (
              '?'
            )
          }
        </AvatarFallback>
      </Avatar>
    ),
    text: "Profile",
  },
  { icon: <LogOut />, text: "Logout" },
];

  return (
    <div className="fixed top-0 z-10 left-0 px-4 border-r border-gray-300 w-[16%] h-screen">
      <div className="flex flex-col">
        <h1 className="my-8 pl-3 font-bold text-2xl">Abhigram</h1>
        <div>
          {
            sidebarItems.map((item,index) => {
            return (
              <div key={index} onClick={() => sidebarHandler(item.text)} className="flex items-center gap-3 relative hover:bg-gray-100 cursor-pointer rounded-lg p-3 my-3">
                {item.icon}
                {item.text}
                {
                  item.text === "Notifications" && likeNotification.length > 0 && (
                    <Popover>
                      <PopoverTrigger asChild>
                        <div className="rounded-full bg-red-600 text-white text-[12px] font-bold flex justify-center items-center h-5 w-5 absolute bottom-6 left-6">{likeNotification.length}</div>
                      </PopoverTrigger>
                      <PopoverContent>
                        <div>
                          {
                            likeNotification.length === 0 ? (
                              <p>No new notifications</p>
                            ) : (
                              likeNotification.map((notification) => (
                                <div
                                  key={notification.userId}
                                  className="flex items-center gap-1"
                                >
                                  <Link to={`/profile/${notification?.userDetails?._id}`}>                              
                                    <Avatar className='w-7 h-7'>
                                      <AvatarImage src={notification.userDetails?.profilePicture}/>
                                      <AvatarFallback>
                                        {
                                          notification?.userDetails?.username ? (
                                            notification?.userDetails?.username.slice(0,2).toUpperCase()
                                          ) : '?'
                                        }
                                      </AvatarFallback>
                                    </Avatar>
                                  </Link>
                                  <p className="text-sm">
                                    <span className="font-bold">{notification.userDetails?.username}</span> liked your post
                                  </p>
                                </div>
                              )
                            ))
                          }
                        </div>
                      </PopoverContent>
                    </Popover>
                  )
                }
              </div>
            )
            })
          }
        </div>
      </div>
      <CreatePost open={open} setOpen={setOpen} />
    </div>
  )
}

export default LeftSidebar