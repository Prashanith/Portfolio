import NavBar from "../../components/navbar/navbar";
import SportCard from "./components/sportCard/sportCard";
import content from "../../content/content.json";

function BeyondCode() {
  return (
    <div className="bg-bgSport bg-center">
      <NavBar />
      <SportCard
        title={content.beyond_code_sport_title}
        description={content.beyond_code_sport_description}
        image={`./beyondCode/football.webp`}
        invert={true}
      />
    </div>
  );
}

export default BeyondCode;
