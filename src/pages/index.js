import LandingPage from "@/components/home/home-page";
import { getFeaturedPosts } from "../../lib/posts-util";

export default function HomePage(props) {

  return (
    <LandingPage posts={props.posts} />
  )
}

export function getStaticProps() {

  const featuredPosts = getFeaturedPosts();
  return {
    props: {
      posts: featuredPosts
    },
    // revalidate: 60
  }
}
