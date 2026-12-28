import type { Project, ProjectContentBlock } from "@/types/portfolio";

const images = "/images/projects/synapse";

function diagram(file: string, height: number, alt: string): ProjectContentBlock {
  return { type: "image", src: `${images}/${file}.svg`, dimensions: [1120, height], alt };
}

export const synapse: Project = {
  slug: "synapse",
  title: "Synapse — Agentic Graph Memory",
  category: "Agentic AI / Knowledge Graphs",
  shortDescription:
    "An AI assistant that maps decisions as you chat. Change your mind and the graph updates, with a link back to the message behind each change.",
  description:
    "Mira was booked to play at 7 PM. Later, I moved her set to 9 PM. Both times are still in the chat. Which one belongs in the plan? I built Synapse to keep a visual record of what we’ve agreed on, even as the conversation changes direction.",
  coverImage: `${images}/cover.webp`,
  coverImageAlt: "A connected graph points to a rising chart on a textured blue background.",
  demoVideo: { src: "/videos/synapse-demo.mp4" },
  technologies: ["Qwen3", "GPT-OSS 120B", "Groq", "Ollama", "Python", "FastAPI", "React"],
  featured: true,
  links: [
    { label: "View on GitHub", url: "https://github.com/bouchamaboubkeur-tech/Synaps", type: "github" },
  ],
  sections: [
    {
      eyebrow: "01 / Agentic workflow",
      title: "One message, two different jobs",
      content: [
        {
          type: "text",
          content:
            "In the demo, I’m planning a music festival called Nova. When I move Mira’s set, I also ask who plays first. One model call writes a reply using the conversation. A second call decides what should change in the graph. The chat can continue while the graph catches up.",
        },
        diagram("01", 358, "The same request goes to two model calls. One answers the user. The other proposes replacing Mira’s time on the Solar stage."),
        {
          type: "text",
          content:
            "The agentic part is the choice of action. On each user turn, the model can add a connection, replace one, remove one or leave the graph alone. Its job ends there. The app checks the proposed action and keeps a record of what changed.",
        },
      ],
    },
    {
      eyebrow: "02 / Intent",
      title: "Is 9 PM an idea or a decision?",
      content: [
        {
          type: "text",
          content:
            "All three messages below mention the same artist and time. Saving every mention would turn a question into a booking. I ask the model to look for what the user has confirmed and return an empty update when they’re just exploring an idea.",
        },
        diagram("02", 398, "A question about 9 PM and a suggestion to try 9 PM leave the schedule alone. A direct request to move the set replaces 7 PM."),
        {
          type: "text",
          content:
            "Only user messages start a graph update. If the assistant suggests 9 PM, the suggestion stays in the chat. A later “yes, let’s do that” can use the earlier reply to explain what the user accepted.",
        },
      ],
    },
    {
      eyebrow: "03 / Model input",
      title: "What does the model need to know?",
      content: [
        {
          type: "text",
          content:
            "“Move Mira’s set to 9 PM” leaves out the stage and the old time. The graph already links Solar to “Mira 7 PM”. I send that context with the new message, up to two earlier messages and a short set of instructions. A JSON schema tells the model how to write its answer.",
        },
        diagram("03", 412, "The current message, recent conversation and graph enter the model alongside instructions and a fixed output format."),
      ],
    },
    {
      eyebrow: "04 / Context selection",
      title: "What happens when the graph grows?",
      content: [
        {
          type: "text",
          content:
            "For a small plan, I send the whole active graph. That lets the model see both stages, even if the last message mentions only one. As more artists, venues and dates come in, the graph can take up too much of the space available for the prompt.",
        },
        diagram("04", 380, "If the graph fits, Synapse keeps it whole. Otherwise it ranks the relevant parts and sends a smaller set of names, IDs and connections."),
        {
          type: "text",
          content:
            "When space runs out, Python gives priority to names in the new message, the previous user topic and nearby connections. This saves a separate model call. The trade-off is that an older detail can fall outside the selection.",
        },
      ],
    },
    {
      eyebrow: "05 / Entity matching",
      title: "Does “Soler” mean the Solar stage?",
      content: [
        {
          type: "text",
          content:
            "An early problem was duplicate nodes. If I typed a name differently, the model could start a second branch. I now give each existing name a short number for the current request. The model can use that number to point to a stage that already exists.",
        },
        diagram("05", 375, "Illustrative typo. Python brings Solar forward as a candidate for Soler. The model can choose ID 4 and attach Lights to the existing stage."),
        {
          type: "text",
          content:
            "Python uses spelling similarity to bring likely matches to the model’s attention. The model decides whether they mean the same thing. That distinction matters if the festival really does have two stages with similar names.",
        },
      ],
    },
    {
      eyebrow: "06 / Structured output",
      title: "A small edit can change the running order",
      content: [
        {
          type: "text",
          content:
            "I started with a more detailed format. The model had to name each relationship and fill in extra fields, and local runs sometimes produced answers the app couldn’t read. I simplified the output to two lists. Nodes hold standalone ideas. Edges connect pairs of ideas, with the parent first.",
        },
        diagram("06", 354, "Illustrative edit. The model refers to the first link as @e1 and replaces its target with Mira 9 PM. Solar remains the parent."),
        {
          type: "text",
          content:
            "Here e1 stands for the existing link from Solar to Mira’s set. The model only needs to identify that link and give the new label. The Lunar stage and Atlas’s 8 PM set stay in place. The earlier schedule is still available in the version history.",
        },
      ],
    },
    {
      eyebrow: "07 / Reliability",
      title: "What if the model gets it wrong?",
      content: [
        {
          type: "text",
          content:
            "An update might refer to an ID the model never received, connect a node to itself or try to overwrite a protected manual edit. Python checks the proposed changes together before saving them. If a check fails, the model gets one more attempt with feedback.",
        },
        diagram("07", 422, "A valid change is saved with its source. An invalid change gets one retry. If it still fails, the graph stays intact and the chat continues."),
        {
          type: "text",
          content:
            "A different mistake is harder to catch. Linking Mira to Lunar would be perfectly valid in the graph, even though she plays Solar. That’s why I let users open a node, jump to the message behind it and correct the graph themselves.",
        },
        {
          type: "image",
          src: `${images}/source.webp`,
          dimensions: [2135, 1124],
          alt: "The selected Mira 9 PM node points to the highlighted user message asking to move her set. Atlas remains on Lunar at 8 PM.",
          caption: "Selecting the source under Mira’s node highlights the exact request in the chat.",
        },
      ],
    },
    {
      eyebrow: "08 / Testing",
      title: "Did the new time replace the old one?",
      content: [
        {
          type: "text",
          content:
            "I tested the festival example in three turns. The first created Nova Festival and its two stages. The second added Mira and Atlas. The third moved Mira to 9 PM. I checked the connections after each turn, because a correct chat reply alone tells me very little about the graph.",
        },
        {
          type: "image",
          src: `${images}/schedule.svg`,
          dimensions: [1120, 384],
          alt: "After the first turn there are three nodes and two links. Adding the artists gives five nodes and four links. Moving Mira keeps five nodes and four links, with only her time changed.",
          caption: "One recorded run. The graph kept five active nodes and four links after the edit. The reply put Atlas first.",
        },
        {
          type: "text",
          content:
            "I used GPT-OSS 120B through Groq for both tasks in this recorded demo. In the regular app, Qwen3 8B runs locally through Ollama for chat. I can replay the same messages with either model handling graph updates.",
        },
        {
          type: "text",
          content:
            "In five separate checks, local Qwen reused the intended IDs, including examples with a typo, a plural and a synonym. Those are small tests. I still see missing details and links to the wrong parent. Next I want to measure how often each model makes those mistakes in longer conversations.",
        },
      ],
    },
  ],
};
