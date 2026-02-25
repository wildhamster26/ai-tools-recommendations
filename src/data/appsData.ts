export interface AppLink {
  primary?: string;
  [key: string]: string | undefined;
}

export interface AppItem {
  name: string;
  tutorialLink?: string;
  links?: AppLink;
  type: "category" | "app" | "feature";
  children?: AppItem[];
}

export const appsData: AppItem[] = [
  {
    name: "apps.chatGPT",
    tutorialLink: "https://help.openai.com/en/collections/3742473-chatgpt",
    links: { primary: "https://chatgpt.com/" },
    type: "app",
    children: [
      {
        name: "apps.chatGPT.gpts",
        links: { primary: "https://chatgpt.com/gpts" },
        type: "feature",
      },
      {
        name: "apps.imageGeneration",
        links: { primary: "https://help.openai.com/en/articles/10696627-image-generation-in-chatgpt" },
        type: "feature",
      },
      {
        name: "apps.canvas",
        links: { primary: "https://help.openai.com/en/articles/9930697-what-is-the-canvas-feature-in-chatgpt-and-how-do-i-use-it" },
        type: "feature",
      },
      {
        name: "apps.chatGPT.voiceMode",
        links: { primary: "https://help.openai.com/en/articles/8400625-voice-mode-faq" },
        type: "feature",
      },
      {
        name: "apps.deepResearch",
        links: { primary: "https://openai.com/index/introducing-deep-research/" },
        type: "feature",
      },
      {
        name: "apps.webSearch",
        links: { primary: "https://help.openai.com/en/articles/9606032-chatgpt-search-faq" },
        type: "feature",
      },
      {
        name: "apps.memory",
        links: { primary: "https://help.openai.com/en/articles/8590148-memory-in-chatgpt" },
        type: "feature",
      },
      {
        name: "apps.projects",
        links: { primary: "https://help.openai.com/en/articles/10169521-projects-in-chatgpt" },
        type: "feature",
      },
      {
        name: "apps.chatGPT.agentMode",
        links: { primary: "https://openai.com/index/introducing-chatgpt-agent/" },
        type: "feature",
      },
      {
        name: "apps.chatGPT.sora",
        links: { primary: "https://sora.com/" },
        type: "feature",
      },
    ],
  },
  {
    name: "apps.codex",
    tutorialLink: "https://developers.openai.com/codex/quickstart/",
    links: {
      primary: "https://openai.com/codex/",
      Web: "https://chatgpt.com/codex",
      Docs: "https://developers.openai.com/codex/",
    },
    type: "app",
    children: [
      {
        name: "apps.codex.desktopApp",
        links: { primary: "https://developers.openai.com/codex/app/" },
        type: "feature",
      },
      {
        name: "apps.codex.cloudAgents",
        links: { primary: "https://developers.openai.com/codex/cloud/" },
        type: "feature",
      },
      {
        name: "apps.ideExtensions",
        links: { primary: "https://developers.openai.com/codex/quickstart/" },
        type: "feature",
      },
      {
        name: "apps.codex.cli",
        links: { primary: "https://developers.openai.com/codex/quickstart/" },
        type: "feature",
      },
      {
        name: "apps.mcpIntegration",
        links: { primary: "https://developers.openai.com/codex/mcp/" },
        type: "feature",
      },
      {
        name: "apps.codex.skillsAndAutomations",
        links: { primary: "https://developers.openai.com/codex/app/features/" },
        type: "feature",
      },
    ],
  },
  {
    name: "apps.claude",
    tutorialLink: "https://docs.anthropic.com/en/docs/welcome",
    links: { primary: "https://claude.ai/" },
    type: "app",
    children: [
      {
        name: "apps.projects",
        links: { primary: "https://claude.ai/projects" },
        type: "feature",
      },
      {
        name: "apps.claude.artifacts",
        links: { primary: "https://support.anthropic.com/en/articles/9487310-what-are-artifacts-and-how-do-i-use-them" },
        type: "feature",
      },
      {
        name: "apps.memory",
        links: { primary: "https://support.anthropic.com/en/articles/10187761-claude-s-memory" },
        type: "feature",
      },
      {
        name: "apps.webSearch",
        links: { primary: "https://support.anthropic.com/en/articles/11174288-web-search-faq" },
        type: "feature",
      },
      {
        name: "apps.deepResearch",
        links: { primary: "https://support.anthropic.com/en/articles/11200782-deep-research" },
        type: "feature",
      },
      {
        name: "apps.claude.integrations",
        links: { primary: "https://claude.ai/integrations" },
        type: "feature",
      },
      {
        name: "apps.claude.visionAndFiles",
        links: { primary: "https://docs.anthropic.com/en/docs/build-with-claude/vision" },
        type: "feature",
      },
      {
        name: "apps.claude.styles",
        links: { primary: "https://support.anthropic.com/en/articles/10300751-how-do-i-use-custom-styles-in-claude" },
        type: "feature",
      },
    ],
  },
  {
    name: "apps.claudeCode",
    tutorialLink: "https://docs.anthropic.com/en/docs/claude-code/overview",
    links: { primary: "https://claude.ai/code" },
    type: "app",
    children: [
      {
        name: "apps.claudeCode.terminalCLI",
        links: { primary: "https://docs.anthropic.com/en/docs/claude-code/cli-reference" },
        type: "feature",
      },
      {
        name: "apps.claudeCode.autonomousCoding",
        links: { primary: "https://docs.anthropic.com/en/docs/claude-code/overview" },
        type: "feature",
      },
      {
        name: "apps.mcpIntegration",
        links: { primary: "https://docs.anthropic.com/en/docs/claude-code/mcp" },
        type: "feature",
      },
      {
        name: "apps.claudeCode.githubActions",
        links: { primary: "https://docs.anthropic.com/en/docs/claude-code/github-actions" },
        type: "feature",
      },
      {
        name: "apps.ideExtensions",
        links: { primary: "https://docs.anthropic.com/en/docs/claude-code/ide-integrations" },
        type: "feature",
      },
      {
        name: "apps.claudeCode.multiAgentOrchestration",
        links: { primary: "https://docs.anthropic.com/en/docs/claude-code/sub-agents" },
        type: "feature",
      },
      {
        name: "apps.memory",
        links: { primary: "https://docs.anthropic.com/en/docs/claude-code/memory" },
        type: "feature",
      },
    ],
  },
  {
    name: "apps.gemini",
    tutorialLink: "https://gemini.google.com/faq",
    links: { primary: "https://gemini.google.com/" },
    type: "app",
    children: [
      {
        name: "apps.gemini.gems",
        links: { primary: "https://gemini.google.com/gems/view" },
        type: "feature",
      },
      {
        name: "apps.deepResearch",
        links: { primary: "https://gemini.google.com/deepresearch" },
        type: "feature",
      },
      {
        name: "apps.canvas",
        links: { primary: "https://support.google.com/gemini/answer/15736006" },
        type: "feature",
      },
      {
        name: "apps.imageGeneration",
        links: { primary: "https://gemini.google.com/app/image" },
        type: "feature",
      },
      {
        name: "apps.gemini.liveVoiceVideo",
        links: { primary: "https://support.google.com/gemini/answer/14949897" },
        type: "feature",
      },
      {
        name: "apps.gemini.googleWorkspaceIntegration",
        links: { primary: "https://workspace.google.com/products/gemini/" },
        type: "feature",
      },
      {
        name: "apps.gemini.notebookLM",
        links: { primary: "https://notebooklm.google.com/" },
        type: "feature",
      },
      {
        name: "apps.gemini.codeExecution",
        links: { primary: "https://support.google.com/gemini/answer/13743482" },
        type: "feature",
      },
    ],
  },
  {
    name: "apps.gamma",
    tutorialLink: "https://help.gamma.app/",
    links: { primary: "https://gamma.app/" },
    type: "app",
    children: [
      {
        name: "apps.gamma.aiPresentations",
        links: { primary: "https://gamma.app/create/presentation" },
        type: "feature",
      },
      {
        name: "apps.gamma.aiDocuments",
        links: { primary: "https://gamma.app/create/document" },
        type: "feature",
      },
      {
        name: "apps.gamma.aiWebpages",
        links: { primary: "https://gamma.app/create/webpage" },
        type: "feature",
      },
      {
        name: "apps.templates",
        links: { primary: "https://gamma.app/templates" },
        type: "feature",
      },
      {
        name: "apps.gamma.analytics",
        links: { primary: "https://help.gamma.app/" },
        type: "feature",
      },
      {
        name: "apps.imageGeneration",
        links: { primary: "https://help.gamma.app/" },
        type: "feature",
      },
      {
        name: "apps.gamma.export",
        links: { primary: "https://help.gamma.app/en/articles/7905736-export-your-gamma-to-pdf-or-powerpoint" },
        type: "feature",
      },
      {
        name: "apps.teamCollaboration",
        links: { primary: "https://gamma.app/pricing" },
        type: "feature",
      },
    ],
  },
  {
    name: "apps.suno",
    tutorialLink: "https://suno.com/blog",
    links: { primary: "https://suno.com/" },
    type: "app",
    children: [
      {
        name: "apps.suno.aiMusicGeneration",
        links: { primary: "https://suno.com/create" },
        type: "feature",
      },
      {
        name: "apps.suno.lyricsGeneration",
        links: { primary: "https://suno.com/create" },
        type: "feature",
      },
      {
        name: "apps.suno.remix",
        links: { primary: "https://suno.com/blog/remix" },
        type: "feature",
      },
      {
        name: "apps.suno.personas",
        links: { primary: "https://suno.com/personas" },
        type: "feature",
      },
      {
        name: "apps.suno.library",
        links: { primary: "https://suno.com/library" },
        type: "feature",
      },
      {
        name: "apps.suno.explore",
        links: { primary: "https://suno.com/explore" },
        type: "feature",
      },
    ],
  },
  {
    name: "apps.kling",
    tutorialLink: "https://app.klingai.com/global/all-tools",
    links: { primary: "https://app.klingai.com/global/all-tools" },
    type: "app",
    children: [
      {
        name: "apps.textToVideo",
        links: { primary: "https://app.klingai.com/global/text-to-video/new" },
        type: "feature",
      },
      {
        name: "apps.imageToVideo",
        links: { primary: "https://app.klingai.com/global/image-to-video/new" },
        type: "feature",
      },
      {
        name: "apps.kling.aiEffects",
        links: { primary: "https://app.klingai.com/global/all-tools" },
        type: "feature",
      },
      {
        name: "apps.imageGeneration",
        links: { primary: "https://app.klingai.com/global/text-to-image/new" },
        type: "feature",
      },
      {
        name: "apps.kling.virtualTryOn",
        links: { primary: "https://app.klingai.com/global/all-tools" },
        type: "feature",
      },
      {
        name: "apps.lipSync",
        links: { primary: "https://app.klingai.com/global/ai-human/video/new" },
        type: "feature",
      },
    ],
  },
  {
    name: "apps.runway",
    tutorialLink: "https://help.runwayml.com/",
    links: { primary: "https://runwayml.com/" },
    type: "app",
    children: [
      {
        name: "apps.textToVideo",
        links: { primary: "https://app.runwayml.com/" },
        type: "feature",
      },
      {
        name: "apps.imageToVideo",
        links: { primary: "https://app.runwayml.com/" },
        type: "feature",
      },
      {
        name: "apps.runway.actOne",
        links: { primary: "https://runwayml.com/research/introducing-act-one" },
        type: "feature",
      },
      {
        name: "apps.runway.motionBrush",
        links: { primary: "https://help.runwayml.com/hc/en-us/articles/30354845641491-Creating-with-Motion-Brush" },
        type: "feature",
      },
      {
        name: "apps.lipSync",
        links: { primary: "https://help.runwayml.com/hc/en-us/articles/30345878700563-Creating-with-Lip-Sync" },
        type: "feature",
      },
      {
        name: "apps.runway.inpainting",
        links: { primary: "https://help.runwayml.com/hc/en-us/articles/30345879065491-Creating-with-Inpainting" },
        type: "feature",
      },
      {
        name: "apps.backgroundRemover",
        links: { primary: "https://help.runwayml.com/hc/en-us/articles/30345878909075-Creating-with-Remove-Background" },
        type: "feature",
      },
      {
        name: "apps.runway.workflows",
        links: { primary: "https://runwayml.com/product" },
        type: "feature",
      },
      {
        name: "apps.textToSpeech",
        links: { primary: "https://help.runwayml.com/hc/en-us/articles/30345879271443-Generate-Speech" },
        type: "feature",
      },
    ],
  },
  {
    name: "apps.elevenLabs",
    tutorialLink: "https://elevenlabs.io/docs/introduction",
    links: { primary: "https://elevenlabs.io/" },
    type: "app",
    children: [
      {
        name: "apps.textToSpeech",
        links: { primary: "https://elevenlabs.io/text-to-speech" },
        type: "feature",
      },
      {
        name: "apps.voiceCloning",
        links: { primary: "https://elevenlabs.io/voice-cloning" },
        type: "feature",
      },
      {
        name: "apps.elevenLabs.speechToSpeech",
        links: { primary: "https://elevenlabs.io/voice-changer" },
        type: "feature",
      },
      {
        name: "apps.elevenLabs.voiceDesign",
        links: { primary: "https://elevenlabs.io/voice-lab" },
        type: "feature",
      },
      {
        name: "apps.dubbing",
        links: { primary: "https://elevenlabs.io/dubbing-studio" },
        type: "feature",
      },
      {
        name: "apps.elevenLabs.soundEffects",
        links: { primary: "https://elevenlabs.io/sound-effects" },
        type: "feature",
      },
      {
        name: "apps.elevenLabs.aiMusicGeneration",
        links: { primary: "https://elevenlabs.io/music" },
        type: "feature",
      },
      {
        name: "apps.elevenLabs.conversationalAI",
        links: { primary: "https://elevenlabs.io/conversational-ai" },
        type: "feature",
      },
      {
        name: "apps.elevenLabs.studio",
        links: { primary: "https://elevenlabs.io/studio" },
        type: "feature",
      },
      {
        name: "apps.elevenLabs.voiceLibrary",
        links: { primary: "https://elevenlabs.io/voice-library" },
        type: "feature",
      },
    ],
  },
  {
    name: "apps.capcut",
    tutorialLink: "https://www.capcut.com/learn",
    links: { primary: "https://www.capcut.com/" },
    type: "app",
    children: [
      {
        name: "apps.capcut.videoEditor",
        links: {
          Web: "https://www.capcut.com/editor",
          Desktop: "https://www.capcut.com/desktop",
        },
        type: "feature",
      },
      {
        name: "apps.textToVideo",
        links: { primary: "https://www.capcut.com/ai-video-generator" },
        type: "feature",
      },
      {
        name: "apps.capcut.autoSubtitles",
        links: { primary: "https://www.capcut.com/tools/auto-subtitle-generator" },
        type: "feature",
      },
      {
        name: "apps.backgroundRemover",
        links: { primary: "https://www.capcut.com/tools/video-background-remover" },
        type: "feature",
      },
      {
        name: "apps.textToSpeech",
        links: { primary: "https://www.capcut.com/tools/text-to-speech" },
        type: "feature",
      },
      {
        name: "apps.templates",
        links: { primary: "https://www.capcut.com/templates" },
        type: "feature",
      },
      {
        name: "apps.imageGeneration",
        links: { primary: "https://www.capcut.com/ai-image-generator" },
        type: "feature",
      },
      {
        name: "apps.capcut.scriptGenerator",
        links: { primary: "https://www.capcut.com/tools/ai-script-generator" },
        type: "feature",
      },
    ],
  },
  {
    name: "apps.notebookLM",
    tutorialLink: "https://support.google.com/notebooklm",
    links: { primary: "https://notebooklm.google.com/" },
    type: "app",
    children: [
      {
        name: "apps.notebookLM.addSources",
        links: { primary: "https://notebooklm.google.com/" },
        type: "feature",
      },
      {
        name: "apps.notebookLM.aiQandA",
        links: { primary: "https://notebooklm.google.com/" },
        type: "feature",
      },
      {
        name: "apps.notebookLM.audioPodcast",
        links: { primary: "https://support.google.com/notebooklm/answer/14901726" },
        type: "feature",
      },
      {
        name: "apps.notebookLM.mindMaps",
        links: { primary: "https://support.google.com/notebooklm/answer/15880905" },
        type: "feature",
      },
      {
        name: "apps.notebookLM.studyGuide",
        links: { primary: "https://support.google.com/notebooklm/answer/14901726" },
        type: "feature",
      },
      {
        name: "apps.teamCollaboration",
        links: { primary: "https://support.google.com/notebooklm/answer/14273541" },
        type: "feature",
      },
      {
        name: "apps.notebookLM.notebookPlus",
        links: { primary: "https://notebooklm.google/plans" },
        type: "feature",
      },
    ],
  },
  {
    name: "apps.veo",
    tutorialLink: "https://deepmind.google/technologies/veo/",
    links: {
      "AI Test Kitchen": "https://labs.google/fx/tools/video-fx",
      Gemini: "https://gemini.google.com/",
      "Vertex AI": "https://cloud.google.com/vertex-ai/generative-ai/docs/video/overview",
    },
    type: "app",
    children: [
      {
        name: "apps.textToVideo",
        links: { primary: "https://labs.google/fx/tools/video-fx" },
        type: "feature",
      },
      {
        name: "apps.imageToVideo",
        links: { primary: "https://labs.google/fx/tools/video-fx" },
        type: "feature",
      },
      {
        name: "apps.veo.cinematicControls",
        links: { primary: "https://deepmind.google/technologies/veo/" },
        type: "feature",
      },
      {
        name: "apps.veo.vertexAIAPI",
        links: { primary: "https://cloud.google.com/vertex-ai/generative-ai/docs/video/overview" },
        type: "feature",
      },
    ],
  },
  {
    name: "apps.stitch",
    tutorialLink: "https://stitch.withgoogle.com/",
    links: { primary: "https://stitch.withgoogle.com/" },
    type: "app",
    children: [
      {
        name: "apps.stitch.uiFromPrompt",
        links: { primary: "https://stitch.withgoogle.com/" },
        type: "feature",
      },
      {
        name: "apps.stitch.uiFromImage",
        links: { primary: "https://stitch.withgoogle.com/" },
        type: "feature",
      },
      {
        name: "apps.codeExport",
        links: { primary: "https://stitch.withgoogle.com/" },
        type: "feature",
      },
      {
        name: "apps.stitch.figmaExport",
        links: { primary: "https://stitch.withgoogle.com/" },
        type: "feature",
      },
      {
        name: "apps.stitch.designIteration",
        links: { primary: "https://stitch.withgoogle.com/" },
        type: "feature",
      },
    ],
  },
  {
    name: "apps.perplexity",
    tutorialLink: "https://www.perplexity.ai/hub/getting-started",
    links: { primary: "https://www.perplexity.ai/" },
    type: "app",
    children: [
      {
        name: "apps.webSearch",
        links: { primary: "https://www.perplexity.ai/" },
        type: "feature",
      },
      {
        name: "apps.deepResearch",
        links: { primary: "https://www.perplexity.ai/" },
        type: "feature",
      },
      {
        name: "apps.perplexity.spaces",
        links: { primary: "https://www.perplexity.ai/spaces" },
        type: "feature",
      },
      {
        name: "apps.perplexity.pages",
        links: { primary: "https://www.perplexity.ai/hub/blog/perplexity-pages" },
        type: "feature",
      },
      {
        name: "apps.perplexity.discover",
        links: { primary: "https://www.perplexity.ai/discover" },
        type: "feature",
      },
      {
        name: "apps.perplexity.finance",
        links: { primary: "https://www.perplexity.ai/finance" },
        type: "feature",
      },
      {
        name: "apps.perplexity.labs",
        links: { primary: "https://labs.perplexity.ai/" },
        type: "feature",
      },
      {
        name: "apps.perplexity.comet",
        links: { primary: "https://www.perplexity.ai/hub/blog/perplexity-comet" },
        type: "feature",
      },
      {
        name: "apps.perplexity.api",
        links: { primary: "https://docs.perplexity.ai/" },
        type: "feature",
      },
    ],
  },
  {
    name: "apps.genspark",
    tutorialLink: "https://www.genspark.ai/blog",
    links: { primary: "https://www.genspark.ai/" },
    type: "app",
    children: [
      {
        name: "apps.webSearch",
        links: { primary: "https://www.genspark.ai/" },
        type: "feature",
      },
      {
        name: "apps.genspark.sparkpages",
        links: { primary: "https://www.genspark.ai/sparkpage" },
        type: "feature",
      },
      {
        name: "apps.genspark.superAgent",
        links: { primary: "https://www.genspark.ai/agents" },
        type: "feature",
      },
      {
        name: "apps.genspark.aiSlides",
        links: { primary: "https://www.genspark.ai/slides" },
        type: "feature",
      },
      {
        name: "apps.genspark.aiSpreadsheets",
        links: { primary: "https://www.genspark.ai/spreadsheet" },
        type: "feature",
      },
      {
        name: "apps.imageGeneration",
        links: { primary: "https://www.genspark.ai/image" },
        type: "feature",
      },
      {
        name: "apps.genspark.phoneAgent",
        links: { primary: "https://www.genspark.ai/phone" },
        type: "feature",
      },
    ],
  },
];