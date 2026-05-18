import { getActiveSessions, getUserPasskeys } from "@/actions/security";
import { ShieldCheck, Fingerprint, Laptop, KeyRound } from "lucide-react";
import SecurityRowAction from "@/components/admin/SecurityRowAction";
import AddPasskeyButton from "@/components/admin/AddPasskeyButton";
import CloseAllSessionsButton from "@/components/admin/CloseAllSessionsButton";

export default async function SecurityPage() {
  const [sessions, passkeys] = await Promise.all([
    getActiveSessions(),
    getUserPasskeys(),
  ]);

  return (
    <div className="space-y-10">
      <div className="pb-6 border-b border-black/5 dark:border-white/5">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-xl bg-black/5 dark:bg-white/5 text-neutral-500">
            <ShieldCheck size={20} />
          </div>
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-neutral-900 dark:text-white">
              Security Settings
            </h1>
            <p className="text-xs text-neutral-500 mt-0.5">
              Cryptographic hardware management and remote session termination
              controls.
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-8 items-start">
        <section id="passkeys" className="space-y-4">
          <div className="flex items-center justify-between px-2">
            <div className="flex items-center gap-2">
              <Fingerprint size={16} className="text-blue-500" />
              <h2 className="text-sm font-mono font-bold uppercase tracking-wider text-neutral-400">
                Passkey Enclave
              </h2>
            </div>
            <AddPasskeyButton />
          </div>

          <div className="space-y-3">
            {passkeys.length === 0 ? (
              <div className="p-8 text-center text-xs font-mono text-neutral-400 border border-dashed border-black/5 dark:border-white/5 rounded-2xl">
                NO_CRYPTO_KEYS_REGISTERED
              </div>
            ) : (
              passkeys.map((key) => (
                <SecurityRowAction
                  key={key.id}
                  id={key.id}
                  title={key.name}
                  subtitle={`Registered: ${key.createdAt} // Counter: ${key.counter}`}
                  badge={key.hardwareType}
                  type="passkey"
                  icon={<KeyRound size={16} />}
                />
              ))
            )}
          </div>
        </section>

        {/* PANEL: CONCURRENT SESSIONS */}
        <section id="sessions" className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 px-2 h-8">
              <Laptop size={16} className="text-emerald-500" />
              <h2 className="text-sm font-mono font-bold uppercase tracking-wider text-neutral-400">
                Active Leases
              </h2>
            </div>

            <div>
              <CloseAllSessionsButton sessions={sessions} />
            </div>
          </div>

          <div className="space-y-3">
            {sessions.map((session) => (
              <SecurityRowAction
                key={session.id}
                id={session.id}
                title={session.device}
                subtitle={`${session.browser} // IP: ${session.ip}`}
                badge={session.date}
                type="session"
                isCurrent={session.isCurrent}
                icon={<Laptop size={16} />}
              />
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
