import "reflect-metadata";
import { NestFactory } from "@nestjs/core";
import { AppModule } from "../app.module";
import { InboxTriageService } from "../inbox-triage/inbox-triage.service";

async function main() {
  const app = await NestFactory.createApplicationContext(AppModule, { logger: false });
  await app.get(InboxTriageService).run();
  await app.close();
}

void main();