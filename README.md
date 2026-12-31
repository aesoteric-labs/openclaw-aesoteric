# Aesoteric Provider Plugin for OpenClaw

Official [OpenClaw](https://github.com/openclaw/openclaw) provider plugin for [Aesoteric](https://aesoteric.ai) — serving uncensored, 1M-context `DeepSeek-V4.1-Flash-1214-aeso` with tool calling, image input, configurable reasoning effort, and zero data retention.

## Features

- Registers the `aesoteric` model provider (`aesoteric-ai` alias) pointing at `https://api.aesoteric.ai/v1` (`openai-completions`).
- Live `/v1/models` catalog refresh (`discovery: refreshable`) with `DeepSeek-V4.1-Flash-1214-aeso` preconfigured (1,048,576 context window, text + image input, reasoning efforts `none|low|medium|high|xhigh|max`).
- Guided API-key onboarding (`AESOTERIC_API_KEY` or `--aesoteric-api-key <key>`).

## Install

### From ClawHub

Published on [ClawHub](https://clawhub.ai/aesoteric/plugins/aesoteric) (requires OpenClaw `>=2026.12.10`):

```bash
openclaw plugins install @aesoteric/openclaw-aesoteric
```

### From GitHub / local checkout

```bash
git clone https://github.com/aesoteric-labs/openclaw-aesoteric
openclaw plugins install ./openclaw-aesoteric
```

### Quick setup via `@aesoteric/setup`

If you prefer automatic configuration without installing a plugin:

```bash
npx @aesoteric/setup
```

## Configure

1. Create an API key at [app.aesoteric.ai/keys](https://app.aesoteric.ai/keys).
2. Authenticate OpenClaw using either an environment variable or the CLI onboarding flow:

```bash
export AESOTERIC_API_KEY="sk-..."
# or:
openclaw models auth paste-api-key --provider aesoteric
```

3. Select `aesoteric/DeepSeek-V4.1-Flash-1214-aeso` as your model.

## Pricing & Limits

- **Model**: `DeepSeek-V4.1-Flash-1214-aeso`
- **Context window**: 1,048,576 tokens
- **Pricing**: $0.32 / 1M input, $0.008 / 1M cached input, $1.31 / 1M output
- **Retention**: Zero data retention (`zero_data_retention: true`)
- **Attribution**: Sends a static `X-Title: openclaw-aesoteric` header on requests to `api.aesoteric.ai` for aggregate client-compatibility metrics; no identifiers or telemetry are sent.
- **Docs & live pricing**: [docs.aesoteric.ai/coding-tools](https://docs.aesoteric.ai/coding-tools) | [app.aesoteric.ai/models](https://app.aesoteric.ai/models) | [app.aesoteric.ai/keys](https://app.aesoteric.ai/keys)

## License

MIT
