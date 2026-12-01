import { Module } from "@nestjs/common";
import { InboxTriageModule } from "./inbox-triage/inbox-triage.module";
import { MeetingActionsModule } from "./meeting-actions/meeting-actions.module";
import { SpendAnomalyModule } from "./spend-anomaly/spend-anomaly.module";

@Module({
  imports: [InboxTriageModule, MeetingActionsModule, SpendAnomalyModule],
})
export class AppModule {}