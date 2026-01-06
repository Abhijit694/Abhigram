import useGetUserProfile from '@/hooks/useGetUserProfile'
import React, { useState } from 'react'
import { useSelector } from 'react-redux'
import { Link, useParams } from 'react-router-dom'
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar'
import { Button } from './ui/button'
import { Heart, MessageCircle } from 'lucide-react'

const Profile = () => {
  const params = useParams()
  const userId = params.id
  useGetUserProfile(userId)
  const [activeTab,setActiveTab] = useState('posts')

  const {userProfile,user} = useSelector(store => store.auth)
  // console.log(userProfile)

  const isLoggedInUserProfile = user?._id === userProfile?._id
  const isFollowing = false

  const handleTabChange = (tab) => {
    setActiveTab(tab)
  }

  const displayedPost = activeTab ==='posts' ? userProfile?.posts : userProfile?.bookmarks


  return (
    <div className='flex justify-center max-w-4xl ml-[16%] pl-10'>
      <div className='flex flex-col gap-20 p-8' >
        <div className='grid grid-cols-2'>
          <section className='flex items-center justify-center'>
            <Avatar className='h-32 w-32'>
              <AvatarImage src={userProfile?.profilePicture || null} alt="Profile Picture"
              className='h-full w-full object-cover'
              />
              <AvatarFallback>
                {
                  userProfile?.username ? userProfile.username.slice(0,2).toUpperCase() : '?'
                }
              </AvatarFallback>
            </Avatar>
          </section>
          <section>
            <div className='flex flex-col gap-5'>
              <div className='flex items-center gap-5'>
                <span className='font-bold text-2xl'>{userProfile?.username}</span>
                {
                  isLoggedInUserProfile ? (
                    <div className='flex items-center gap-2'>
                      <Link to='/account/edit'>
                        <Button variant='secondary' className='hover:bg-gray-200 h-8 cursor-pointer' >Edit profile</Button>
                      </Link>
                      <Button variant='secondary' className='hover:bg-gray-200 h-8 cursor-pointer' >View archive</Button>
                    </div>
                  ) : (
                    <div className='flex items-center gap-3'>
                      {
                        isFollowing ? (
                          <Button variant='secondary' className='hover:bg-gray-200 h-8' >Following</Button>
                        ) : (
                          <Button className='bg-[#4a5df9] hover:bg-[#4150f7] h-8' >Follow</Button>
                        )
                      }
                      <Button variant='secondary' className='hover:bg-gray-200 h-8' >Message</Button>
                    </div>
                  )
                }
              </div>
              <div className='flex items-center gap-8'>
                <span>
                  {userProfile?.posts.length}
                  <span className='text-gray-500'> posts</span>
                </span>
                <span className='cursor-pointer'>
                  {userProfile?.followers.length}
                  <span className='text-gray-500'> followers</span>
                </span>
                <span className='cursor-pointer'>
                  {userProfile?.following.length}
                  <span className='text-gray-500'> following</span>
                </span>
              </div>
              <div>
                {userProfile?.bio}
              </div>
            </div>
          </section>
        </div>
        <div className='border-t border-t-gray-200' >
          <div className='flex items-center justify-center gap-10 text-sm'>
            <span
              className={`py-3 cursor-pointer ${activeTab === 'posts' ? 'font-bold' : ''}`}
              onClick={() => {handleTabChange('posts')}}
            >POSTS</span>
            <span
              className={`py-3 cursor-pointer ${activeTab === 'saved' ? 'font-bold' : ''}`}
              onClick={() => {handleTabChange('saved')}}
            >SAVED</span>
            <span
              className={`py-3 cursor-pointer ${activeTab === 'reels' ? 'font-bold' : ''}`}
              onClick={() => {handleTabChange('reels')}}
            >REELS</span>
            <span
              className={`py-3 cursor-pointer ${activeTab === 'tagged' ? 'font-bold' : ''}`}
              onClick={() => {handleTabChange('tagged')}}
            >TAGGED</span>
          </div>
          <div className='grid grid-cols-3 gap-1' >
            {
              displayedPost?.map((post) => {
                return(
                  <div key={post?._id} className='relative group cursor-pointer'>
                    <img
                      src={post?.image}
                      alt='post_img'
                      className='rounded-sm h-[350px] w-full object-cover'
                    />
                    <div className='rounded-sm absolute inset-0 flex items-center bg-black justify-center opacity-0 group-hover:opacity-60 transition-opacity duration-300'>
                      <div className='flex items-center text-white space-x-4'>
                        <button className='flex items-center gap-2 hover:text-gray-300'>
                          <Heart/>
                          <span>{post?.likes.length}</span>
                        </button>
                        <button className='flex items-center gap-2 hover:text-gray-300'>
                          <MessageCircle/>
                          <span>{post?.comments.length}</span>
                        </button>
                      </div>
                    </div>
                  </div>
                )
              })
            }
          </div>
        </div>
      </div>
    </div>
  )
}

export default Profile