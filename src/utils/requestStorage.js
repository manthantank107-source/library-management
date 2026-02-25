const REQUEST_KEY = "bookRequests";

export const getRequests = () => {
  return JSON.parse(localStorage.getItem(REQUEST_KEY)) || [];
};

export const saveRequests = (requests) => {
  localStorage.setItem(REQUEST_KEY, JSON.stringify(requests));
};
