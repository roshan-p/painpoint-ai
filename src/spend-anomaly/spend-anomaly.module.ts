import { Module } from "@nestjs/common";
import { SpendAnomalyService } from "./spend-anomaly.service";

@Module({
  providers: [SpendAnomalyService],
  exports: [SpendAnomalyService],
})
export class SpendAnomalyModule {}