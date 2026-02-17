import { useState, useEffect, useCallback } from 'react';
import { fetchJobs, getCandidate, applyToJob } from '../services/api';

export const useJobs = () => {
    const [jobs, setJobs] = useState([]);
    const [candidateData, setCandidateData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        let mounted = true;

        const initData = async () => {
            try {
                setLoading(true);
                const [jobsData, candidateResult] = await Promise.all([
                    fetchJobs(),
                    getCandidate()
                ]);

                if (mounted) {
                    setJobs(jobsData);
                    setCandidateData(candidateResult);
                }
            } catch (err) {
                if (mounted) {
                    setError(err.message || 'Failed to load initial data');
                }
            } finally {
                if (mounted) {
                    setLoading(false);
                }
            }
        };

        initData();

        return () => {
            mounted = false;
        };
    }, []);

    const submitApplication = useCallback(async (jobId, repoUrl) => {
        if (!candidateData) {
            throw new Error('Candidate data not loaded');
        }

        return await applyToJob({
            uuid: candidateData.uuid,
            jobId,
            candidateId: candidateData.candidateId,
            applicationId: candidateData.applicationId,
            repoUrl
        });
    }, [candidateData]);

    return { jobs, candidateData, loading, error, submitApplication };
};
