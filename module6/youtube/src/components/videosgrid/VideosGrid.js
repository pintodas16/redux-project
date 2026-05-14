import VideoGridItem from "./VideoGridItem";
import Loading from "../ui/Loading";
import { fetchVideosAsync } from "../../features/videos/videoSlice";

import { useDispatch, useSelector } from "react-redux";
import { useEffect } from "react";
import { useParams } from "react-router-dom";
function VideoGrid() {
  const dispatch = useDispatch();
  const { videos, isLoading, isError, error } = useSelector(
    (state) => state.videos
  );
  const { tags, searchTerm } = useSelector((state) => state.filters);
  // get the videos
  useEffect(() => {
    dispatch(fetchVideosAsync({ tags, searchTerm }));
  }, [dispatch, tags, searchTerm]);

  // decide what to render
  let content;
  if (isLoading) content = <Loading />;
  if (!isLoading && isError)
    content = <div className="col-span-12">{error}</div>;
  if (!isLoading && !isError && videos?.length === 0)
    content = <div className="col-span-12">Videos not found !</div>;
  if (!isLoading && !isError && videos?.length > 0)
    content = videos.map((video) => (
      <VideoGridItem key={video.id} video={video} />
    ));
  return (
    <section className="pt-12">
      <section className="pt-12">
        <div className="grid grid-cols-12 gap-4 max-w-7xl mx-auto px-5 lg:px-0 min-h-[300px]">
          {content}
        </div>
      </section>
    </section>
  );
}
export default VideoGrid;
