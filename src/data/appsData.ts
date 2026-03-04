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

  // ─── CHAT & GENERAL AI ───────────────────────────────────────────────────
  {
    name: "apps.chatGPT",
    tutorialLink: "https://help.openai.com/en/collections/3742473-chatgpt",
    links: { primary: "https://chatgpt.com/" },
    type: "app",
    children: [
      {
        name: "apps.askAnyQuestion",
        links: { primary: "https://chatgpt.com/" },
        type: "feature",
      },
      {
        name: "apps.createImages",
        links: {
          primary: "https://chatgpt.com/",
          Learn: "https://help.openai.com/en/articles/10696627-image-generation-in-chatgpt",
        },
        type: "feature",
      },
      {
        name: "apps.searchTheWeb",
        links: {
          primary: "https://chatgpt.com/",
          Learn: "https://help.openai.com/en/articles/9606032-chatgpt-search-faq",
        },
        type: "feature",
      },
      {
        name: "apps.doDeepResearch",
        links: {
          primary: "https://chatgpt.com/",
          Learn: "https://openai.com/index/introducing-deep-research/",
        },
        type: "feature",
      },
      {
        name: "apps.talkToItByVoice",
        links: {
          primary: "https://chatgpt.com/",
          Learn: "https://help.openai.com/en/articles/8400625-voice-mode-faq",
        },
        type: "feature",
      },
      {
        name: "apps.letItDoTasksForYou",
        links: {
          primary: "https://chatgpt.com/",
          Learn: "https://openai.com/index/introducing-chatgpt-agent/",
        },
        type: "feature",
      },
      {
        name: "apps.writeAndEditTogether",
        links: {
          primary: "https://chatgpt.com/",
          Learn: "https://help.openai.com/en/articles/9930697-what-is-the-canvas-feature-in-chatgpt-and-how-do-i-use-it",
        },
        type: "feature",
      },
      {
        name: "apps.analyzeFilesAndImages",
        links: {
          primary: "https://chatgpt.com/",
          Learn: "https://help.openai.com/en/articles/8555545-file-uploads-faq",
        },
        type: "feature",
      },
      {
        name: "apps.connectsToYourApps",
        links: {
          primary: "https://chatgpt.com/",
          Learn: "https://help.openai.com/en/articles/8554359-custom-actions-in-gpts",
        },
        type: "feature",
      },
      {
        name: "apps.chatGPT.useCustomGPTs",
        links: {
          primary: "https://chatgpt.com/gpts",
          Learn: "https://help.openai.com/en/articles/8554407-gpts-faq",
        },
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
        name: "apps.askAnyQuestion",
        links: { primary: "https://claude.ai/" },
        type: "feature",
      },
      {
        name: "apps.searchTheWeb",
        links: {
          primary: "https://claude.ai/",
          Learn: "https://support.anthropic.com/en/articles/11174288-web-search-faq",
        },
        type: "feature",
      },
      {
        name: "apps.doDeepResearch",
        links: {
          primary: "https://claude.ai/",
          Learn: "https://support.anthropic.com/en/articles/11200782-deep-research",
        },
        type: "feature",
      },
      {
        name: "apps.analyzeFilesAndImages",
        links: {
          primary: "https://claude.ai/",
          Learn: "https://docs.anthropic.com/en/docs/build-with-claude/vision",
        },
        type: "feature",
      },
      {
        name: "apps.connectsToYourApps",
        links: {
          primary: "https://claude.ai/",
          Learn: "https://support.anthropic.com/en/articles/11175166-integrations-on-claude-ai",
        },
        type: "feature",
      },
      {
        name: "apps.claude.buildMiniApps",
        links: {
          primary: "https://claude.ai/",
          Learn: "https://support.anthropic.com/en/articles/9487310-what-are-artifacts-and-how-do-i-use-them",
        },
        type: "feature",
      },
      {
        name: "apps.claude.organizeWorkInProjects",
        links: { primary: "https://claude.ai/projects" },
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
        name: "apps.askAnyQuestion",
        links: { primary: "https://gemini.google.com/" },
        type: "feature",
      },
      {
        name: "apps.doDeepResearch",
        links: { primary: "https://gemini.google.com/deepresearch" },
        type: "feature",
      },
      {
        name: "apps.createImages",
        links: { primary: "https://gemini.google.com/app/image" },
        type: "feature",
      },
      {
        name: "apps.talkToItByVoice",
        links: {
          primary: "https://gemini.google.com/",
          Learn: "https://support.google.com/gemini/answer/14949897",
        },
        type: "feature",
      },
      {
        name: "apps.analyzeFilesAndImages",
        links: { primary: "https://gemini.google.com/" },
        type: "feature",
      },
      {
        name: "apps.connectsToYourApps",
        links: { primary: "https://workspace.google.com/products/gemini/" },
        type: "feature",
      },
      {
        name: "apps.writeAndEditTogether",
        links: {
          primary: "https://gemini.google.com/",
          Learn: "https://support.google.com/gemini/answer/15736006",
        },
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
        name: "apps.askAnyQuestion",
        links: { primary: "https://www.perplexity.ai/" },
        type: "feature",
      },
      {
        name: "apps.searchTheWeb",
        links: { primary: "https://www.perplexity.ai/" },
        type: "feature",
      },
      {
        name: "apps.doDeepResearch",
        links: { primary: "https://www.perplexity.ai/" },
        type: "feature",
      },
      {
        name: "apps.perplexity.browseLatestNews",
        links: { primary: "https://www.perplexity.ai/discover" },
        type: "feature",
      },
      {
        name: "apps.perplexity.trackStocksAndFinance",
        links: { primary: "https://www.perplexity.ai/finance" },
        type: "feature",
      },
      {
        name: "apps.perplexity.publishAResearchPage",
        links: {
          primary: "https://www.perplexity.ai/",
          Learn: "https://www.perplexity.ai/hub/blog/perplexity-pages",
        },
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
        name: "apps.searchTheWeb",
        links: { primary: "https://www.genspark.ai/" },
        type: "feature",
      },
      {
        name: "apps.letItDoTasksForYou",
        links: { primary: "https://www.genspark.ai/agents" },
        type: "feature",
      },
      {
        name: "apps.createAPresentation",
        links: { primary: "https://www.genspark.ai/slides" },
        type: "feature",
      },
      {
        name: "apps.genspark.createASpreadsheet",
        links: { primary: "https://www.genspark.ai/spreadsheet" },
        type: "feature",
      },
      {
        name: "apps.createImages",
        links: { primary: "https://www.genspark.ai/image" },
        type: "feature",
      },
    ],
  },

  // ─── PRESENTATIONS ────────────────────────────────────────────────────────
  {
    name: "apps.gamma",
    tutorialLink: "https://help.gamma.app/",
    links: { primary: "https://gamma.app/" },
    type: "app",
    children: [
      {
        name: "apps.createAPresentation",
        links: { primary: "https://gamma.app/create/presentation" },
        type: "feature",
      },
      {
        name: "apps.gamma.createADocument",
        links: { primary: "https://gamma.app/create/document" },
        type: "feature",
      },
      {
        name: "apps.gamma.createAWebpage",
        links: { primary: "https://gamma.app/create/webpage" },
        type: "feature",
      },
      {
        name: "apps.gamma.exportToPowerPoint",
        links: {
          primary: "https://gamma.app/",
          Learn: "https://help.gamma.app/en/articles/7905736-export-your-gamma-to-pdf-or-powerpoint",
        },
        type: "feature",
      },
    ],
  },

  // ─── CODING ──────────────────────────────────────────────────────────────
  {
    name: "apps.codex",
    tutorialLink: "https://developers.openai.com/codex/quickstart/",
    links: {
      primary: "https://chatgpt.com/codex",
      Docs: "https://developers.openai.com/codex/",
    },
    type: "app",
    children: [
      {
        name: "apps.writeCodeFromADescription",
        links: {
          primary: "https://chatgpt.com/codex",
          Learn: "https://developers.openai.com/codex/",
        },
        type: "feature",
      },
      {
        name: "apps.findAndFixBugs",
        links: {
          primary: "https://chatgpt.com/codex",
          Learn: "https://developers.openai.com/codex/",
        },
        type: "feature",
      },
      {
        name: "apps.codex.runInTheCloud",
        links: {
          primary: "https://chatgpt.com/codex",
          Learn: "https://developers.openai.com/codex/cloud/",
        },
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
        name: "apps.writeCodeFromADescription",
        links: {
          primary: "https://claude.ai/code",
          Learn: "https://docs.anthropic.com/en/docs/claude-code/overview",
        },
        type: "feature",
      },
      {
        name: "apps.findAndFixBugs",
        links: {
          primary: "https://claude.ai/code",
          Learn: "https://docs.anthropic.com/en/docs/claude-code/overview",
        },
        type: "feature",
      },
      {
        name: "apps.claudeCode.reviewPullRequests",
        links: {
          primary: "https://claude.ai/code",
          Learn: "https://docs.anthropic.com/en/docs/claude-code/github-actions",
        },
        type: "feature",
      },
    ],
  },

  // ─── MUSIC GENERATION ────────────────────────────────────────────────────
  {
    name: "apps.suno",
    tutorialLink: "https://suno.com/blog",
    links: { primary: "https://suno.com/" },
    type: "app",
    children: [
      {
        name: "apps.suno.generateASongFromText",
        links: { primary: "https://suno.com/create" },
        type: "feature",
      },
      {
        name: "apps.suno.remixAnExistingSong",
        links: {
          primary: "https://suno.com/create",
          Learn: "https://suno.com/blog/remix",
        },
        type: "feature",
      },
      {
        name: "apps.suno.browseOtherPeoplesSongs",
        links: { primary: "https://suno.com/explore" },
        type: "feature",
      },
    ],
  },

  // ─── VIDEO GENERATION ────────────────────────────────────────────────────
  {
    name: "apps.sora",
    tutorialLink: "https://sora.com/",
    links: { primary: "https://sora.com/" },
    type: "app",
    children: [
      {
        name: "apps.createVideoFromText",
        links: { primary: "https://sora.com/" },
        type: "feature",
      },
      {
        name: "apps.createVideoFromImage",
        links: { primary: "https://sora.com/" },
        type: "feature",
      },
      {
        name: "apps.sora.remixAVideo",
        links: { primary: "https://sora.com/" },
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
        name: "apps.createVideoFromText",
        links: { primary: "https://app.klingai.com/global/text-to-video/new" },
        type: "feature",
      },
      {
        name: "apps.createVideoFromImage",
        links: { primary: "https://app.klingai.com/global/image-to-video/new" },
        type: "feature",
      },
      {
        name: "apps.createImages",
        links: { primary: "https://app.klingai.com/global/text-to-image/new" },
        type: "feature",
      },
      {
        name: "apps.syncLipsToAudio",
        links: { primary: "https://app.klingai.com/global/ai-human/video/new" },
        type: "feature",
      },
      {
        name: "apps.kling.tryOnClothesVirtually",
        links: { primary: "https://app.klingai.com/global/all-tools" },
        type: "feature",
      },
    ],
  },
  {
    name: "apps.runway",
    tutorialLink: "https://help.runwayml.com/",
    links: { primary: "https://app.runwayml.com/" },
    type: "app",
    children: [
      {
        name: "apps.createVideoFromText",
        links: { primary: "https://app.runwayml.com/" },
        type: "feature",
      },
      {
        name: "apps.createVideoFromImage",
        links: { primary: "https://app.runwayml.com/" },
        type: "feature",
      },
      {
        name: "apps.runway.animateACharacterWithYourFace",
        links: {
          primary: "https://app.runwayml.com/",
          Learn: "https://runwayml.com/research/introducing-act-one",
        },
        type: "feature",
      },
      {
        name: "apps.syncLipsToAudio",
        links: {
          primary: "https://app.runwayml.com/",
          Learn: "https://help.runwayml.com/hc/en-us/articles/30345878700563-Creating-with-Lip-Sync",
        },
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
        name: "apps.createVideoFromText",
        links: { primary: "https://labs.google/fx/tools/video-fx" },
        type: "feature",
      },
      {
        name: "apps.createVideoFromImage",
        links: { primary: "https://labs.google/fx/tools/video-fx" },
        type: "feature",
      },
    ],
  },

  // ─── VOICE & AUDIO ───────────────────────────────────────────────────────
  {
    name: "apps.elevenLabs",
    tutorialLink: "https://elevenlabs.io/docs/introduction",
    links: { primary: "https://elevenlabs.io/" },
    type: "app",
    children: [
      {
        name: "apps.turnTextIntoSpeech",
        links: { primary: "https://elevenlabs.io/text-to-speech" },
        type: "feature",
      },
      {
        name: "apps.elevenLabs.cloneAVoice",
        links: { primary: "https://elevenlabs.io/voice-cloning" },
        type: "feature",
      },
      {
        name: "apps.elevenLabs.changeYourVoice",
        links: { primary: "https://elevenlabs.io/voice-changer" },
        type: "feature",
      },
      {
        name: "apps.elevenLabs.translateAndDubAVideo",
        links: { primary: "https://elevenlabs.io/dubbing-studio" },
        type: "feature",
      },
      {
        name: "apps.elevenLabs.generateSoundEffects",
        links: { primary: "https://elevenlabs.io/sound-effects" },
        type: "feature",
      },
      {
        name: "apps.elevenLabs.generateMusic",
        links: { primary: "https://elevenlabs.io/music" },
        type: "feature",
      },
    ],
  },

  // ─── VIDEO EDITING ───────────────────────────────────────────────────────
  {
    name: "apps.capcut",
    tutorialLink: "https://www.capcut.com/learn",
    links: { primary: "https://www.capcut.com/" },
    type: "app",
    children: [
      {
        name: "apps.capcut.editAVideo",
        links: {
          Web: "https://www.capcut.com/editor",
          Desktop: "https://www.capcut.com/desktop",
        },
        type: "feature",
      },
      {
        name: "apps.createVideoFromText",
        links: { primary: "https://www.capcut.com/ai-video-generator" },
        type: "feature",
      },
      {
        name: "apps.capcut.addSubtitlesAutomatically",
        links: { primary: "https://www.capcut.com/tools/auto-subtitle-generator" },
        type: "feature",
      },
      {
        name: "apps.removeTheBackground",
        links: { primary: "https://www.capcut.com/tools/video-background-remover" },
        type: "feature",
      },
      {
        name: "apps.turnTextIntoSpeech",
        links: { primary: "https://www.capcut.com/tools/text-to-speech" },
        type: "feature",
      },
    ],
  },

  // ─── RESEARCH & DOCUMENTS ────────────────────────────────────────────────
  {
    name: "apps.notebookLM",
    tutorialLink: "https://support.google.com/notebooklm",
    links: { primary: "https://notebooklm.google.com/" },
    type: "app",
    children: [
      {
        name: "apps.notebookLM.summarizeYourDocuments",
        links: { primary: "https://notebooklm.google.com/" },
        type: "feature",
      },
      {
        name: "apps.notebookLM.askQuestionsAboutYourFiles",
        links: { primary: "https://notebooklm.google.com/" },
        type: "feature",
      },
      {
        name: "apps.notebookLM.turnDocsIntoAPodcast",
        links: {
          primary: "https://notebooklm.google.com/",
          Learn: "https://support.google.com/notebooklm/answer/14901726",
        },
        type: "feature",
      },
      {
        name: "apps.notebookLM.createAStudyGuide",
        links: {
          primary: "https://notebooklm.google.com/",
          Learn: "https://support.google.com/notebooklm/answer/14901726",
        },
        type: "feature",
      },
      {
        name: "apps.notebookLM.createAMindMap",
        links: {
          primary: "https://notebooklm.google.com/",
          Learn: "https://support.google.com/notebooklm/answer/15880905",
        },
        type: "feature",
      },
    ],
  },

  // ─── UI / APP DESIGN ─────────────────────────────────────────────────────
  {
    name: "apps.stitch",
    tutorialLink: "https://stitch.withgoogle.com/",
    links: { primary: "https://stitch.withgoogle.com/" },
    type: "app",
    children: [
      {
        name: "apps.stitch.designAnAppFromADescription",
        links: { primary: "https://stitch.withgoogle.com/" },
        type: "feature",
      },
      {
        name: "apps.stitch.designAnAppFromASketch",
        links: { primary: "https://stitch.withgoogle.com/" },
        type: "feature",
      },
      {
        name: "apps.stitch.exportToFigma",
        links: { primary: "https://stitch.withgoogle.com/" },
        type: "feature",
      },
      {
        name: "apps.stitch.exportTheCode",
        links: { primary: "https://stitch.withgoogle.com/" },
        type: "feature",
      },
    ],
  },
];