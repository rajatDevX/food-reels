import React, { useEffect, useState } from 'react'
import axios from 'axios';
import '../../styles/reels.css'
import ReelFeed from '../../components/ReelFeed'

const Home = () => {
    const [ videos, setVideos ] = useState([])
    const [ isLoading, setIsLoading ] = useState(true)
    const [ errorMessage, setErrorMessage ] = useState('')
    const [comments, setComments] = useState([]);
    const [selectedFood, setSelectedFood] = useState(null);
    // Autoplay behavior is handled inside ReelFeed

    useEffect(() => {
        setIsLoading(true)
        setErrorMessage('')
        axios.get("http://localhost:3000/api/food", { withCredentials: true })
            .then(response => {

                console.log(response.data);

                setVideos(response.data.foodItems || [])
            })
            .catch(() => {
                setErrorMessage('Unable to load videos. Please make sure the backend is running on port 3000.')
            })
            .finally(() => {
                setIsLoading(false)
            })
    }, [])

    // Using local refs within ReelFeed; keeping map here for dependency parity if needed

    async function likeVideo(item) {

        const response = await axios.post("http://localhost:3000/api/food/like", { foodId: item._id }, {withCredentials: true})

        if(response.data.like){
            console.log("Video liked");
            setVideos((prev) => prev.map((v) => v._id === item._id ? { ...v, likeCount: v.likeCount + 1 } : v))
        }else{
            console.log("Video unliked");
            setVideos((prev) => prev.map((v) => v._id === item._id ? { ...v, likeCount: v.likeCount - 1 } : v))
        }
        
    }

    async function saveVideo(item) {
        const response = await axios.post("http://localhost:3000/api/food/save", { foodId: item._id }, { withCredentials: true })
        
        if(response.data.save){
            setVideos((prev) => prev.map((v) => v._id === item._id ? { ...v, savesCount: v.savesCount + 1 } : v))
        }else{
            setVideos((prev) => prev.map((v) => v._id === item._id ? { ...v, savesCount: v.savesCount - 1 } : v))
        }
    }

    async function getComments(foodId) {
      try {
        const response = await axios.get(
          `http://localhost:3000/api/comment/${foodId}`,
          {
            withCredentials: true,
          },
        );

        setComments(response.data.comments);
        setSelectedFood(foodId);
      } catch (err) {
        console.log(err);
      }
    }

    async function addComment(foodId, text) {
      try {
        await axios.post(
          "http://localhost:3000/api/comment",
          {
            foodId,
            text,
          },
          {
            withCredentials: true,
          },
        );

        // Comments dobara load karo
        getComments(foodId);

        // Comment count update karo
        setVideos((prev) =>
          prev.map((v) =>
            v._id === foodId
              ? {
                  ...v,
                  commentsCount: (v.commentsCount || 0) + 1,
                }
              : v,
          ),
        );
      } catch (err) {
        console.log(err);
      }
    }

    return (
      <ReelFeed
        items={videos}
        onLike={likeVideo}
        onSave={saveVideo}
        onComment={getComments}
        addComment={addComment}
        comments={comments}
        selectedFood={selectedFood}
        isLoading={isLoading}
        errorMessage={errorMessage}
      />
    );
}

export default Home
