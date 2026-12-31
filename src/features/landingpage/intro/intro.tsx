import { motion } from "framer-motion";
import Animate from "../../../components/animate/animate";
import { Animation } from "../../../config/animationConfig";
import React from "react";
import content from "../../../content/content.json";

function Intro() {
  const [isLoading, setIsLoading] = React.useState(false);

  const upiLink =
    "upi://pay?pa=9550710377@upi&pn=YourName&tn=Payment+for+Services&am=150&cu=INR";

  async function download_resume(link: string) {
    setIsLoading(true);
    window.open(link, "_blank");
    setIsLoading(false);
  }

  return (
    <div className="pagePadding flex h-[calc(100vh-70px)] flex-row items-center justify-between">
      <Animate
      >
        <p className="boldText">
          {content.intro_greeting}
          <br />
          <span className=" text-5xl font-medium text-secondary sm:text-6xl md:text-8xl">
            {content.intro_name}
          </span>
          <br />
          <span>{content.intro_role}</span>
        </p>
        {/* <p className="mt-10 text-lg font-medium">I call myself DEV007</p> */}
        <div className="mt-10 flex flex-wrap items-center justify-start gap-2">
          <button
            className="normalBtn glass-card mr-6"
            onClick={() =>
              download_resume(
                "https://drive.google.com/file/d/1ip6L6Wn8IsgqVSNGY6cUTy3Tnc5TEUbG/view?usp=drive_link"
              )
            }
          >
            {isLoading ? (
              <img
                src="/loader.svg"
                height={20}
                width={20}
                className=" object-contain"
              />
            ) : (
              <p>{content.intro_resume_button}</p>
            )}
          </button>
          <button
            className="normalBtn glass-card mr-6"
            onClick={() => download_resume(upiLink)}
          >
            {isLoading ? (
              <img
                src="/loader.svg"
                height={20}
                width={20}
                className=" object-contain"
              />
            ) : (
              <p>{content.intro_coffee_button}</p>
            )}
          </button>
        </div>
      </Animate>
      <motion.img
        initial={{ x: "100vw" }}
        animate={{ x: 0 }}
        transition={{ delay: Animation.delay }}
        src="/bg/introalt.svg"
        className="hidden w-1/2 md:block max-h-[60vh]"
      />
    </div>
  );
}

export default Intro;
