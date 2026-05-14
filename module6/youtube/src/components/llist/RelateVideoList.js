import RelateVideoItem from "./RelateVideo";
import { fetchRelatedVideosAsync } from "../../features/relatedVideos/relatedVideosSlice";
import { useDispatch, useSelector } from "react-redux";
import { useEffect } from "react";
import Loading from "../ui/Loading";
function RelateVideoList({ currentVideoId, tags }) {
  const dispatch = useDispatch();
  const { relatedVideos, isLoading, isError, error } = useSelector(
    (state) => state.relatedVideos
  );

  useEffect(() => {
    dispatch(fetchRelatedVideosAsync({ id: currentVideoId, tags }));
  }, [dispatch, currentVideoId, tags]);

  // decide to which conten to be shown
  let content = null;
  if (isLoading) content = <Loading />;
  if (!isLoading && isError) content = <div className="col-12">{error}</div>;
  if (!isLoading && !isError && relatedVideos.length === 0)
    content = <div className="col-12">Video Not fount </div>;

  if (!isLoading && !isError && relatedVideos.length > 0) {
    content = relatedVideos.map((relatedVideo) => (
      <RelateVideoItem key={relatedVideo.id} relatedVideo={relatedVideo} />
    ));
  }

  //max-h-[570px]
  return (
    <div className="col-span-full lg:col-auto max-h-[570px] overflow-y-auto border">
      {content}
    </div>
  );
}
export default RelateVideoList;
