import { Module } from "@nestjs/common";
import { MeetingActionsService } from "./meeting-actions.service";

@Module({
  providers: [MeetingActionsService],
  exports: [MeetingActionsService],
})
export class MeetingActionsModule {}