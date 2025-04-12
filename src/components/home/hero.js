import Image from "next/image";
import classes from "../../styles/hero.module.css";

function Hero() {
  const headerText = "Hi, I'm nikita";
  const introText =
    "I'm a software engineer and a passionate learner. I love to explore new technologies and learn from them. I'm always looking for new challenges to push myself and my skills.";
  return (
    <section className={classes.hero}>
      <div className={classes.image}>
        {/* use Next Image component for lazy loading and get best resolution of the image */}
        <Image
          src="/images/user-profile.jpeg"
          alt="user-profile"
          width={300}
          height={300}
        />
      </div>
      <h1>{headerText}</h1>
      <p>{introText}</p>
    </section>
  );
}

export default Hero;
