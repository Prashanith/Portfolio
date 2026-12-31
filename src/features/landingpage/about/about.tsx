import Animate from "../../../components/animate/animate";
import content from "../../../content/content.json";

function About() {
  return (
    <Animate
      id='about'
      className='pagePadding mx-auto flex flex-col  items-start justify-center py-16 text-left sm:py-28 md:items-center md:text-center'
    >
      <p className='boldText'>{content.about_title}</p>
      <div className='mt-5 self-center text-base'>
        <p className='text-xl font-black italic'>
          {content.about_description}
          <br />
          {content.about_linux_note}
        </p>
      </div>
    </Animate>
  );
}

export default About;
