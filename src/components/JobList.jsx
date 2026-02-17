import { useJobs } from '../hooks/useJobs';
import JobItem from './JobItem';

const JobList = () => {
    const { jobs, candidateData, loading, error, submitApplication } = useJobs();

    if (loading) {
        return <div className="loading-container">Loading open positions...</div>;
    }

    if (error) {
        return <div className="error-container">Error: {error}</div>;
    }

    return (
        <div className="job-list-container">
            <h2>Open Positions</h2>
            {jobs.length === 0 ? (
                <p>No open positions found.</p>
            ) : (
                <div className="job-list">
                    {jobs.map((job) => (
                        <JobItem
                            key={job.id || Math.random()}
                            job={job}
                            onSubmit={submitApplication}
                            candidateLoaded={!!candidateData}
                        />
                    ))}
                </div>
            )}
        </div>
    );
};

export default JobList;
