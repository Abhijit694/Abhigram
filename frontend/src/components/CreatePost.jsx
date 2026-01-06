import React, { useRef, useState } from 'react'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from './ui/dialog'
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar'
import { Button } from './ui/button'
import { readFileAsDataURL } from '@/lib/utils'
import { Loader2 } from 'lucide-react'
import { VisuallyHidden } from '@radix-ui/react-visually-hidden'
import axios from 'axios'
import { toast } from 'sonner'
import { useDispatch, useSelector } from 'react-redux'
import { setPosts } from '@/redux/postSlice'

const CreatePost = ({open,setOpen}) => {
    const imageRef = useRef()
    const [file,setFile] = useState("")
    const [caption,setCaption] = useState("")
    const [imagePreview,setImagePreview] = useState("")
    const [loading,setLoading] = useState(false)
    const {user} = useSelector((store => store.auth))
    const {posts} = useSelector((store) => store.post)
    const dispatch = useDispatch()

    const fileChangeHandler = async (e) => {
        const file = e.target.files?.[0]
        if(file){
            setFile(file)
            const dataUrl = await readFileAsDataURL(file)
            setImagePreview(dataUrl)
        }
    }

    const createPostHandler = async (e) => {
        const formData = new FormData()
        formData.append("caption",caption)
        if(imagePreview){
            formData.append("image",file)
        }
        try {
            setLoading(true)
            const res = await axios.post('http://localhost:8000/api/v1/post/addpost',formData,{
                headers:{
                    'Content-Type': 'multipart/form-data'
                },
                withCredentials: true
            })
            if(res.data.success){
                dispatch(setPosts([res.data.post,...posts]))
                toast.success(res.data.message)
                setOpen(false)
            }
        } catch (error) {
            toast.error(error.response.data.message)
        }finally{
            setLoading(false)
        }
    }

  return (
    <div>
        <Dialog open={open}>
            <DialogContent onInteractOutside={() => setOpen(false)} className='w-[400px]' >
                <VisuallyHidden asChild>
                    <DialogTitle>Comments Section</DialogTitle>
                </VisuallyHidden>
                <VisuallyHidden asChild>
                    <DialogDescription>
                    This dialog displays the comments for a post.
                    </DialogDescription>
                </VisuallyHidden>
                <DialogHeader className='text-center font-bold'>Create new post</DialogHeader>
                <div className='flex gap-3 items-center'>
                    <Avatar>
                        <AvatarImage src={user?.profilePicture} className="w-full h-full object-cover" alt="img"/>
                        <AvatarFallback>CN</AvatarFallback>
                    </Avatar>
                    <div>
                        <h1 className='font-semibold text-xs'>{user?.username}</h1>
                        {/* <span className='text-gray-600 text-xs'>Bio here...</span> */}
                    </div>
                </div>
                <textarea  value={caption} onChange={(e) => setCaption(e.target.value)} className='rounded-[5px] p-2 border border-black' placeholder='Write a caption....'></textarea>
                {
                    imagePreview && (
                        <div className='w-full flex items-center justify-center'>
                            <img className='h-[200px]' src={imagePreview} alt="preview_img" />
                        </div>
                    )
                }
                <input ref={imageRef} type="file" className='hidden' onChange={fileChangeHandler} />
                <Button onClick={() => imageRef.current.click()} className='w-fit mx-auto bg-[#0095f6] hover:bg-[#258bcf] '>Select from computer</Button>
                {
                    imagePreview && (
                            loading ? (
                                <Button className='w-fit mx-auto'>
                                <Loader2 className='mr-2 h-4 w-4 animate-spin'/>
                                Please wait
                                </Button> 
                            ) : (
                                <div className='flex justify-end'>
                                    <Button onClick={createPostHandler} type="submit" className='w-fit' >Post</Button>
                                </div>
                            )
                    )
                }
            </DialogContent>
        </Dialog>
    </div>
  )
}

export default CreatePost