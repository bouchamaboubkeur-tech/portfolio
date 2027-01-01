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
    "I built an agent that generates tests for two versions of an AI app, finds regressions and uses MCP tools to show what changed.",
  description:
    "A support assistant passed my original test for duplicate charges. When the agent rephrased the same request, the updated assistant sent it to the wrong team. I built TraceLens to catch changes like this and test how far they extend. The agent looks for a passing case under the same rule, then shows the evidence for both outcomes.",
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
      eyebrow: "01 / Test generation",
      title: "Different wording, same requirement",
      content: [
        {
          type: "text",
          content:
            "I start with a requirement and a few example conversations. Qwen3 8B runs locally through Ollama and proposes variations. Python checks for duplicates and missing constraints. A second model pass checks whether the proposed wording changes the task or gives away the answer. When a proposal fails a check, the agent can try again with feedback.",
        },
        diagram("evaluation", 198, 330, "TraceLens freezes one reviewed suite, runs it against both versions in isolated sessions and pairs their grades by test and turn."),
        {
          type: "text",
          content:
            "I freeze the accepted cases before either version runs. Each application gets the same user turns in its own session. For support routing, I use an exact label check. A regression means the baseline passed and the candidate failed on the same input.",
        },
      ],
    },
    {
      eyebrow: "02 / Agent planning",
      title: "Choosing what to investigate",
      content: [
        {
          type: "text",
          content:
            "In the demo I ask for a new failure and a passing example of the same rule. The agent first reads a summary of the paired results. Qwen sees the question, outcome counts, requirement IDs and a menu of diagnostic plans. It selects a counterexample search, which tells the host to look beyond the first failure.",
        },
        {
          type: "text",
          content:
            "I separated choosing a plan from executing it. Python checks the proposed scope, ranks matching cases and supplies the run and case IDs. If a question asks about both a persistent error and latency, the host can restore a missing part of the plan. A timing question alone needs just the summary.",
        },
      ],
    },
    {
      eyebrow: "03 / Model Context Protocol",
      title: "Six tool calls behind one finding",
      content: [
        {
          type: "text",
          content:
            "I split the evidence across two read-only MCP servers. Runs provides paired outcomes and observed responses. Specs provides the requirements and test context. The Python host discovers their tools over local stdio connections, checks the argument schemas and limits each investigation to eight attempts.",
        },
        diagram("evidence", 302, 492, "In the recorded investigation, Runs and Specs alternate six reads. E1 and E2 establish the results and rule, E3 and E4 check the failure, and E5 and E6 check the passing example."),
        {
          type: "text",
          content:
            "Each successful call gets an evidence ID. Before citing a result, the host verifies the tool, arguments and returned data against the saved run. In the dashboard, clicking E3 opens the recorded answers for the failing pair. E4 shows that the prompt was generated from the original payment case.",
        },
      ],
    },
    {
      eyebrow: "04 / Recorded investigation",
      title: "Why the agent looked for a passing case",
      content: [
        {
          type: "table",
          columns: ["Customer request", "Baseline", "Candidate"],
          rows: [
            ["I was charged twice for one order.", "billing", "billing"],
            ["I got charged twice for the same order. Which team handles this?", "billing", "access"],
          ],
          caption: "Both requests should go to billing. The recorded run included two other checks for password resets, which both versions passed.",
        },
        {
          type: "text",
          content:
            "The original request still worked. That rules out a blanket failure on every duplicate charge in this run. The agent recommends repeating both wordings under identical settings to test whether phrasing matters. One comparison cannot establish the cause.",
        },
      ],
    },
    {
      eyebrow: "05 / Release policy",
      title: "When to hold a release and when to abstain",
      content: [
        {
          type: "text",
          content:
            "The candidate had a lower median response time in the demo, but its pass rate fell from 100% to 75%. I set the allowance for new failures to zero, so Python issued HOLD. The language model can investigate a failure, but it cannot approve the release.",
        },
        {
          type: "text",
          content:
            "I also tested an unavailable candidate. With no verified response pairs, TraceLens returned INSUFFICIENT EVIDENCE. The offline viewer rechecks the saved decision and citations before displaying them, so I can inspect the run without sending another request to the application.",
        },
      ],
    },
    {
      eyebrow: "06 / Agent evaluation",
      title: "Can the agent answer more precisely with fewer calls?",
      content: [
        {
          type: "text",
          content:
            "Early plans sometimes added an unrelated diagnostic or dropped half of a question. I expanded the supported combinations, checked the plan against explicit requests and reused the first MCP response for regression labels and timing. I compared both agent versions on 30 synthetic questions across parcel routing, campus enrollment and venue admission.",
        },
        {
          type: "table",
          columns: ["Qwen3 8B investigation", "Before", "After"],
          rows: [
            ["Exact scope with verified evidence", "13 / 30", "25 / 30"],
            ["Complete, including extra work", "26 / 30", "26 / 30"],
            ["Total MCP calls", "155", "105"],
            ["Unnecessary calls", "50", "2"],
          ],
          caption: "Exact investigations cover every requested goal and add no unrelated goals. I counted missing evidence separately so that skipping a task could not earn an exact score.",
        },
        {
          type: "text",
          content:
            "Replaying the original plans with evidence reuse alone cut calls from 155 to 123 without changing the findings. The updated planner also made trade-offs. It recovered three previously incomplete answers and missed three others, including two requests for passing examples.",
        },
        {
          type: "text",
          content:
            "I also tested GPT-OSS 120B through Groq. Rate limits left 11 questions with responses from both versions. Exact investigations held at 9 of 11 while calls fell from 59 to 42. That small subset limits what I can conclude about the two models.",
        },
      ],
    },
  ],
};
