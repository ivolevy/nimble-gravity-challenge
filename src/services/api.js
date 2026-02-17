const BASE_URL = 'https://botfilter-h5ddh6dye8exb7ha.centralus-01.azurewebsites.net';

// Define the candidate email constant as per requirements to not have a login UI
export const CANDIDATE_EMAIL = 'ivo.levy03@gmail.com';

export const fetchJobs = async () => {
  const response = await fetch(`${BASE_URL}/api/jobs/get-list`);
  if (!response.ok) {
    const errorBody = await response.text();
    throw new Error(errorBody || 'Failed to fetch jobs');
  }
  return response.json();
};

export const getCandidate = async (email = CANDIDATE_EMAIL) => {
  console.log('Fetching candidate data for:', email);
  const response = await fetch(`${BASE_URL}/api/candidate/get-by-email?email=${encodeURIComponent(email)}`);
  if (!response.ok) {
    const errorBody = await response.text();
    throw new Error(errorBody || 'Failed to fetch candidate data');
  }
  return response.json();
};

export const applyToJob = async (payload) => {
  const response = await fetch(`${BASE_URL}/api/candidate/apply-to-job`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    // Requirements say: errores devueltos por la API (leer response body)
    const errorBody = await response.text();
    try {
      const errorJson = JSON.parse(errorBody);
      throw new Error(errorJson.message || errorBody || 'Failed to submit application');
    } catch (e) {
      throw new Error(errorBody || 'Failed to submit application');
    }
  }

  return response.json();
};
