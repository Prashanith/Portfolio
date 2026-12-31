/* eslint-disable @typescript-eslint/no-non-null-assertion */
import SkillCard, { Skill } from "./skillCard";
import content from "../../../content/content.json";

const skills: Skill[] = [
  { skill: content.skills_gemini, logo: "/skills/gemini.png" },
  { skill: content.skills_open_ai, logo: "/skills/ai.svg" },
  { skill: content.skills_flutter, logo: "/skills/flutter.png" },
  { skill: content.skills_mern, logo: "/skills/mern.png" },
  { skill: content.skills_dotnet, logo: "/skills/dotnet.svg" },
  { skill: content.skills_firebase, logo: "/skills/firebase.svg" },
  { skill: content.skills_tailwind, logo: "/skills/tailwind.png" },
];

function Skills() {
  return (
    <div
      id="skills"
      className="pagePadding flex flex-col items-start justify-start py-28 md:items-center"
    >
      <p className="boldText uppercase">{content.skills_title}</p>

      <div
        id="skillsCard"
        className="carousel-horizontal carousel carousel-center
        rounded-box mt-0 sm:mt-8 w-[calc(100vw-5rem)] 
        max-w-fit space-x-4 bg-transparent p-4"
      >
        {skills.map((skill) => {
          return (
            <SkillCard
              skill={skill.skill}
              logo={skill.logo}
              key={skill.skill}
            />
          );
        })}
      </div>
    </div>
  );
}

export default Skills;
