import { Timeline } from "../components/Timeline";
import { education, experiences } from "../constants";

const Experiences = () => {
  return (
    <>
      <Timeline id="experience" title="Work Experience" data={experiences} />
      <Timeline id="education" title="Education" data={education} />
    </>
  );
};

export default Experiences;
