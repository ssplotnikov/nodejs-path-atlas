import { Module } from '@nestjs/common';

/**
 * worker-scheduler composition root. Singleton background driver: outbox relay, cron jobs, DLQ replay scheduling, projection refresh. Never runs in the API process.
 */
@Module({
  imports: [
    // TODO(you)

  ],
})
export class AppModule {}
