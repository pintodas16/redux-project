import Like from "./Like";
import Saved from "./Saved";

function BlogDetails({ blog }) {
  const { id, title, description, image, tags, likes } = blog || {};

  let tagsContent = "";
  tagsContent = tags.map((tag, index) => <span key={index}>{`#${tag}`}</span>);
  return (
    <main className="post">
      <img
        src={image}
        alt={title}
        className="w-full rounded-md"
        id="lws-megaThumb"
      />
      <div>
        <h1 className="mt-6 text-2xl post-title" id="lws-singleTitle">
          {title}
        </h1>
        <div className="tags" id="lws-singleTags">
          {tagsContent}
        </div>
        <div className="btn-group">
          <Like likes={likes} blogId={id} />
          <Saved id={id} />
        </div>
        <div className="mt-6">
          <p>{description}</p>
        </div>
      </div>
    </main>
  );
}
export default BlogDetails;
