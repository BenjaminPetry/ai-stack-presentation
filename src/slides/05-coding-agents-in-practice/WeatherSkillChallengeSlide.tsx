import { Slide, type SlideIntent, type SlideSettings } from "@benjaminpetry/ai-slides-core";
import { ActivityLayout } from "../../layouts/ActivityLayout";
import activityBg from "../../assets/activity-bg.png";
import "./WeatherSkillChallengeSlide.scss";

export const slideIntent: SlideIntent = {
  id: "SI-weather-skill-challenge",
  purpose: "Second hands-on task — apply the Prompts-By-AI pattern and the rule/skill/command decision framework to build a weather tool.",
  background: "Task 2 applies two concepts from this section: the decision framework and the Prompts-By-AI pattern. The get-weather skill is also needed by meeting-prep — surfacing that dependency reinforces composability as a real design principle, not just a concept.",
  notes: "\"You have five minutes. Decide first — then write.\"\nThe decision (rule vs skill vs command) is the key learning moment. Let them commit before giving the answer.\nThe reference panel shows the Prompts-By-AI structure — they should use it to write the skill body.\nThe hint about an external API nudges toward a Python script, not a prompt-only approach.\nAfter 5 min: \"What did you decide? Skill. Why not a rule? Why not a command?\"",
  type: "content",
};

export const slideSettings: SlideSettings = {};


export function WeatherSkillChallengeSlide() {
  return (
    <Slide intentId={slideIntent.id} intent={slideIntent} notes={slideIntent.notes} totalSteps={9} settings={slideSettings}>
      <ActivityLayout
        heading="Task 2: Get Weather"
        duration={7}
        imageSrc={activityBg}
        reference={
          <>
            <p>
              <strong>1.</strong> Express the intent — what you would like to have
            </p>
            <p>
              <strong>2.</strong> Tell it the location (<code>.claude/skills/</code>)
            </p>
            <p>
              <strong>3.</strong> If you want, let it ask you questions.
            </p>
          </>
        }
        referenceHeading="Use the Coding Agent"
      >
        <p>
          <strong>Goal:</strong> Given a location, return a one-line weather summary.
        </p>
        <span className="demo-activity-layout__prompt">
          <strong>Hint:</strong> A script is helpful to call an external API. Find the API
          documentation in <code>weather_api.md</code> — it's part of the repository.
        </span>
        <ol>
          <li>
            Create a skill using <code>weather_api.md</code> that can provide weather information.
          </li>
          <li>Test it in a new chat.</li>
          <li>Integrate it into your meeting prep solution.</li>
        </ol>
      </ActivityLayout>
    </Slide>
  );
}
