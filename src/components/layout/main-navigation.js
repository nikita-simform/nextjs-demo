import { signOut, useSession } from "next-auth/react";
import Link from "next/link";
import classes from "../../styles/main-navigation.module.css";
import Logo from "./logo";

function MainNavigation() {
  const { data: session, status } = useSession();

  function logoutHandler() {
    signOut();
  }

  return (
    <header className={classes.header}>
      <Link href="/">
        <Logo />
      </Link>
      <nav>
        <ul>
          {!session && status !== "loading" &&
            <li>
              <Link href="/auth">Login</Link>
            </li>
          }
          {session &&
            <>
              <li>
                {/* import link from next Link as anchor tag will be handled by browser and it will load brand new page every time is sent */}
                <Link href="/posts">Posts</Link>
              </li>
              <li>
                <Link href="/contact">Contact</Link>
              </li>
              {session && <li>
                <button onClick={logoutHandler}>Logout</button>
              </li>
              }
            </>
          }
        </ul>
      </nav>
    </header>
  );
}

export default MainNavigation;
