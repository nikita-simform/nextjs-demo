import FeaturedPost from "@/components/home/featured-posts";
import { Fragment } from "react";
import { getFeaturedPosts } from "../../lib/posts-util";
import Hero from "../components/home/hero";

export default function HomePage(props) {

  return (
    <Fragment>
      <Hero />
      <FeaturedPost posts={props.posts} />
    </Fragment>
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