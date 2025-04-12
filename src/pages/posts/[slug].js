import PostContent from "@/components/post-detail/post-content";
import { getPostData, getPostsFiles } from "../../../lib/posts-util";

function PostDetailsPage(props) {
  return <PostContent post={props.post} />;
}

export function getStaticProps(context) {
  const { params } = context;
  const { slug } = params;
  const postData = getPostData(slug);
  return {
    props: {
      post: postData,
    },
    revalidate: 600,
  };
}

export function getStaticPaths() {
  //data will be prepared and fetched on demand
  //If you have a lot of posts, you can do this to generate posts on demand
  // return {
  //   paths: [],
  //   fallback: true
  // }

  // fallback:"blocking"

  const postFileNames = getPostsFiles();
  const slugs = postFileNames.map((postFileName) =>
    postFileName.replace(".md", "")
  );

  return {
    paths: slugs.map((slug) => ({ params: { slug } })),
    fallback: false
  }
}
export default PostDetailsPage;
