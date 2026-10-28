import type { BotConfig, ConfigEnvironment } from "./src/types/config.js";

function createConfig(environment: ConfigEnvironment): BotConfig {
  const { TWITCH_BOT_USERNAME, TWITCH_BOT_TOKEN, TWITCH_CLIENT_ID, TWITCH_BROADCASTER_TOKEN } =
    environment;

  return {
    username: TWITCH_BOT_USERNAME ?? "",
    token: TWITCH_BOT_TOKEN ?? "",
    clientId: TWITCH_CLIENT_ID ?? "",
    broadcasterToken: TWITCH_BROADCASTER_TOKEN ?? "",
  };
}

const config = createConfig(process.env);

export = Object.assign(config, { createConfig });
