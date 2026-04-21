import React, { useEffect, useState, useRef, useCallback } from "react";
import LaunchCard from "./components/LaunchCard";
// import Loading from "./components/Loadincc g";
import Spinner from "./components/Spinner/Spinner";

const LIMIT = 10;

export default function App() {
  const [launches, setLaunches] = useState([]);
  const [page, setPage] = useState(0);
  const [loading, setLoading] = useState(false);
  const [initialLoading, setInitialLoading] = useState(true);
  const [hasMore, setHasMore] = useState(true);
  const [search, setSearch] = useState("");

  const observer = useRef();

  const lastLaunchRef = useCallback((node) => {
    if (loading) return;
    if (observer.current) observer.current.disconnect();

    observer.current = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting && hasMore) {
        setPage((prev) => prev + 1);
      }
    });

    if (node) observer.current.observe(node);
  }, [loading, hasMore]);

  const fetchLaunches = async () => {
    setLoading(true);
    try {
      const res = await fetch(
        `https://api.spacexdata.com/v3/launches?limit=${LIMIT}&offset=${page * LIMIT}`
      );
      const data = await res.json();

      if (data.length === 0) setHasMore(false);
      else setLaunches((prev) => [...prev, ...data]);
    } catch (err) {
      console.error(err);
    }
    setLoading(false);
    setInitialLoading(false);
  };

  useEffect(() => {
    fetchLaunches();
  }, [page]);

  const filteredLaunches = launches.filter((l) =>
    l.mission_name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="container">
      <h1>🚀 SpaceX Launches</h1>

      <input className="search" placeholder="Search mission..."  value={search}  onChange={(e) => setSearch(e.target.value)}
      />

      {initialLoading ? (
        <Spinner />
      ) : (
        <div className="list">
          {filteredLaunches.map((launch, index) => {
            if (filteredLaunches.length === index + 1) {
              return (
                <div ref={lastLaunchRef} key={launch.flight_number}>
                  <LaunchCard launch={launch} />
                </div>
              );
            }
            return <LaunchCard key={launch.flight_number} launch={launch} />;
          })}

          {loading && <Spinner small />}
          {!hasMore && <p className="end">No more launches 🚫</p>}
        </div>
      )}
    </div>
  );
}
