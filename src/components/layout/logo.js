import classes from "../../styles/logo.module.css";

function Logo() {
  const text = "Nikita's Next Blog"
  return <div className={classes.Logo}>{text}</div>;
}

export default Logo;