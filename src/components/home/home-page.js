import { useSession } from "next-auth/react";
import { useRouter } from "next/router";
import { Fragment, useEffect } from "react";
import FeaturedPost from "./featured-posts";
import Hero from "./hero";

const LandingPage = (props) => {
  const { data: session, status } = useSession();
  const router = useRouter();
  useEffect(() => {
    if (!session && status !== "loading") {
      // Redirect unauthenticated users to /auth
      router.push("/auth");
    }
  }, [router, session, status])

  return (
    <Fragment>
      <Hero />
      <FeaturedPost posts={props.posts} />
    </Fragment>
  )
}

export default LandingPage