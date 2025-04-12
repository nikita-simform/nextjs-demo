import classes from "../../styles/featured-posts.module.css"
import PostsGrid from "../posts/posts-grid"

function FeaturedPost(props) {
  return (
    <section className={classes.latest}>
      <h2>Featured Post</h2>
      <PostsGrid posts={props.posts} />
    </section>
  )
}

export default FeaturedPost