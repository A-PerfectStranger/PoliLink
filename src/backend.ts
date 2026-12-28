import type { Database } from "./database.types";
import { createClient } from "@supabase/supabase-js";
import type { Person, Group, Conv, Profile, Privacy } from "./App";

const url = import.meta.env.VITE_SUPABASE_URL;
const key = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY;
export const demo =
  import.meta.env.MODE === "demo" ||
  new URLSearchParams(location.search).get("demo") === "1";
export const db = !demo && url && key ? createClient<Database>(url, key) : null;
export const configured = !!(url && key);
export const dates = Array.from({ length: 7 }, (_, i) => {
  const d = new Date(
    new Date().toLocaleString("en-US", { timeZone: "America/Guayaquil" }),
  );
  d.setDate(d.getDate() + i);
  return [
    d.getFullYear(),
    String(d.getMonth() + 1).padStart(2, "0"),
    String(d.getDate()).padStart(2, "0"),
  ].join("-");
});
export const formatDate = (date: string) =>
  new Date(date + "T12:00:00").toLocaleDateString("es-EC", {
    weekday: "short",
    day: "numeric",
    month: "short",
  });
export async function result<T>(
  request: PromiseLike<{ data: T | null; error: unknown }>,
) {
  const r = await request;
  if (r.error) throw r.error;
  return r.data!;
}
export async function storeProfile(uid: string, me: Profile, privacy: Privacy) {
  if (db)
    await result(
      db
        .from("profiles")
        .upsert({
          id: uid,
          name: me.name.trim(),
          photo: me.photo,
          career: me.career,
          semester: me.sem,
          subjects: me.subjects,
          interests: me.interests,
          bio: me.bio,
          slots: me.slots,
          looking: me.looking,
          show_career: privacy.carrera,
          show_schedule: privacy.horario,
          discoverable: privacy.visible,
        }),
    );
}
export async function loadProfile() {
  const row = await result<Database["public"]["Tables"]["profiles"]["Row"]>(
    db!.from("profiles").select().maybeSingle(),
  );
  if (!row) return null;
  const me: Profile = {
    name: row.name,
    photo: row.photo,
    career: row.career,
    sem: row.semester,
    subjects: row.subjects,
    interests: row.interests,
    bio: row.bio,
    slots: row.slots,
    looking: row.looking,
  };
  const privacy: Privacy = {
    carrera: row.show_career,
    horario: row.show_schedule,
    visible: row.discoverable,
  };
  return { me, privacy };
}
export type Block = { target: string; label: string };
export type Feed = {
  people: Person[];
  groups: Group[];
  convs: Conv[];
  blocked: Block[];
  passed: string[];
};
type Entry = Person & { looking: string[]; discoverable: boolean };
export async function loadFeed(uid: string): Promise<Feed> {
  const client = db!;
  const [
    profiles,
    votes,
    matches,
    activities,
    members,
    requests,
    blocks,
    messages,
  ] = await Promise.all([
    result(client.rpc("directory")).then((rows) => rows as unknown as Entry[]),
    result(client.from("votes").select("target")),
    result<string[]>(client.rpc("my_matches")),
    result(
      client.from("groups").select().order("event_date").order("event_time"),
    ),
    result(client.from("members").select()),
    result(client.from("requests").select()),
    result(client.from("blocks").select("target,label")),
    result(
      client
        .from("messages")
        .select()
        .order("created_at", { ascending: false })
        .limit(500),
    ),
  ]);
  messages.reverse();
  const find = (id: string) => profiles.find((p) => p.id === id);
  const name = (id: string) => find(id)?.name ?? "Estudiante";
  const people = profiles
    .filter((p) => p.id !== uid && p.discoverable)
    .map((p) => ({
      ...p,
      mutual: false,
      color: "#7C5CFF",
      mode: p.looking.map(
        (x) => x.toLowerCase() as "amistad" | "estudio" | "actividades",
      ),
    }));
  const groups: Group[] = activities.map((g) => {
    const users = members
      .filter((m) => m.group_id === g.id)
      .map((m) => m.user_id);
    const pending = requests.filter((r) => r.group_id === g.id);
    return {
      id: g.id,
      owned: g.owner === uid,
      joined: users.includes(uid),
      members: users.map(name),
      title: g.title,
      desc: g.description,
      cat: g.category,
      place: g.place,
      campus: g.campus,
      day: dates.indexOf(g.event_date),
      date: g.event_date,
      time: g.event_time.slice(0, 5),
      cap: g.capacity,
      approval: g.approval,
      pending: pending.some((r) => r.user_id === uid),
      requests: pending.map((r) => ({ id: r.user_id, name: name(r.user_id) })),
    };
  });
  const convs: Conv[] = [];
  function conversation(id: string, title: string, group: boolean) {
    const history = messages.filter((m) =>
      group
        ? m.group_id === id
        : !m.group_id && (m.recipient === id || m.sender === id),
    );
    const last = history.at(-1),
      cid = (group ? "g" : "p") + id;
    convs.push({
      read: !!localStorage.getItem("read." + cid),
      id: cid,
      name: title,
      group,
      color: group ? "#0B2A5B" : "#7C5CFF",
      photo: group ? "" : find(id)?.photo,
      msgs: history.map((m) => ({
        me: m.sender === uid,
        text: m.body,
        who: group ? name(m.sender) : undefined,
        id: m.id,
      })),
      unread:
        last &&
        last.sender !== uid &&
        localStorage.getItem("read." + cid) !== last.id
          ? 1
          : 0,
    });
  }
  for (const id of matches) conversation(id, name(id), false);
  for (const g of groups) if (g.joined) conversation(g.id, g.title, true);
  return {
    people,
    groups,
    convs,
    blocked: blocks.map((b) => ({ ...b, label: b.label ?? "Estudiante" })),
    passed: votes.map((v) => v.target),
  };
}
export async function readPhoto(file: File) {
  if (!/^image\/(jpeg|png|webp)$/.test(file.type) || file.size > 10000000)
    throw Error();
  const image = await createImageBitmap(file),
    canvas = document.createElement("canvas");
  canvas.width = 600;
  canvas.height = 720;
  const scale = Math.max(600 / image.width, 720 / image.height),
    w = image.width * scale,
    h = image.height * scale;
  canvas.getContext("2d")!.drawImage(image, (600 - w) / 2, (720 - h) / 2, w, h);
  image.close();
  for (const quality of [0.83, 0.65, 0.45, 0.3]) {
    const result = canvas.toDataURL("image/jpeg", quality);
    if (result.length < 160000) return result;
  }
  throw Error();
}
