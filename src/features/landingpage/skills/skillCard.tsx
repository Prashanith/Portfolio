import Animate from "../../../components/animate/animate";
import content from "../../../content/content.json";

interface Skill {
  skill: string;
  logo: string;
}

function SkillCard({ skill, logo }: Skill) {
  return (
    <Animate
      className='glass-card carousel-item relative z-10 my-10 flex aspect-square h-28 flex-col items-center justify-center rounded-2xl border-[1pt]
       bg-bgTheme p-8 shadow-sm transition-all duration-150 hover:scale-105 hover:shadow-tertiary 
       sm:h-32 md:h-36 lg:h-40 xl:h-44 2xl:h-48'
    >
      <img
        src={logo}
        alt={content.skills_image_alt}
        className='h-[90%] w-full rounded-xl object-contain p-3'
      />
      <div className='h-[10%] text-center'>
        <h2 className='text-xl font-bold uppercase text-teal-100'>{skill}</h2>
      </div>
    </Animate>
  );
}

export default SkillCard;

export type { Skill };
