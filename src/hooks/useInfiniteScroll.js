import { useEffect } from "react";

export default function useInfiniteScroll({
  loading,
  hasMore,
  onLoadMore,
  threshold = 100,
}) {
  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.pageYOffset;
      const windowHeight = window.innerHeight;
      const fullHeight = document.documentElement.scrollHeight;

      // check if near bottom
      if (windowHeight + scrollTop >= fullHeight - threshold) {
        if (!loading && hasMore) {
          onLoadMore();
        }
      }
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, [loading, hasMore, onLoadMore, threshold]);
}