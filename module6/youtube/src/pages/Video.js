import Player from "../components/description/Player";
import VideoDescription from "../components/description/VideoDescription";
import RelateVideoList from "../components/llist/RelateVideoList";
import Loading from "../components/ui/Loading";
import { fetchVideoAsync } from "../features/video/videoSlice";
import { useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { useEffect } from "react";
function Video() {
  const { video, isLoading, isError, error } = useSelector(
    (state) => state.video
  );
  const dispatch = useDispatch();
  const { videoId } = useParams();

  useEffect(() => {
    dispatch(fetchVideoAsync(videoId));
  }, [dispatch, videoId]);

  // distracture video object
  const { id, tags, title, link } = video || {};
  // dicide what to show
  let content;
  if (isLoading) content = <Loading />;
  if (!isLoading && isError)
    content = <div className="col-span-12">{error}</div>;
  if (!isLoading && !isError && !video?.id)
    content = <div className="col-span-12">Videos not found !</div>;
  if (!isLoading && !isError && video?.id) {
    content = (
      <div class="grid grid-cols-3 gap-2 lg:gap-8">
        <div class="col-span-full w-full space-y-8 lg:col-span-2">
          <Player link={link} title={title} />
          <VideoDescription video={video} />
        </div>

        <RelateVideoList currentVideoId={id} tags={tags} />
      </div>
    );
  }

  return (
    <section class="pt-6 pb-20">
      <div class="mx-auto max-w-7xl px-2 pb-20 min-h-[400px]">{content}</div>
    </section>
  );
}
export default Video;
