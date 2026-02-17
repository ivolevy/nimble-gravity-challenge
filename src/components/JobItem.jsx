import { useState } from 'react';

const JobItem = ({ job, onSubmit, candidateLoaded }) => {
    const [repoUrl, setRepoUrl] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [status, setStatus] = useState({ type: null, message: '' });

    const validateUrl = (url) => {
        try {
            const parsed = new URL(url);
            return parsed.hostname === 'github.com';
        } catch {
            return false;
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const trimmedUrl = repoUrl.trim();

        if (!trimmedUrl) {
            setStatus({ type: 'error', message: 'Repository URL is required' });
            return;
        }

        if (!validateUrl(trimmedUrl)) {
            setStatus({ type: 'error', message: 'Please enter a valid GitHub repository URL (https://github.com/...)' });
            return;
        }

        if (!candidateLoaded) {
            setStatus({ type: 'error', message: 'Candidate data missing. Please refresh the page.' });
            return;
        }

        setIsSubmitting(true);
        setStatus({ type: null, message: '' });

        try {
            await onSubmit(job.id, trimmedUrl);
            setStatus({ type: 'success', message: 'Application submitted successfully!' });
            setRepoUrl('');
        } catch (err) {
            setStatus({ type: 'error', message: err.message || 'Failed to submit application' });
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="job-item">
            <h3>{job.title}</h3>
            <form onSubmit={handleSubmit} className="job-application-form">
                <div className="form-group">
                    <label htmlFor={`repo-url-${job.id}`}>GitHub Repository URL</label>
                    <div className="input-wrapper">
                        <input
                            id={`repo-url-${job.id}`}
                            type="url"
                            value={repoUrl}
                            onChange={(e) => {
                                setRepoUrl(e.target.value);
                                if (status.type === 'error') setStatus({ type: null, message: '' });
                            }}
                            placeholder="https://github.com/username/repo"
                            disabled={isSubmitting}
                            autoComplete="off"
                        />
                    </div>
                </div>

                {status.message && (
                    <div className={`feedback-message ${status.type}`}>
                        {status.message}
                    </div>
                )}

                <button type="submit" className="submit-btn" disabled={isSubmitting || !repoUrl.trim()}>
                    {isSubmitting ? 'Submitting...' : 'Apply now'}
                </button>
            </form>
        </div>
    );
};

export default JobItem;
