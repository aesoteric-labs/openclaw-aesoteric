import { readConfiguredProviderCatalogEntries } from "openclaw/plugin-sdk/provider-catalog-shared";
import { defineSingleProviderPluginEntry } from "openclaw/plugin-sdk/provider-entry";
import { buildProviderReplayFamilyHooks } from "openclaw/plugin-sdk/provider-model-shared";
import { buildProviderToolCompatFamilyHooks } from "openclaw/plugin-sdk/provider-tools";
import manifest from "./openclaw.plugin.json" with { type: "json" };

const PROVIDER_ID = "aesoteric";

export default defineSingleProviderPluginEntry({
  id: PROVIDER_ID,
  name: "Aesoteric Provider",
  description: "Aesoteric provider plugin for uncensored 1M-context DeepSeek-V4.1-Flash",
  manifest,
  provider: {
    label: "Aesoteric",
    docsPath: "https://docs.aesoteric.ai/coding-tools",
    aliases: ["aesoteric-ai"],
    envVars: ["AESOTERIC_API_KEY"],
    manifestAuth: {
      defaultModel: "aesoteric/DeepSeek-V4.1-Flash-1214-aeso",
      noteTitle: "Aesoteric",
      noteMessage: "Create an API key at https://app.aesoteric.ai/keys.",
    },
    catalog: {
      discoveryMode: "strict",
      allowExplicitBaseUrl: true,
      liveModelDiscovery: true,
    },
    augmentModelCatalog: ({ config }) =>
      readConfiguredProviderCatalogEntries({
        config,
        providerId: PROVIDER_ID,
      }),
    ...buildProviderReplayFamilyHooks({
      family: "openai-compatible",
      dropReasoningFromHistory: false,
    }),
    ...buildProviderToolCompatFamilyHooks("openai"),
    isModernModelRef: () => true,
  },
});
