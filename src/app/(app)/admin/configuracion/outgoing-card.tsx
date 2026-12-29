import { ADMIN_NOTIFY_EMAILS, isOn, OUTGOING } from "@/lib/outgoing";
import { getSetting } from "@/lib/settings";
import { saveOutgoing } from "./outgoing-actions";

const groups = [...new Set(OUTGOING.map((o) => o.group))];

/** Encender o apagar cada envío automático y elegir a qué correo te avisan. */
export async function OutgoingCard({ state }: { state?: string }) {
  const [on, emails] = await Promise.all([Promise.all(OUTGOING.map((o) => isOn(o.key))), getSetting(ADMIN_NOTIFY_EMAILS)]);
  const sender = process.env.SMTP_FROM ?? process.env.SMTP_USER;

  return (
    <section id="envios" className="card mt-4 scroll-mt-24 p-5">
      <h2 className="text-lg font-semibold">Correos y avisos</h2>
      <p className="mt-1 text-sm text-ash">Marca lo que quieres que se envíe y guarda.</p>
      {state === "guardado" && <p role="status" className="mt-3 rounded bg-veil p-3 text-sm">✅ Cambios guardados.</p>}
      {state === "correo" && (
        <p role="alert" className="mt-3 rounded bg-veil p-3 text-sm text-red-600">
          Revisa el correo: no se guardó nada. Escribe hasta 5, separados por comas.
        </p>
      )}

      <form action={saveOutgoing} key={`${on.join()}${emails}`} className="mt-4">
        <label className="block text-sm font-medium" htmlFor="emails">
          Correo donde te llegan los avisos
        </label>
        <input id="emails" name="emails" className="input mt-1" defaultValue={emails?.replaceAll(",", ", ") ?? ""} placeholder={process.env.ADMIN_EMAIL ?? "tu@correo.com"} />
        <p className="mt-1 text-xs text-ash">Si lo dejas vacío, se usa {process.env.ADMIN_EMAIL || "el correo de administrador"}.</p>

        {groups.map((group) => (
          <fieldset key={group} className="mt-5">
            <legend className="label !text-ash">{group}</legend>
            <ul className="mt-2 divide-y divide-hairline">
              {OUTGOING.map((o, i) =>
                o.group !== group ? null : (
                  <li key={o.key}>
                    <label className="flex cursor-pointer items-start gap-3 py-3">
                      <input type="checkbox" name={o.key} defaultChecked={on[i]} className="mt-1 h-5 w-5 shrink-0 accent-[var(--color-accent)]" />
                      <span className="min-w-0 flex-1">
                        <span className="block text-sm font-medium">{o.label}</span>
                        <span className="block text-xs text-ash">{o.help}</span>
                      </span>
                      <span className="label shrink-0 !text-hollow">{o.channel}</span>
                    </label>
                  </li>
                ),
              )}
            </ul>
          </fieldset>
        ))}

        <button className="btn btn-primary mt-4">Guardar</button>
      </form>

      <div className="mt-5 rounded bg-veil p-3 text-xs text-ash">
        <p>El correo para restablecer la contraseña siempre se envía. Los anuncios que escribes tú tienen su propia casilla de correo.</p>
        <p className="mt-1">
          Se envía desde: <strong>{sender || "sin configurar"}</strong>. Se cambia en EasyPanel (variables SMTP).
        </p>
      </div>
    </section>
  );
}
