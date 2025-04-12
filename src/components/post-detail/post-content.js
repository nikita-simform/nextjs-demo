import Image from "next/image";
import ReactMarkdown from "react-markdown";
import classes from "../../styles/post-content.module.css";
import PostHeader from "./post-header";

function PostContent(props) {
  const { post } = props;
  const imagePath = `/images/posts/${post?.slug}/${post?.image}`;



  const customRenderers = {
    img: ({ node, ...props }) => (
      <Image
        src={`/images/posts/${post.slug}/${props.src}`}
        alt={props.alt || ''}
        width={600}
        height={300}
      />
    ),
  };

  return (
    <article className={classes.content}>
      <PostHeader title={post?.title} image={imagePath} />
      <ReactMarkdown components={customRenderers}>{post?.content}</ReactMarkdown>
    </article>
  );
}

export default PostContent;
