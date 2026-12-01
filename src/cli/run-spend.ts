import "reflect-metadata";
import { NestFactory } from "@nestjs/core";
import { AppModule } from "../app.module";
import { SpendAnomalyService } from "../spend-anomaly/spend-anomaly.service";

async function main() {
  const app = await NestFactory.createApplicationContext(AppModule, { logger: false });
  app.get(SpendAnomalyService).run();
  await app.close();
}

void main();