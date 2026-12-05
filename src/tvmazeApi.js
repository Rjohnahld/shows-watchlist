import axios from 'axios';

const BASE_URL = 'https://api.tvmaze.com';

export async function getShows(page = 0) {
  const response = await axios.get(`${BASE_URL}/shows`, { params: { page } });
  return response.data;
}

export async function searchShows(query) {
  const response = await axios.get(`${BASE_URL}/search/shows`, { params: { q: query } });
  return response.data.map((result) => result.show); 
}

export async function getShowDetails(id) {
  const response = await axios.get(
    `${BASE_URL}/shows/${id}?embed[]=seasons&embed[]=episodes`
  );
  return response.data;
}

// TVmaze summaries come as HTML like "<p><b>Show</b> is...</p>", so this strips the tags
export function stripHtml(html) {
  return html ? html.replace(/<[^>]*>/g, '') : 'No summary available.';
}