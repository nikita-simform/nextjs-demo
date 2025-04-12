import Image from "next/image";
import classes from "../../styles/post-header.module.css";

function PostHeader(props) {
  const { title, image } = props;
  return <header className={classes.header}>
    <h1>
      {title}
      <Image src={image} alt="user-profile" width={200} height={150} />
    </h1>
  </header>
}

export default PostHeader