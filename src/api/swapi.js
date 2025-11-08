const BASE_URL = "https://swapi.dev/api";

// Fetch all pages for a given endpoint
const fetchAllPages = async (endpoint) => {
  let results = [];
  let url = `${BASE_URL}/${endpoint}/`;
  while (url) {
    const res = await fetch(url);
    if (!res.ok) throw new Error(`Failed to fetch ${endpoint}: ${res.status}`);
    const data = await res.json();
    results = results.concat(data.results);
    url = data.next;
  }
  return results;
};

// Fetch people by page
export const fetchPeopleByPage = async (page) => {
  const res = await fetch(`${BASE_URL}/people/?page=${page}`);
  if (!res.ok) throw new Error(`Failed to fetch people: ${res.status}`);
  const data = await res.json();
  return data.results;
};

// Fetch all species
export const fetchAllSpecies = async () => {
  return fetchAllPages("species");
};
