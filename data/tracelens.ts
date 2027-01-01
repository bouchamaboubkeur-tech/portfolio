import type { Project, ProjectContentBlock } from "@/types/portfolio";

const images = "/images/projects/Trancelens";
const repo = "https://github.com/bouchamaboubkeur-tech/5-TraceLens-MCP";

function diagram(file: string, height: number, mobileHeight: number, alt: string): ProjectContentBlock {
  return {
    type: "image",
    src: `${images}/${file}.svg`,
    dimensions: [768, height],
    compact: true,
    mobile: { src: `${images}/${file}-mobile.svg`, height: mobileHeight },
    alt,
  };
}

export const tracelens: Project = {
  slug: "tracelens",
  title: "TraceLens — MCP Evaluation Agent",
  category: "Agentic AI / LLM Evaluation",
  shortDescription:
    "TraceLens tests two versions of an AI app with the same questions and shows where the update made mistakes.",
  description:
    "How do you know if an update made your AI assistant worse? I built TraceLens to try different ways of asking the same question, compare the answers and show you which changes need a closer look.",
  coverImage: `${images}/cover.webp`,
  wideCover: true,
  coverImageAlt: "An AI agent connects through MCP to data and tools on a textured blue background.",
  demoVideo: { src: "/videos/tracelens-demo.mp4" },
  technologies: ["Python", "MCP", "Qwen3", "Ollama", "Pydantic", "HTTPX", "GPT-OSS 120B", "Groq", "pytest"],
  featured: true,
  links: [
    { label: "View on GitHub", url: repo, type: "github" },
    { label: "Read the evaluation", url: `${repo}/blob/main/evaluation/PHASE165.md`, type: "article" },
  ],
  sections: [
    {
      eyebrow: "01 / The demo",
      title: "One customer, two ways to ask for help",
      content: [
        {
          type: "text",
          content:
            "Imagine a customer gets charged twice. Your support assistant should send them to Billing. For this demo, I changed the instructions for that assistant and kept the AI model the same. The original question still worked. Then TraceLens tried a second wording.",
        },
        {
          type: "table",
          columns: ["Customer message", "Old app", "Updated app"],
          rows: [
            ["I was charged twice for one order.", "Billing", "Billing"],
            ["I got charged twice for the same order. Which team handles this?", "Billing", "Account access (wrong)"],
          ],
          caption: "Both messages should go to Billing. The update sent the second one to the team that handles login problems.",
        },
        {
          type: "text",
          content:
            "That new mistake is called a regression. Both versions also passed two password reset tests, so the old version got 4 out of 4 right and the update got 3 out of 4.",
        },
      ],
    },
    {
      eyebrow: "02 / Architecture",
      title: "How TraceLens tests your app",
      content: [
        {
          type: "text",
          content:
            "You give TraceLens the web address of each version, a few sample questions and the rules for a good answer. A local AI model, Qwen3 8B, suggests new questions. TraceLens checks that they still mean the same thing and don’t give away the answer.",
        },
        diagram("evaluation", 312, 450, "TraceLens turns your examples into one set of tests. Both apps answer the same questions. Python checks both sets of answers against your rules."),
        {
          type: "text",
          content:
            "TraceLens saves the questions before testing starts. Each version gets its own conversation, so one assistant can’t see the other’s answers. In the demo, Python simply checks whether the team name matches the expected team.",
        },
      ],
    },
    {
      eyebrow: "03 / The agent",
      title: "Did every billing question fail?",
      content: [
        {
          type: "text",
          content:
            "To check whether the problem affects all billing requests, the agent looks for a passing example under the same rule. It uses the Model Context Protocol (MCP), a standard way for AI agents to ask tools for information. The Specs server tells it which tests share a rule. The Runs server shows what each assistant actually said. The agent can read these records but cannot change them.",
        },
        diagram("evidence", 272, 376, "The agent asks the Runs server for actual answers and the Specs server for the rule and related tests. Python verifies the evidence before the report cites it."),
        {
          type: "text",
          content:
            "The agent found a useful clue. The updated assistant still sent the first message to Billing. Only the reworded message failed in this run. I’d repeat both questions before concluding that the wording caused the mistake.",
        },
      ],
    },
    {
      eyebrow: "04 / The decision",
      title: "Should you ship the update?",
      content: [
        {
          type: "text",
          content:
            "For this demo, I set the rule to allow zero new mistakes. One was enough for TraceLens to recommend holding the update. The agent explains what happened, and Python applies the release rules you chose.",
        },
        diagram("decision", 228, 374, "With this policy, a new failure means hold. Without enough results to decide, TraceLens reports insufficient evidence. Passing all required checks means pass."),
        {
          type: "text",
          content:
            "If the updated app is offline, there’s no fair comparison. TraceLens reports that it needs more evidence. You can reopen a saved report in the dashboard without running either app again.",
        },
      ],
    },
    {
      eyebrow: "05 / Testing the agent",
      title: "Can the agent answer with fewer lookups?",
      content: [
        {
          type: "text",
          content:
            "I also tested TraceLens itself. The first version sometimes fetched information it already had or investigated things I hadn’t asked about. I changed the agent to reuse earlier results and check its plan against the question.",
        },
        {
          type: "table",
          columns: ["Qwen3 8B", "Before", "After"],
          rows: [
            ["Answered every part", "26/30", "26/30"],
            ["Answered every part and stayed on topic", "13/30", "25/30"],
            ["Total MCP calls", "155", "105"],
            ["Unnecessary calls", "50", "2"],
          ],
          caption: "Both versions of the agent got the same 30 simulated questions. The first two rows count answers backed by evidence. The last two count requests to tools.",
        },
        {
          type: "text",
          content:
            "The agent made 32% fewer calls and stayed on topic more often. It still missed parts of four questions. In a smaller test with GPT-OSS 120B on Groq, calls fell from 59 to 42. Rate limits left only 11 comparable questions, too few to rank the models.",
        },
      ],
    },
  ],
};
