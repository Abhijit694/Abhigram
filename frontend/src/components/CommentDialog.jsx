import React, { useState } from 'react'
import { Dialog, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from './ui/dialog'
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar'
import { VisuallyHidden } from '@radix-ui/react-visually-hidden'
import { Link } from 'react-router-dom'
import { MoreHorizontal } from 'lucide-react'
import { Button } from './ui/button'
import { useDispatch, useSelector } from 'react-redux'
import Comment from './Comment'
import axios from 'axios'
import { toast } from 'sonner'
import { setPosts, setSelectedPost } from '@/redux/postSlice'

const CommentDialog = ({open,setOpen}) => {
    const [text, setText] = useState("")
    const {selectedPost,posts} = useSelector(store => store.post)
    const dispatch = useDispatch()

    const initials = selectedPost?.author?.username ? (
        selectedPost.author.username.slice(0,2).toUpperCase()
    ) : "?"

    const changeEventHandler = (e) => {
        const inputText = e.target.value
        if(inputText.trim()){
            setText(inputText)
        }else{
            setText("")
        }
    }

    const sendMessageHandler = async () => {
        try {
            const res = await axios.post(`http://localhost:8000/api/v1/post/${selectedPost?._id}/comment`,
                {text},
                {
                    headers: {
                    'Content-Type': 'application/json'
                    },
                    withCredentials:true
                }
            )
            // console.log(res.data)
            if(res.data.success){
                const newComment = res.data.comment;

                // 1. Calculate the new, updated post object
                const updatedSelectedPost = {
                    ...selectedPost,
                    comments: [...selectedPost.comments, newComment] // Use selectedPost from Redux
                };
                // 2. Update the array of all posts in Redux
                const updatedPostData = posts.map(p => (
                    p._id === selectedPost._id ? updatedSelectedPost : p
                ));
                // 3. Update the post in redux
                dispatch(setPosts(updatedPostData))
                // 4. Update the currently selected post in Redux
                dispatch(setSelectedPost(updatedSelectedPost));

                toast.success(res.data.message)
                setText("")
            }
        } catch (error) {
            console.log(error)
        }
    }
  return (
    <Dialog open={open} >
        <DialogContent onInteractOutside={() => {setOpen(false)}} 
            className='p-0 h-[90vh] flex max-w-5xl border-0 rounded-l-0 rounded-r-[3px]'>
            <VisuallyHidden asChild>
                <DialogTitle>Comments Section</DialogTitle>
            </VisuallyHidden>
            <VisuallyHidden asChild>
                <DialogDescription>
                    This dialog displays the comments for a post.
                </DialogDescription>
            </VisuallyHidden>
            <div className='flex'>
                <div className='bg-black p-0 flex flex-1 h-full items-center justify-center'>
                    <img src={selectedPost?.image} alt="post_img"
                    className='max-h-full min-w-[400px] object-contain'
                    />
                </div>

                <div className='h-full min-w-[30vw] flex flex-col'>
                    <div className='flex items-center justify-between p-4'>
                        <div className='flex gap-3 items-center'>
                            <Link>
                                <Avatar>
                                    <AvatarImage src={selectedPost?.author?.profilePicture} className="w-full h-full object-cover" />
                                    <AvatarFallback>{initials}</AvatarFallback>
                                </Avatar>
                            </Link>
                            <div>
                                <Link className='font-semibold text-sm'>{selectedPost?.author?.username}</Link>
                                {/* <span className=''>bio here...</span> */}
                            </div>
                        </div>
                        <Dialog>
                            <DialogTrigger asChild>
                                <MoreHorizontal className='cursor-pointer'/>
                            </DialogTrigger>
                            <DialogContent className='w-[400px] flex flex-col items-center'>
                                <VisuallyHidden asChild>
                                    <DialogTitle>Comments Section</DialogTitle>
                                </VisuallyHidden>
                                <VisuallyHidden asChild>
                                    <DialogDescription>
                                        This dialog displays the comments for a post.
                                    </DialogDescription>
                                </VisuallyHidden>
                                <Button variant='ghost' className='border border-black cursor-pointer w-[70%] text-[#ed4956] font-bold bg-green'>Unfollow</Button>
                                <Button className='border border-black cursor-pointer w-[70%] text-[#ed4956] font-bold'>Add to favoutites</Button>
                                <Button className='border border-black cursor-pointer w-[70%] text-[#ed4956] font-bold'>Add to favoutites</Button>
                            </DialogContent>
                        </Dialog>
                    </div>
                    <hr/>
                    <div className='flex-1 overflow-y-auto max-h-96 p-4'>
                        {
                            selectedPost?.comments?.length > 0 ? (
                                selectedPost?.comments?.map((comment) => (
                                    <Comment
                                    // Check if comment is an object (comment._id) or an ID string (comment)
                                    // Use optional chaining just in case 'comment' is null/undefined
                                    key={comment?._id || comment}
                                    comment={comment} 
                                    />
                                ))
                            ) : (
                                <div
                                className='font-bold text-2xl text-center'
                                >No comments yet</div>
                            )
                            
                        }
                    </div>
                    <div className='p-4'>
                        <hr/>
                        <div className='flex items-center gap-2'>
                            <input type='text' placeholder='Add a comment...'
                            className='w-full outline-none border-none p-2 rounded'
                            onChange={changeEventHandler}
                            value={text}
                            />
                            <Button disabled={!text}  className='bg-white text-blue-400 hover:bg-white cursor-pointer' varient='outline' onClick={sendMessageHandler} >Post</Button>
                            
                        </div>
                    </div>
                </div>
            </div>
        </DialogContent>
    </Dialog>
  )
}

export default CommentDialog