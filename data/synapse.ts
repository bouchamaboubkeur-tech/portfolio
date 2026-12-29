import type { Project, ProjectContentBlock } from "@/types/portfolio";

const images = "/images/projects/synapse";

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

export const synapse: Project = {
  slug: "synapse",
  title: "Synapse — Agentic Graph Memory",
  category: "Applied AI / Knowledge Graphs",
  shortDescription:
    "I built a graph engine that uses language models to extract, link and revise facts across turns in a conversation.",
  description:
    "Synapse maintains a versioned knowledge graph alongside a chat transcript. The graph records what the user has confirmed. The model decides which entities to reuse and which links to add, replace or remove. Python validates the proposed changes before saving them. I designed this separation so I could evaluate graph extraction independently of the chat response.",
  coverImage: `${images}/cover.webp`,
  coverImageAlt: "A connected graph points to a rising chart on a textured blue background.",
  demoVideo: { src: "/videos/synapse-demo.mp4" },
  technologies: ["Python", "FastAPI", "Qwen3", "GPT-OSS 120B", "Ollama", "Groq", "NetworkX", "SQLite", "React", "TypeScript"],
  featured: true,
  links: [
    { label: "View on GitHub", url: "https://github.com/bouchamaboubkeur-tech/Synaps", type: "github" },
  ],
  sections: [
    {
      eyebrow: "01 / System architecture",
      title: "Separate workers for chat and graph extraction",
      content: [
        {
          type: "text",
          content:
            "A React and TypeScript client sends messages to FastAPI. SQLite stores the transcript and queues work for two Python workers. One streams the assistant’s reply. The other processes messages in order and updates the graph. Only user turns trigger extraction. Assistant replies can provide context for the next turn.",
        },
        diagram("architecture", 202, 305, "React sends messages to FastAPI. SQLite queues work for a chat worker that streams tokens and a graph worker that produces versioned edits."),
        {
          type: "text",
          content:
            "Both workers can run independently, but local inference shares one Ollama slot. The scheduler prioritizes chat. To avoid starving the graph worker, it gives the oldest waiting job the next slot after three bypasses or five seconds. WebSockets carry new text and graph changes back to the client, where React Flow renders the graph and ELK lays out new nodes.",
        },
      ],
    },
    {
      eyebrow: "02 / Model integration",
      title: "One extraction interface for local and hosted models",
      content: [
        {
          type: "text",
          content:
            "Qwen3 8B runs locally through Ollama for chat and graph extraction. I added GPT-OSS 120B through Groq as an alternative for extraction. Both adapters receive the same instructions and JSON schema, so I can replay a conversation and compare the resulting graphs.",
        },
        {
          type: "text",
          content:
            "Each job keeps its original model choice across retries. With hosted extraction, Groq receives the selected context and runs independently of the local chat model. For the recorded demo, I used a separate configuration with GPT-OSS 120B for both tasks.",
        },
      ],
    },
    {
      eyebrow: "03 / Context selection",
      title: "Fitting an evolving graph into the prompt",
      content: [
        {
          type: "text",
          content:
            "Each extraction request includes the current user message, up to two earlier messages and a compact view of the active graph. I set a target of 400 estimated tokens for the graph portion. The estimate uses the serialized data and can differ from the provider’s token count.",
        },
        diagram("context", 202, 313, "The context builder keeps the full active graph when it fits. Otherwise it ranks the relevant parts before assigning short IDs for this request."),
        {
          type: "text",
          content:
            "When the graph exceeds that budget, Python ranks links using name matches, the previous user topic and neighboring nodes. It also checks spelling similarity. This narrows the search without another model call, but a missed reference can leave the model without the context it needs.",
        },
      ],
    },
    {
      eyebrow: "04 / Graph reasoning",
      title: "Reusing entities and predicting only the changes",
      content: [
        {
          type: "text",
          content:
            "I give each selected entity a short ID that lasts for one request. The model decides whether a phrase refers to an existing entity or introduces a new one. It can reuse an ID at either end of a link, even when the wording changes. Similar spelling alone never merges two nodes.",
        },
        {
          type: "text",
          content:
            "I simplified the output to two arrays. The nodes array holds standalone concepts. The edges array holds directed pairs and edits to existing links. Two empty arrays mean no change. Dropping relationship labels reduced the number of fields the model had to predict, at the cost of losing explicit relationship types.",
        },
        {
          type: "table",
          columns: ["Entry in edges", "Graph operation"],
          rows: [
            ['[2, 5]', "Connect two existing entities using their IDs."],
            ['[2, "New concept"]', "Attach a new concept to entity 2."],
            ['["@e1", 5]', "Keep the source of link 1 and change its target to entity 5."],
            ['["@e1", ""]', "Withdraw link 1 from the active graph."],
          ],
          caption: "IDs and link numbers are local to the current prompt. The database keeps permanent identifiers.",
        },
      ],
    },
    {
      eyebrow: "05 / Validation and storage",
      title: "Checking an update before it reaches the graph",
      content: [
        {
          type: "text",
          content:
            "Pydantic checks the response format. The graph engine then rejects unknown IDs, self-links and attempts to overwrite protected manual edits. On a failed check, the model gets one retry with feedback. A second failure leaves the active graph unchanged and records a diagnostic. Each accepted change links back to the message that triggered it.",
        },
        diagram("validation", 192, 326, "A proposed change passes schema and graph checks before a database commit. Invalid changes receive one retry before the engine skips the update."),
        {
          type: "text",
          content:
            "NetworkX holds the directed graph in memory. Before committing a change to SQLite, the worker checks that the graph version it read is still current. If a manual edit changed that version, the job goes back into the queue. Periodic snapshots and a log of edits allow reconstruction of earlier versions without another model call.",
        },
      ],
    },
    {
      eyebrow: "06 / Evaluation",
      title: "Measuring graph quality separately from JSON validity",
      content: [
        {
          type: "text",
          content:
            "I compared both extraction models on 12 synthetic cases in a single domain. They cover creation, correction, deletion, typos, ambiguous requests and turns that should leave the graph unchanged. Each case starts from a known state. The test compares the final entities and directed links with a reference graph.",
        },
        {
          type: "table",
          columns: ["Outcome", "Qwen3 8B", "GPT-OSS 120B"],
          rows: [
            ["Exact graph match", "4 / 12", "10 / 12"],
            ["Accepted but incorrect", "8", "0"],
            ["Skipped after retry", "0", "1"],
            ["Provider rejected JSON", "0", "1"],
          ],
          caption: "One scored run per case with the same prompt and schema. An exact match requires the expected nodes and links, with no extra nodes or unresolved edits. Skips and provider rejections count as failures.",
        },
        {
          type: "text",
          content:
            "Qwen returned valid JSON in all 12 cases but produced nine extra links across the suite. This exposed the limit of schema validation. A model can follow the format and still misunderstand which relationships should change. GPT-OSS matched more graphs on this small test. Longer conversations with overlapping topics remain untested by this benchmark.",
        },
      ],
    },
  ],
};
