import {useEffect, useState} from "react";
import {useNavigate} from "react-router-dom";
import axios from "axios";
import ThemeInput from "./ThemeInput.jsx";
import LoadingStatus from "./LoadingStatus.jsx";
import {API_BASE_URL} from "../util.js";

function StoryGenerator() {
    const navigate = useNavigate();
    const [theme, setTheme] = useState("");
    const [jobId, setJobId] = useState(null);
    const [jobStatus, setJobStatus] = useState(null);
    const [error, setError] = useState(null);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        if (!jobId || (jobStatus !== "pending" && jobStatus !== "processing")) {
            return;
        }

        let cancelled = false;

        const pollJobStatus = async () => {
            try {
                const response = await axios.get(`${API_BASE_URL}/jobs/${jobId}`);
                if (cancelled) {
                    return;
                }

                const {status, story_id, error: jobError} = response.data;
                setJobStatus(status);

                if (status === "completed" && story_id) {
                    setLoading(false);
                    navigate(`/story/${story_id}`);
                } else if (status === "failed" || jobError) {
                    setError(jobError || "Failed to generate story");
                    setLoading(false);
                }
            } catch (e) {
                if (!cancelled && e.response?.status !== 404) {
                    setError(`Failed to check story status: ${e.message}`);
                    setLoading(false);
                }
            }
        };

        pollJobStatus();
        const pollInterval = setInterval(pollJobStatus, 5000);

        return () => {
            cancelled = true;
            clearInterval(pollInterval);
        };
    }, [jobId, jobStatus, navigate]);

    const generateStory = async (selectedTheme) => {
        setLoading(true);
        setError(null);
        setTheme(selectedTheme);

        try {
            const response = await axios.post(`${API_BASE_URL}/stories/create`, {theme: selectedTheme});
            const {job_id, status} = response.data;
            setJobId(job_id);
            setJobStatus(status);
        } catch (e) {
            setLoading(false);
            setError(`Failed to generate story: ${e.response?.data?.detail || e.message}`);
        }
    };

    const reset = () => {
        setJobId(null);
        setJobStatus(null);
        setError(null);
        setTheme("");
        setLoading(false);
    };

    return (
        <div className="story-generator">
            {error && (
                <div className="error-message">
                    <p>{error}</p>
                    <button onClick={reset}>Try Again</button>
                </div>
            )}

            {!jobId && !error && !loading && (
                <ThemeInput onSubmit={generateStory}/>
            )}

            {loading && <LoadingStatus theme={theme} />}
        </div>
    );
}

export default StoryGenerator;
