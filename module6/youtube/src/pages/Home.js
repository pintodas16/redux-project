import Tags from "../components/Tags/Tags";
import VideosGrid from "../components/videosgrid/VideosGrid";
import Pagination from "../components/ui/pagination";

function Home() {
  return (
    <>
      <Tags />
      <VideosGrid />
      <Pagination />
    </>
  );
}
export default Home;
