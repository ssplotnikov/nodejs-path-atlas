// apps/cli/src/commands/requeue/requeue.command.ts
// WHAT      RequeueCommand: requeue failed jobs/messages after a fix.
// WHY HERE  src/commands/<cmd> is one CLI subcommand, outside Nest HTTP; the command only parses flags,
//           confirms, calls a port/use-case and prints a machine-readable summary.
// WHY NOT   business rules here: domain logic belongs to the owning service/module (call its API/port).
// WHY NOT   direct DB access: ops commands use the same boundaries as any other caller and are audited.
// RULES     idempotent; destructive ops require --yes; support --dry-run where safe; never print secrets.
// TODO(you) implement parse(args) + run(); wire into src/main.ts subcommand dispatch.

export interface CommandResult {
  readonly ok: boolean;
  readonly summary: string;
}

export class RequeueCommand {
  run(args: ReadonlyArray<string>): Promise<CommandResult> {
    void args;
    return Promise.reject(new Error("TODO(you): implement RequeueCommand.run"));
  }
}
