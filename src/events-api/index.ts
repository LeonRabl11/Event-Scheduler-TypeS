import { EventProps } from "../typs";

type EventsResponse = {
  results: EventProps[];
};

const getEvents = async (abortCont: AbortController): Promise<EventProps[]> => {
  const res = await fetch("http://localhost:3001/api/events?page=1&limit=10", {
    signal: abortCont.signal,
  });

  if (!res.ok) {
    throw new Error(`${res.status}. Something went wrong!`);
  }

  const data: EventsResponse = await res.json();

  return data.results;
};

export { getEvents };
