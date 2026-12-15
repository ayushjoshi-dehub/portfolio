import { Timeline } from "../components/Timeline";
import { education, experiences } from "../constants";

const Experiences = () => {
  return (
    <>
      <Timeline
        id="experience"
        index="04"
        eyebrow="Experience"
        title="Work & Leadership"
        subtitle="Hands-on frontend product work and collaborative robotics engineering."
        data={experiences}
      />
      <Timeline
        id="education"
        index="04B"
        eyebrow="Education"
        title="Education"
        subtitle="Academic foundation in computer engineering and applied sciences."
        data={education}
      />
    </>
  );
};

export default Experiences;
