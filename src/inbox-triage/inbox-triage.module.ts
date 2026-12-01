import { Module } from "@nestjs/common";
import { InboxTriageService } from "./inbox-triage.service";

@Module({
  providers: [InboxTriageService],
  exports: [InboxTriageService],
})
export class InboxTriageModule {}