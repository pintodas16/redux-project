import Sidebar from "../components/sidebar/Sidebar";
import BlogsItems from "../components/blogs/BlogsItems";
function Home() {
  return (
    <section className="wrapper">
      <Sidebar />

      <BlogsItems />
    </section>
  );
}
export default Home;
