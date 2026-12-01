import "reflect-metadata";
import { NestFactory } from "@nestjs/core";
import { AppModule } from "../app.module";
import { MeetingActionsService } from "../meeting-actions/meeting-actions.service";

async function main() {
  const app = await NestFactory.createApplicationContext(AppModule, { logger: false });
  app.get(MeetingActionsService).run();
  await app.close();
}

void main();