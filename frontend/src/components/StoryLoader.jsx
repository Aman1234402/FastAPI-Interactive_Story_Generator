
import {useEffect, useState} from 'react';
import {useNavigate, useParams} from 'react-router-dom';
import axios from 'axios';

import LoadingStatus from "./LoadingStatus.jsx";
import StoryGame from "./StoryGame.jsx";

import {API_BASE_URL} from "../util.js"

function StoryLoader() {
    const {id} = useParams();
    const navigate = useNavigate();
    const [storyState, setStoryState] = useState({
        id,
        status: "loading",
        story: null,
        error: null
    });

    useEffect(() => {
        let cancelled = false;

        axios.get(`${API_BASE_URL}/stories/${id}/complete`)
            .then((response) => {
                if (!cancelled) {
                    setStoryState({
                        id,
                        status: "success",
                        story: response.data,
                        error: null
                    });
                }
            })
            .catch((err) => {
                if (!cancelled) {
                    setStoryState({
                        id,
                        status: "error",
                        story: null,
                        error: err.response?.status === 404
                            ? "Story is not found."
                            : "Failed to load Story"
                    });
                }
            });

        return () => {
            cancelled = true;
        };
    }, [id]);

    const createNewStory = () => {
        navigate("/")
    }

    const loading = storyState.id !== id || storyState.status === "loading";
    const error = storyState.id === id ? storyState.error : null;
    const story = storyState.id === id ? storyState.story : null;

    if (loading) {
        return <LoadingStatus theme={"story"} />
    }

    if (storyState.id === id && storyState.status === "error") {
        return <div className="story-loader">
            <div className="error-message">
                <h2>Story Not Found</h2>
                <p>{error}</p>
                <button onClick={createNewStory}>Go to Story Generator</button>
            </div>
        </div>
    }

    if (story) {
        return <div className="story-loader">
            <StoryGame story={story} onNewStory={createNewStory} />
        </div>
    }

    return null;
}

export default StoryLoader;


