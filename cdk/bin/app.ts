import { App } from "aws-cdk-lib";
import { TwentyFourWebStack } from "../lib/stack";
import { EnvConfig } from "../lib/config";
import devConfig from "../config/dev.json";
import productionConfig from "../config/production.json";

const app = new App();

function deploy(id: string, cfg: EnvConfig) {
  new TwentyFourWebStack(app, id, cfg, {
    env: {
      account: cfg.account,
      region: cfg.region,
    },
  });
}

deploy("twenty-four-web-dev", devConfig as EnvConfig);
deploy("twenty-four-web-production", productionConfig as EnvConfig);
