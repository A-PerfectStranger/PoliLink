import { Campus } from "./Campus";
import { community, portrait } from "./community";
import { home, preview, useBack, tap, native } from "./native";
import {
  db,
  demo,
  configured,
  dates,
  formatDate,
  loadProfile,
  loadFeed,
  readPhoto,
  result,
  storeProfile,
  type Feed,
  type Block,
} from "./backend";
import {
  Fragment,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";

/* ---------- Iconos ---------- */
const P: Record<string, string> = {
  compass: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Zm3.5-12.5-2 5-5 2 2-5 5-2Z",
  users:
    "M16 19v-1a4 4 0 0 0-4-4H7a4 4 0 0 0-4 4v1M9.5 10a3 3 0 1 0 0-6 3 3 0 0 0 0 6ZM21 19v-1a4 4 0 0 0-3-3.9M16 4.1a3 3 0 0 1 0 5.8",
  cal: "M4 6h16v14H4zM4 10h16M8 3v4M16 3v4",
  chat: "M4 5h16v11H9l-5 4V5Z",
  user: "M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM4 20a8 8 0 0 1 16 0",
  x: "M6 6l12 12M18 6 6 18",
  hand: "M8 11V5.5a1.5 1.5 0 0 1 3 0V11m0-1V4.5a1.5 1.5 0 0 1 3 0V11m0-1V6a1.5 1.5 0 0 1 3 0v8a6 6 0 0 1-6 6h-.5A5.5 5.5 0 0 1 6 17l-2-3.5a1.5 1.5 0 0 1 2.6-1.5L8 14",
  eye: "M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Zm10 3a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z",
  filter: "M4 6h16M7 12h10M10 18h4",
  search: "M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14Zm9 3-4-4",
  back: "M15 5l-7 7 7 7",
  pin: "M12 21s7-6.2 7-12a7 7 0 1 0-14 0c0 5.8 7 12 7 12Zm0-9a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z",
  clock: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Zm0-13v4l3 2",
  plus: "M12 5v14M5 12h14",
  send: "M4 12 20 4l-6 16-3-7-7-1Z",
  more: "M5 12h.01M12 12h.01M19 12h.01",
  shield: "M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6l-8-3Z",
  check: "M5 12l5 5 9-10",
  book: "M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2V5Zm0 14a2 2 0 0 1 2-2h13",
  wifi: "M2 8.5a15 15 0 0 1 20 0M5 12a10 10 0 0 1 14 0M8.5 15.5a5 5 0 0 1 7 0M12 19h.01M3 3l18 18",
  bell: "M6 16V11a6 6 0 1 1 12 0v5l2 2H4l2-2Zm4 4h4",
  lock: "M6 11h12v9H6zM8 11V8a4 4 0 1 1 8 0v3",
  moon: "M20 14A8 8 0 1 1 10 4a7 7 0 0 0 10 10Z",
  logout: "M15 4h4v16h-4M10 8l-4 4 4 4M6 12h10",
  edit: "M4 20h4L19 9l-4-4L4 16v4Z",
  camera: "M4 8h3l2-3h6l2 3h3v11H4zM12 17a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7Z",
  flag: "M5 21V4h11l-2 4 2 4H5",
  ban: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18ZM5.6 5.6l12.8 12.8",
  mail: "M3 6h18v12H3zM3 7l9 6 9-6",
  chev: "M9 5l7 7-7 7",
  spark:
    "M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M6 18l2.5-2.5M15.5 8.5 18 6",
};
function I({ n, s = 22, c = "" }: { n: string; s?: number; c?: string }) {
  return (
    <svg
      width={s}
      height={s}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={c}
      aria-hidden
    >
      <path d={P[n]} />
    </svg>
  );
}

/* ---------- Datos ---------- */
export type Person = {
  id: string;
  photo?: string;
  name: string;
  career: string;
  sem: number;
  interests: string[];
  subjects: string[];
  slots: string[];
  bio: string;
  color: string;
  mutual: boolean;
  mode: ("amistad" | "estudio" | "actividades")[];
};
const ME_INT = ["Programación", "Fútbol", "Música", "Senderismo"];
const ME_SUB = ["Cálculo II", "Física I", "Álgebra Lineal"];
const PEOPLE: Person[] = [
  {
    id: "1",
    name: "Daniela Guamán",
    career: "Ing. en Sistemas",
    sem: 3,
    interests: ["Programación", "Anime", "Música", "Lectura"],
    subjects: ["Cálculo II", "Programación II"],
    slots: ["Mar 14:00", "Jue 16:00"],
    bio: "Me encanta el café de la cafetería de Sistemas y armar proyectos en equipo.",
    color: "#7C5CFF",
    mutual: true,
    mode: ["amistad", "estudio"],
  },
  {
    id: "2",
    name: "Mateo Chiriboga",
    career: "Ing. Mecánica",
    sem: 4,
    interests: ["Fútbol", "Videojuegos", "Senderismo"],
    subjects: ["Física I", "Álgebra Lineal"],
    slots: ["Lun 10:00", "Vie 15:00"],
    bio: "Arquero del equipo de la facultad. Busco gente para subir al Pichincha.",
    color: "#0E9F6E",
    mutual: false,
    mode: ["amistad"],
  },
  {
    id: "3",
    name: "Valentina Andrade",
    career: "Matemática",
    sem: 5,
    interests: ["Ajedrez", "Lectura", "Música"],
    subjects: ["Álgebra Lineal", "Cálculo II"],
    slots: ["Mié 11:00", "Jue 16:00"],
    bio: "Doy una mano con Álgebra si me ayudan con Física.",
    color: "#E4572E",
    mutual: true,
    mode: ["estudio"],
  },
  {
    id: "4",
    name: "Kevin Tipán",
    career: "Ing. Eléctrica",
    sem: 2,
    interests: ["Videojuegos", "Programación", "Cine"],
    subjects: ["Física I", "Cálculo II"],
    slots: ["Mar 14:00"],
    bio: "Main support en LoL. Aprendiendo Arduino.",
    color: "#2563EB",
    mutual: false,
    mode: ["amistad", "estudio"],
  },
  {
    id: "5",
    name: "Camila Pazmiño",
    career: "Ing. Ambiental",
    sem: 6,
    interests: ["Senderismo", "Fútbol", "Cine"],
    subjects: ["Química General"],
    slots: ["Sáb 08:00"],
    bio: "Organizo salidas de fin de semana a los Illinizas.",
    color: "#B45309",
    mutual: true,
    mode: ["amistad"],
  },
  {
    id: "6",
    name: "Joel Quishpe",
    career: "Ing. Civil",
    sem: 3,
    interests: ["Música", "Ajedrez", "Programación"],
    subjects: ["Cálculo II", "Álgebra Lineal"],
    slots: ["Lun 10:00", "Mié 11:00"],
    bio: "Toco guitarra en los recesos. Siempre en la biblioteca.",
    color: "#DB2777",
    mutual: false,
    mode: ["estudio"],
  },
];
export type Group = {
  id: string;
  owned?: boolean;
  date?: string;
  pending?: boolean;
  requestedAt?: number;
  requests?: { id: string; name: string }[];
  title: string;
  cat: string;
  place: string;
  campus: boolean;
  day: number;
  time: string;
  cap: number;
  members: string[];
  desc: string;
  joined: boolean;
  approval?: boolean;
};
const WEEK = ["Lun", "Mar", "Mié", "Jue", "Vie", "Sáb", "Dom"];
const DAYS = dates.map(
  (d) => WEEK[(new Date(d + "T12:00:00").getDay() + 6) % 7],
);
const DATES = dates.map((d) => Number(d.slice(-2)));
const COLORS = [
  "#7C5CFF",
  "#0E9F6E",
  "#E4572E",
  "#2563EB",
  "#B45309",
  "#DB2777",
  "#0891B2",
  "#65A30D",
];
const INIT_GROUPS: Group[] = [
  {
    id: "1",
    title: "Estudio de Cálculo II - Biblioteca",
    cat: "Estudio",
    place: "Biblioteca Central, 2do piso",
    campus: true,
    day: 1,
    time: "16:00",
    cap: 8,
    members: [
      "Daniela Guamán",
      "Joel Quishpe",
      "Ana Toapanta",
      "Luis Caiza",
      "Sofía Vera",
    ],
    desc: "Repasamos integrales y series antes del primer bimestre. Trae tus dudas y tu calculadora.",
    joined: false,
  },
  {
    id: "2",
    title: "Fútbol libre sábado - Cancha EPN",
    cat: "Deportes",
    place: "Cancha sintética EPN",
    campus: true,
    day: DAYS.indexOf("Sáb"),
    time: "09:00",
    cap: 14,
    members: [
      "Mateo Chiriboga",
      "Camila Pazmiño",
      "Diego Yépez",
      "Andrés Lema",
      "Paúl Sánchez",
      "Erika Mora",
      "Bryan Toaquiza",
      "Gaby Ruiz",
      "Nico Cevallos",
    ],
    desc: "Partido relajado, todos los niveles. Armamos equipos en la cancha.",
    joined: false,
  },
  {
    id: "3",
    title: "Noche de videojuegos",
    cat: "Videojuegos",
    place: "Sala de AEIS, Ed. Sistemas",
    campus: true,
    day: 3,
    time: "18:30",
    cap: 12,
    members: ["Kevin Tipán", "Daniela Guamán", "Jorge Báez", "Mishell Cando"],
    desc: "Smash, FIFA y Mario Kart. Habrá torneo rápido con premios simbólicos.",
    joined: false,
  },
  {
    id: "4",
    title: "Ruta al Pichincha",
    cat: "Salidas",
    place: "Teleférico de Quito",
    campus: false,
    day: 6,
    time: "07:00",
    cap: 10,
    members: ["Camila Pazmiño", "Mateo Chiriboga", "Rafa Proaño"],
    desc: "Subida al Rucu Pichincha. Nivel intermedio. Lleva abrigo, agua y snacks.",
    joined: false,
    approval: true,
  },
  {
    id: "5",
    title: "Charla: IA en la ingeniería",
    cat: "Eventos",
    place: "Teatro Politécnico",
    campus: true,
    day: 2,
    time: "11:00",
    cap: 120,
    members: [
      "Valentina Andrade",
      "Joel Quishpe",
      "Kevin Tipán",
      "Pamela Ortiz",
    ],
    desc: "Evento abierto organizado por la Facultad de Sistemas.",
    joined: false,
  },
  {
    id: "6",
    title: "Física I: ejercicios guiados",
    cat: "Estudio",
    place: "Aula 204, Ed. Química",
    campus: true,
    day: 3,
    time: "14:00",
    cap: 6,
    members: ["Valentina Andrade", "Mateo Chiriboga"],
    desc: "Resolvemos la guía de dinámica paso a paso.",
    joined: false,
  },
];
const CAREERS = [
  "Ing. en Sistemas",
  "Ing. Mecánica",
  "Ing. Civil",
  "Ing. Ambiental",
  "Ing. Eléctrica",
  "Ing. Química",
  "Matemática",
];
const SUBJECTS = [
  "Cálculo I",
  "Cálculo II",
  "Física I",
  "Física II",
  "Programación I",
  "Programación II",
  "Álgebra Lineal",
  "Química General",
  "Ecuaciones Diferenciales",
  "Estadística",
];
const INTERESTS = [
  "Fútbol",
  "Videojuegos",
  "Música",
  "Programación",
  "Anime",
  "Cine",
  "Senderismo",
  "Ajedrez",
  "Lectura",
  "Básquet",
  "Fotografía",
  "Baile",
];
const CATS = [
  "Todos",
  "Estudio",
  "Deportes",
  "Videojuegos",
  "Salidas",
  "Eventos",
  "Cultura",
];
const SPOTS = [
  "Biblioteca Central",
  "Comedor EPN",
  "Plaza del Teatro Politécnico",
  "Cafetería de Sistemas",
];
const QUICK = [
  "¿Estudiamos en la biblioteca mañana?",
  "¿Te sumas al fútbol del sábado?",
  "¡Hola! Vi que también llevas Cálculo II",
];

type Msg = { id?: string; me: boolean; text: string; who?: string };
export type Conv = {
  read?: boolean;
  photo?: string;
  id: string;
  name: string;
  group: boolean;
  color: string;
  msgs: Msg[];
  unread?: number;
};

/* ---------- Componentes base ---------- */
const initials = (n: string) =>
  n
    .split(" ")
    .map((w) => w[0])
    .slice(0, 2)
    .join("");
function Avatar({
  photo,
  name,
  color,
  size = 40,
  ring = false,
}: {
  photo?: string;
  name: string;
  color?: string;
  size?: number;
  ring?: boolean;
}) {
  if (demo && !photo) photo = portrait(name);
  if (photo)
    return (
      <img
        className="rounded-full object-cover shrink-0 ring-2 ring-white"
        src={photo}
        draggable={false}
        alt=""
        style={{ width: size, height: size }}
      />
    );
  const c = color ?? COLORS[name.length % COLORS.length];
  return (
    <div
      className={`grid place-items-center rounded-full font-semibold text-white shrink-0 ${ring ? "ring-2 ring-white dark:ring-slate-900" : ""}`}
      style={{
        width: size,
        height: size,
        background: `linear-gradient(135deg, ${c}, ${c}cc)`,
        fontSize: size * 0.36,
      }}
    >
      {initials(name)}
    </div>
  );
}
function Btn({
  children,
  onClick,
  v = "primary",
  disabled,
  c = "",
}: {
  children: ReactNode;
  onClick?: () => void;
  v?: "primary" | "coral" | "ghost" | "soft";
  disabled?: boolean;
  c?: string;
}) {
  const st = {
    primary: "bg-navy text-white dark:bg-sun dark:text-navy",
    coral: "bg-coral text-white",
    ghost:
      "border border-slate-300 text-navy dark:border-slate-600 dark:text-white",
    soft: "bg-navy/8 text-navy dark:bg-white/10 dark:text-white",
  }[v];
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`min-h-12 rounded-2xl px-5 font-semibold transition active:scale-[.97] disabled:opacity-40 flex items-center justify-center gap-2 ${st} ${c}`}
    >
      {children}
    </button>
  );
}
function Chip({
  label,
  on,
  onClick,
  hl,
}: {
  label: string;
  on?: boolean;
  onClick?: () => void;
  hl?: boolean;
}) {
  return (
    <button
      onClick={onClick}
      className={`shrink-0 whitespace-nowrap min-h-9 rounded-full px-3.5 text-sm font-medium transition active:scale-95 ${on ? "bg-navy text-white dark:bg-sun dark:text-navy" : hl ? "bg-sun/40 text-navy dark:text-sun dark:bg-sun/15" : "bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-200"}`}
    >
      {on && "✓ "}
      {label}
    </button>
  );
}
function Top({
  title,
  onBack,
  right,
}: {
  title: string;
  onBack?: () => void;
  right?: ReactNode;
}) {
  return (
    <div className="flex h-14 items-center gap-2 px-4">
      {onBack && (
        <button
          aria-label="Volver"
          onClick={onBack}
          className="grid size-12 place-items-center rounded-full -ml-3 text-navy dark:text-white"
        >
          <I n="back" />
        </button>
      )}
      <h1 className="flex-1 truncate text-lg font-semibold text-navy dark:text-white">
        {title}
      </h1>
      {right}
    </div>
  );
}
function Sheet({
  children,
  onClose,
}: {
  children: ReactNode;
  onClose: () => void;
}) {
  return (
    <div
      className="absolute inset-0 z-40 flex items-end bg-black/40"
      onClick={onClose}
    >
      <div
        className="sheet-up max-h-[88%] w-full overflow-y-auto no-sb rounded-t-3xl bg-white p-5 pb-8 dark:bg-slate-900"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mx-auto mb-4 h-1.5 w-10 rounded-full bg-slate-300" />
        {children}
      </div>
    </div>
  );
}
function Toggle({
  on,
  onChange,
  label,
  sub,
}: {
  on: boolean;
  onChange: () => void;
  label: string;
  sub?: string;
}) {
  return (
    <button
      onClick={onChange}
      className="flex min-h-12 w-full items-center gap-3 py-2 text-left"
    >
      <div className="flex-1">
        <div className="text-sm font-medium text-slate-800 dark:text-slate-100">
          {label}
        </div>
        {sub && (
          <div className="text-xs text-slate-500 dark:text-slate-400">
            {sub}
          </div>
        )}
      </div>
      <span
        className={`relative h-7 w-12 rounded-full transition ${on ? "bg-coral" : "bg-slate-300 dark:bg-slate-700"}`}
      >
        <span
          className={`absolute top-1 size-5 rounded-full bg-white shadow transition-all ${on ? "left-6" : "left-1"}`}
        />
      </span>
    </button>
  );
}
function Empty({
  icon,
  title,
  text,
  action,
}: {
  icon: string;
  title: string;
  text: string;
  action?: ReactNode;
}) {
  return (
    <div className="fade-up flex flex-col items-center px-8 py-10 text-center">
      <div className="mb-4 grid size-24 place-items-center rounded-full bg-sun/30 text-navy dark:text-sun">
        <I n={icon} s={40} />
      </div>
      <h3 className="text-lg font-semibold text-navy dark:text-white">
        {title}
      </h3>
      <p className="mt-1 mb-5 text-sm text-slate-500 dark:text-slate-400">
        {text}
      </p>
      {action}
    </div>
  );
}
function Logo({ size = 72 }: { size?: number }) {
  return (
    <div
      className="relative grid place-items-center rounded-[28%] bg-navy shadow-lg"
      style={{ width: size, height: size }}
    >
      <svg viewBox="0 0 48 48" width={size * 0.62} height={size * 0.62}>
        <circle cx="17" cy="20" r="8" fill="#FFC857" />
        <circle cx="31" cy="20" r="8" fill="#E4572E" opacity=".95" />
        <path
          d="M10 38c2-6 7-8 14-8s12 2 14 8"
          stroke="#fff"
          strokeWidth="3.5"
          fill="none"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
}
type Screen = "splash" | "email" | "code" | "verified" | "onb" | "app";
type Tab = "discover" | "groups" | "agenda" | "chats" | "profile";

const groupChat = (g: Group): Conv => ({
  id: "g" + g.id,
  group: true,
  name: g.title,
  color: "#0B2A5B",
  msgs: [],
});
const initialMe = {
  name: "",
  photo: "",
  career: "Ing. en Sistemas",
  sem: 3,
  subjects: demo ? ME_SUB : [],
  interests: demo ? ME_INT : [],
  slots: demo ? ["Mar-Tarde", "Jue-Tarde", "Lun-Mañana"] : [],
  looking: ["Amistad", "Estudio"],
  bio: "",
};
const initialPrivacy = { horario: true, carrera: true, visible: true };
export type Profile = typeof initialMe;
export type Privacy = typeof initialPrivacy;
const initialFeed: Feed = demo
  ? community(PEOPLE, INIT_GROUPS, CAREERS, SUBJECTS, INTERESTS, COLORS)
  : { people: [], groups: [], convs: [], blocked: [], passed: [] };
const quick = demo && new URLSearchParams(location.search).get("quick") === "1";
const demoKey = "polilink-demo-v2";
const cached = demo
  ? JSON.parse(localStorage.getItem(demoKey) ?? "null")
  : null;
const demoName = "Andrea Morales";
function demoFeed(name: string): Feed {
  return {
    ...initialFeed,
    groups: initialFeed.groups.map((g) =>
      g.joined ? { ...g, members: [...g.members, name] } : g,
    ),
  };
}
export default function App() {
  const [screen, setScreen] = useState<Screen>(
    cached || quick ? "app" : "splash",
  );
  const [uid, setUid] = useState("");
  const [email, setEmail] = useState("");
  const [dark, setDark] = useState(localStorage.getItem("dark") === "true");
  const [notif, setNotif] = useState<{
    conexiones: boolean;
    grupos: boolean;
    mensajes: boolean;
  }>(
    () =>
      JSON.parse(localStorage.getItem("polilink-notif") ?? "null") ?? {
        conexiones: true,
        grupos: true,
        mensajes: true,
      },
  );
  useEffect(
    () => localStorage.setItem("polilink-notif", JSON.stringify(notif)),
    [notif],
  );
  const [offline, setOffline] = useState(!demo && !navigator.onLine);
  const [tab, setTab] = useState<Tab>("discover");
  useBack(screen === "app" && tab !== "discover", 1, () => setTab("discover"));
  useBack(screen === "email" || screen === "code", 1, () =>
    setScreen(screen === "code" ? "email" : "splash"),
  );
  const [me, setMe] = useState<Profile>(
    cached?.me ??
      (quick
        ? {
            ...initialMe,
            name: demoName,
            bio: "Estudio Sistemas y quiero conocer gente para hacer proyectos, jugar fútbol y salir a caminar.",
          }
        : initialMe),
  );
  const [privacy, setPrivacy] = useState<Privacy>(
    cached?.privacy ?? initialPrivacy,
  );
  const [feed, setFeed] = useState<Feed>(
    cached?.feed ?? (quick ? demoFeed(demoName) : initialFeed),
  );
  const { groups, blocked, convs } = feed;
  const [toast, setToast] = useState("");
  const notified = useRef(new Set<string>());
  useEffect(() => {
    if (screen !== "app" || !notif.grupos) return;
    const remind = () => {
      for (const g of groups) {
        if (!g.joined || g.day < 0 || notified.current.has(g.id)) continue;
        const ms =
          new Date(dates[g.day] + "T" + g.time + ":00-05:00").getTime() -
          Date.now();
        if (ms >= 0 && ms <= 1800000) {
          notified.current.add(g.id);
          flash(g.title + " empieza a las " + g.time);
        }
      }
    };
    remind();
    const timer = setInterval(remind, 60000);
    return () => clearInterval(timer);
  }, [groups, screen, notif.grupos]);
  const [busy, setBusy] = useState(false);
  const lock = useRef(false),
    revision = useRef(0);
  const timer = useRef<number>(0);
  function flash(t: string) {
    clearTimeout(timer.current);
    setToast(t);
    timer.current = window.setTimeout(() => setToast(""), 3700);
  }
  async function run(fn: () => Promise<void>) {
    if (lock.current) return false;
    lock.current = true;
    setBusy(true);
    revision.current++;
    try {
      await fn();
      return true;
    } catch (err) {
      flash(
        (err as Error).message?.includes("Grupo lleno")
          ? "El grupo ya está lleno."
          : "No se pudo completar la acción. Revisa los datos y la conexión.",
      );
      return false;
    } finally {
      lock.current = false;
      setBusy(false);
    }
  }
  useEffect(() => {
    const update = () => setOffline(!demo && !navigator.onLine);
    window.addEventListener("online", update);
    window.addEventListener("offline", update);
    const auth = db?.auth.onAuthStateChange((event, session) => {
      if (session && session.user.email?.toLowerCase().endsWith("@epn.edu.ec"))
        setUid(session.user.id);
      else if (event === "SIGNED_OUT") {
        setUid("");
        setMe(initialMe);
        setFeed(initialFeed);
        setPrivacy(initialPrivacy);
        setScreen("splash");
      } else if (session) flash("Usa un correo de la EPN.");
    });
    return () => {
      auth?.data.subscription.unsubscribe();
      window.removeEventListener("online", update);
      window.removeEventListener("offline", update);
    };
  }, []);
  useEffect(() => {
    if (!uid) return;
    let live = true;
    loadProfile()
      .then((profile) => {
        if (!live) return;
        if (profile) {
          setMe(profile.me);
          setPrivacy(profile.privacy);
          setScreen("app");
        } else setScreen("verified");
      })
      .catch(() => {
        if (live) flash("No se pudo abrir el perfil. Recarga para reintentar.");
      });
    return () => {
      live = false;
    };
  }, [uid]);
  useEffect(() => {
    localStorage.setItem("dark", String(dark));
  }, [dark]);
  useEffect(() => {
    if (demo && screen === "app")
      localStorage.setItem(demoKey, JSON.stringify({ me, privacy, feed }));
  }, [me, privacy, feed, screen]);
  async function refresh() {
    if (!db || !uid) return;
    const n = ++revision.current;
    const state = await loadFeed(uid);
    if (n === revision.current) setFeed(state);
  }
  useEffect(() => {
    if (!db || screen !== "app" || !uid) return;
    const sync = () => {
      if (!lock.current && !document.hidden)
        refresh().catch(() => flash("No se pudo sincronizar. Reintentando…"));
    };
    sync();
    const id = setInterval(sync, tab === "chats" ? 5000 : 30000);
    window.addEventListener("focus", sync);
    return () => {
      revision.current++;
      window.removeEventListener("focus", sync);
      clearInterval(id);
    };
  }, [uid, tab, screen]);
  const change = (values: Partial<Feed>) =>
    setFeed((f) => ({ ...f, ...values }));
  const setConvs = (update: (cs: Conv[]) => Conv[]) =>
    setFeed((f) => ({ ...f, convs: update(f.convs) }));
  const joinGroup = (id: string) =>
    run(async () => {
      const g = groups.find((g) => g.id === id)!;
      if (g.joined || g.pending || g.members.length >= g.cap) return;
      if (db) {
        await result(
          db.from(g.approval ? "requests" : "members").insert({ group_id: id }),
        );
        await refresh();
      } else
        change({
          groups: groups.map((x) =>
            x !== g
              ? x
              : g.approval
                ? { ...g, pending: true, requestedAt: Date.now() }
                : { ...g, joined: true, members: [...g.members, me.name] },
          ),
          convs: g.approval ? convs : [groupChat(g), ...convs],
        });
      flash(
        g.approval
          ? "Solicitud enviada al organizador"
          : "¡Te uniste! Ya está en tu Agenda",
      );
    });
  // Aceptación simulada persistente. Las solicitudes de Supabase siempre requieren al organizador.
  useEffect(() => {
    if (!demo || screen !== "app") return;
    const next = groups
      .filter((g) => g.pending && g.requestedAt)
      .sort((a, b) => a.requestedAt! - b.requestedAt!)[0];
    if (!next) return;
    const t = window.setTimeout(
      () => {
        const accepted = next.members.length < next.cap;
        setFeed((f) => ({
          ...f,
          groups: f.groups.map((g) =>
            g.id === next.id
              ? {
                  ...g,
                  joined: accepted,
                  pending: false,
                  requestedAt: undefined,
                  members: accepted ? [...g.members, me.name] : g.members,
                }
              : g,
          ),
          convs: accepted
            ? [
                {
                  ...groupChat(next),
                  unread: 1,
                  msgs: [
                    {
                      me: false,
                      who: next.members[0],
                      text:
                        "Aceptamos tu solicitud. ¡Nos vemos en " +
                        next.place +
                        "!",
                    },
                  ],
                },
                ...f.convs,
              ]
            : f.convs,
        }));
        flash(
          accepted
            ? "Solicitud aceptada · " + next.title
            : "Se llenó el grupo.",
        );
      },
      Math.max(0, next.requestedAt! + 6000 - Date.now()),
    );
    return () => clearTimeout(t);
  }, [groups, me.name, screen]);
  const createGroup = (g: Group, done: () => void) =>
    run(async () => {
      if (db) {
        await result(
          db.from("groups").insert({
            id: g.id,
            title: g.title,
            description: g.desc,
            category: g.cat,
            place: g.place,
            campus: g.campus,
            event_date: dates[g.day],
            event_time: g.time,
            capacity: g.cap,
            approval: g.approval,
          }),
        );
        await refresh();
      } else
        change({
          groups: [{ ...g, owned: true, members: [me.name] }, ...groups],
          convs: [groupChat(g), ...convs],
        });
      done();
      flash("¡Grupo creado!");
    });
  const leave = (g: Group) =>
    run(async () => {
      if (g.owned && !confirm("¿Eliminar el grupo y sus mensajes?")) return;
      if (db) {
        await result(
          g.owned
            ? db.from("groups").delete().eq("id", g.id)
            : db
                .from("members")
                .delete()
                .eq("group_id", g.id)
                .eq("user_id", uid),
        );
        await refresh();
      } else
        change({
          groups: g.owned
            ? groups.filter((x) => x !== g)
            : groups.map((x) =>
                x === g
                  ? { ...g, joined: false, members: g.members.slice(0, -1) }
                  : x,
              ),
          convs: convs.filter((c) => c.id !== "g" + g.id),
        });
    });
  const decide = (g: Group, id: string, approve: boolean) =>
    run(async () => {
      if (!db) {
        const r = g.requests?.find((r) => r.id === id);
        if (!r || (approve && g.members.length >= g.cap)) return;
        change({
          groups: groups.map((x) =>
            x !== g
              ? x
              : {
                  ...g,
                  requests: g.requests?.filter((u) => u.id !== id),
                  members: approve ? [...g.members, r.name] : g.members,
                },
          ),
        });
        flash(approve ? r.name + " se unió al grupo" : "Solicitud rechazada");
        return;
      }
      await result(
        approve
          ? db.from("members").insert({ group_id: g.id, user_id: id })
          : db.from("requests").delete().eq("group_id", g.id).eq("user_id", id),
      );
      await refresh();
    });
  const vote = (p: Person, liked: boolean, onMatch: () => void) =>
    run(async () => {
      let match = p.mutual;
      if (db) {
        await result(db.from("votes").insert({ target: p.id, liked }));
        if (liked)
          match = (await result<string[]>(db.rpc("my_matches"))).includes(p.id);
        await refresh();
      } else {
        change({ passed: [...feed.passed, p.id] });
        if (liked && match)
          setConvs((cs) => [
            {
              id: "p" + p.id,
              name: p.name,
              group: false,
              color: p.color,
              msgs: [],
            },
            ...cs,
          ]);
      }
      if (liked) {
        if (match) onMatch();
        else flash("Solicitud enviada a " + p.name.split(" ")[0]);
      }
    });
  const repeat = () =>
    run(async () => {
      if (db) {
        await result(db.from("votes").delete().eq("liked", false));
        await refresh();
      } else
        change({
          passed: feed.passed.filter((id) =>
            convs.some((c) => c.id === "p" + id),
          ),
        });
    });
  const block = (target: string, label: string, reason?: string) =>
    run(async () => {
      if (db) {
        if (reason) await result(db.from("reports").insert({ target, reason }));
        await result(db.from("blocks").insert({ target, label }));
        await refresh();
      } else change({ blocked: [...blocked, { target, label }] });
    });
  const unblock = (target: string) =>
    run(async () => {
      if (db) {
        await result(db.from("blocks").delete().eq("target", target));
        await refresh();
      } else change({ blocked: blocked.filter((b) => b.target !== target) });
    });
  const send = (c: Conv, text: string) =>
    run(async () => {
      if (db) {
        await result(
          db.from("messages").insert({
            ...(c.group
              ? { group_id: c.id.slice(1) }
              : { recipient: c.id.slice(1) }),
            body: text,
          }),
        );
        await refresh();
      } else
        setConvs((cs) =>
          cs.map((x) =>
            x.id === c.id
              ? {
                  ...x,
                  msgs: [
                    ...x.msgs,
                    { me: true, text, id: crypto.randomUUID() },
                  ],
                }
              : x,
          ),
        );
    });
  // El simulador completa cada hilo una sola vez, incluso después de recargar.
  useEffect(() => {
    if (!demo || screen !== "app") return;
    const pending = convs.filter(
      (c) =>
        c.msgs.at(-1)?.me &&
        c.msgs.at(-1)?.id &&
        !blocked.some((b) => "p" + b.target === c.id),
    );
    if (!pending.length) return;
    const t = window.setTimeout(
      () =>
        setConvs((cs) =>
          cs.map((c) => {
            if (!pending.includes(c)) return c;
            const g = groups.find((g) => "g" + g.id === c.id);
            const p = feed.people.find((p) => "p" + p.id === c.id);
            if (g && g.members.length < 2)
              return {
                ...c,
                msgs: c.msgs.map((m, i) =>
                  i === c.msgs.length - 1 ? { ...m, id: undefined } : m,
                ),
              };
            const text = g
              ? "Nos vemos en " + g.place + " a las " + g.time + "."
              : /hola|buenas/i.test(c.msgs.at(-1)!.text)
                ? "¡Hola! ¿Tienes tiempo después de clases para repasar " +
                  (p?.subjects[0] ?? "Cálculo") +
                  "?"
                : [
                    "Me viene bien. ¿En la biblioteca?",
                    "¡Genial! Voy a llevar mis apuntes.",
                    "Perfecto, te escribo cuando llegue al campus.",
                  ][c.msgs.length % 3];
            return {
              ...c,
              unread: 1,
              msgs: [
                ...c.msgs,
                {
                  me: false,
                  text,
                  who: g?.members[0],
                  id: crypto.randomUUID(),
                },
              ],
            };
          }),
        ),
      1800,
    );
    return () => clearTimeout(t);
  }, [convs, blocked, groups, screen, feed.people]);
  const updateProfile = (m: Profile, p: Privacy, done?: () => void) =>
    run(async () => {
      await storeProfile(uid, m, p);
      if (demo && screen === "onb") setFeed(demoFeed(m.name));
      else if (demo && me.name !== m.name)
        change({
          groups: groups.map((g) =>
            g.joined
              ? {
                  ...g,
                  members: g.members.map((x) => (x === me.name ? m.name : x)),
                }
              : g,
          ),
        });
      setMe(m);
      setPrivacy(p);
      done?.();
    });
  const logout = async () => {
    if (db) await db.auth.signOut();
    else {
      localStorage.removeItem(demoKey);
      location.assign(home);
    }
  };
  const requestCode = (address: string) =>
    run(async () => {
      if (db) {
        const { error } = await db.auth.signInWithOtp({
          email: address,
          options: { emailRedirectTo: new URL(home, location.origin).href },
        });
        if (error) throw error;
      } else if (!demo) {
        location.assign(home + "?demo=1");
        return;
      }
      setEmail(address);
      setScreen("code");
      flash(
        demo
          ? "Código de demostración: 482915"
          : "Revisa tu correo institucional.",
      );
    });
  const verify = (token: string) =>
    run(async () => {
      if (db) {
        const { error } = await db.auth.verifyOtp({
          email,
          token,
          type: "email",
        });
        if (error) flash("Código inválido o vencido.");
      } else if (demo && token === "482915") setScreen("verified");
      else flash("El código de demostración es 482915.");
    });
  const ctx = {
    me,
    groups,
    notif,
    setNotif,
    joinGroup,
    convs,
    setConvs,
    flash,
    setTab,
    offline,
    blocked,
    createGroup,
    decide,
    leave,
    people: feed.people,
    passed: feed.passed,
    vote,
    repeat,
    block,
    unblock,
    send,
    updateProfile,
  };
  return (
    <div
      className={`stage view-${screen} grid min-h-dvh place-items-center ${dark ? "dark" : ""}`}
    >
      <div className="shell relative mx-auto h-dvh w-full max-w-[440px] overflow-hidden bg-[#F6F8FC] dark:bg-slate-950 font-sans">
        {/* Zona segura iPhone Pro Max (440x956): Dynamic Island arriba, indicador de inicio abajo */}
        <div className="absolute inset-0 pt-[env(safe-area-inset-top)]">
          {screen === "splash" && (
            <Splash
              go={() =>
                !demo && !configured
                  ? location.assign(home + "?demo=1")
                  : setScreen("email")
              }
            />
          )}
          {screen === "email" && (
            <EmailScreen back={() => setScreen("splash")} go={requestCode} />
          )}
          {screen === "code" && (
            <CodeScreen
              back={() => setScreen("email")}
              go={verify}
              resend={() => requestCode(email)}
            />
          )}
          {screen === "verified" && <Verified go={() => setScreen("onb")} />}
          {screen === "onb" && (
            <Onboarding
              me={me}
              setMe={setMe}
              privacy={privacy}
              setPrivacy={setPrivacy}
              done={() =>
                updateProfile(me, privacy, () => {
                  setScreen("app");
                  setTab("discover");
                })
              }
            />
          )}
          {screen === "app" && (
            <div className="app-frame flex h-full flex-col">
              {offline && (
                <div className="flex items-center gap-2 bg-coral px-4 py-2 text-xs font-medium text-white">
                  <I n="wifi" s={16} /> Sin conexión. Mostrando contenido
                  guardado.
                </div>
              )}
              <div
                className="app-body relative flex-1 overflow-hidden"
                key={tab}
              >
                {tab === "discover" && <Discover {...ctx} />}
                {tab === "groups" && <Groups {...ctx} />}
                {tab === "agenda" && <Agenda {...ctx} />}
                {tab === "chats" && <Chats {...ctx} />}
                {tab === "profile" && (
                  <Profile
                    {...ctx}
                    dark={dark}
                    setDark={setDark}
                    setOffline={setOffline}
                    privacy={privacy}
                    setPrivacy={(p: Privacy) => updateProfile(me, p)}
                    logout={logout}
                  />
                )}
              </div>
              <nav className="flex h-[calc(68px+env(safe-area-inset-bottom))] items-start justify-around border-t border-slate-200 bg-white px-1 pt-2 dark:border-slate-800 dark:bg-slate-900">
                <div className="nav-logo">
                  <Logo size={38} />
                  PoliLink
                </div>
                {(
                  [
                    ["discover", "compass", "Descubrir"],
                    ["groups", "users", "Grupos"],
                    ["agenda", "cal", "Agenda"],
                    ["chats", "chat", "Chats"],
                    ["profile", "user", "Perfil"],
                  ] as const
                ).map(([k, ic, l]) => (
                  <button
                    key={k}
                    aria-current={tab === k ? "page" : undefined}
                    onClick={() => {
                      tap();
                      setTab(k);
                    }}
                    className={`relative flex min-h-12 w-16 flex-col items-center gap-0.5 text-[11px] font-medium transition ${tab === k ? "text-coral" : "text-slate-500 dark:text-slate-400"}`}
                  >
                    <span
                      className={`grid h-8 w-12 place-items-center rounded-full transition ${tab === k ? "bg-coral/12" : ""}`}
                    >
                      <I n={ic} />
                    </span>
                    {l}
                    {k === "chats" &&
                      convs.some(
                        (c) =>
                          (notif.mensajes && c.unread) ||
                          (notif.conexiones &&
                            !c.group &&
                            !c.msgs.length &&
                            !c.read),
                      ) && (
                        <span className="absolute top-0 right-3 size-2.5 rounded-full bg-coral" />
                      )}
                  </button>
                ))}
              </nav>
            </div>
          )}
          {busy && (
            <div
              className="absolute inset-0 z-50 cursor-wait"
              aria-label="Procesando"
            />
          )}
          {toast && (
            <div className="fade-up pointer-events-none absolute bottom-24 left-1/2 z-50 -translate-x-1/2 w-[90%] text-center rounded-2xl bg-navy px-4 py-2.5 text-sm text-white shadow-lg">
              {toast}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
type Action = Promise<boolean>;
type Ctx = Feed & {
  me: Profile;
  offline: boolean;
  flash: (message: string) => void;
  setTab: (t: Tab) => void;
  joinGroup: (id: string) => Action;
  createGroup: (g: Group, done: () => void) => Action;
  leave: (g: Group) => Action;
  decide: (g: Group, id: string, approve: boolean) => Action;
  setConvs: (update: (cs: Conv[]) => Conv[]) => void;
  send: (c: Conv, text: string) => Action;
  vote: (p: Person, liked: boolean, onMatch: () => void) => Action;
  repeat: () => Action;
  block: (id: string, label: string, reason?: string) => Action;
  unblock: (id: string) => Action;
  updateProfile: (m: Profile, p: Privacy, done?: () => void) => Action;
  notif: Alerts;
  setNotif: (n: Alerts) => void;
};
type Alerts = { conexiones: boolean; grupos: boolean; mensajes: boolean };
type Setup = {
  me: Profile;
  setMe: React.Dispatch<React.SetStateAction<Profile>>;
  privacy: Privacy;
  setPrivacy: (p: Privacy) => void;
  done: () => void;
};
type Preferences = Ctx & {
  dark: boolean;
  setDark: (v: boolean) => void;
  setOffline: (v: boolean) => void;
  privacy: Privacy;
  setPrivacy: (p: Privacy) => void;
  logout: () => void;
};

/* ---------- Auth ---------- */
type InstallPrompt = Event & { prompt: () => Promise<void> };
function Splash({ go }: { go: () => void }) {
  const [help, setHelp] = useState(false);
  const [install, setInstall] = useState<InstallPrompt | null>(null);
  useBack(help, 2, () => setHelp(false));
  useEffect(() => {
    const capture = (e: Event) => {
      e.preventDefault();
      setInstall(e as InstallPrompt);
    };
    window.addEventListener("beforeinstallprompt", capture);
    return () => window.removeEventListener("beforeinstallprompt", capture);
  }, []);
  const standalone =
    native || window.matchMedia("(display-mode: standalone)").matches;
  return (
    <div className="welcome">
      <header className="landing-brand">
        <div>
          <Logo size={44} />
          PoliLink
        </div>
        {!standalone && (
          <button
            className="install"
            onClick={() => {
              if (install) {
                void install.prompt();
                setInstall(null);
              } else setHelp(true);
            }}
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M12 3v12m-5-5 5 5 5-5M4 16v4h16v-4" />
            </svg>
            Instalar app
          </button>
        )}
      </header>
      <div className="landing-art">
        <Campus />
      </div>
      <section className="intro">
        <h1>
          Tu comunidad
          <br />
          en la Poli<span>.</span>
        </h1>
        <p>
          Conoce estudiantes, encuentra grupos de estudio y organiza planes en
          el campus.
        </p>
        <div className="entry-actions">
          {(configured || demo) && (
            <Btn onClick={go}>
              <I n="mail" s={20} />
              {demo
                ? "Ingresar a la demo"
                : "Ingresar con correo institucional"}
            </Btn>
          )}
          <a
            className="try"
            href={preview}
            onClick={(e) => {
              if (demo) {
                e.preventDefault();
                location.assign(preview);
              }
            }}
          >
            <I n="compass" s={20} />
            Explorar demo
          </a>
          {!configured && !demo && (
            <a href={home + "?demo=1"} className="guided">
              Probar registro paso a paso
            </a>
          )}
        </div>
        <small>
          <I n="shield" s={17} /> Escuela Politécnica Nacional
        </small>
      </section>
      {help && (
        <Sheet onClose={() => setHelp(false)}>
          <h2 className="text-xl font-semibold mb-4 text-navy dark:text-white">
            Instalar PoliLink
          </h2>
          <div className="space-y-4 text-sm text-slate-600 dark:text-slate-200">
            <p>
              En Chrome para Android, abre el menú ⋮ y elige{" "}
              <b>Añadir a pantalla de inicio</b>. Luego pulsa <b>Instalar</b>.
            </p>
            <p>
              En iPhone, abre esta página en Safari y selecciona{" "}
              <b>Compartir → Añadir a pantalla de inicio</b>.
            </p>
            <p>
              En el ordenador, busca el icono de instalación en la barra de
              direcciones de Chrome o Edge.
            </p>
            <Btn c="w-full" onClick={() => setHelp(false)}>
              Entendido
            </Btn>
          </div>
        </Sheet>
      )}
    </div>
  );
}
function EmailScreen({
  back,
  go,
}: {
  back: () => void;
  go: (email: string) => void;
}) {
  const [v, setV] = useState("");
  const [touched, setTouched] = useState(false);
  const ok = /^[a-z0-9._-]+@epn\.edu\.ec$/i.test(v.trim());
  return (
    <div className="flex h-full flex-col overflow-auto px-6 pb-10">
      <Top title="" onBack={back} />
      <h2 className="text-2xl font-bold text-navy dark:text-white">
        Tu correo de la Poli
      </h2>
      <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
        Solo estudiantes con correo @epn.edu.ec pueden entrar. Así la comunidad
        es segura.
      </p>
      <label className="mt-8 text-sm font-medium text-slate-700 dark:text-slate-200">
        Correo institucional
      </label>
      <input
        value={v}
        onChange={(e) => setV(e.target.value)}
        onBlur={() => setTouched(true)}
        placeholder="nombre.apellido@epn.edu.ec"
        className={`mt-2 h-14 rounded-2xl border-2 bg-white px-4 text-base outline-none dark:bg-slate-900 dark:text-white ${touched && v && !ok ? "border-coral" : ok ? "border-emerald-500" : "border-slate-200 dark:border-slate-700"} focus:border-navy`}
      />
      <div className="min-h-12">
        {touched && v && !ok && (
          <p className="mt-2 text-sm text-coral">
            Usa tu correo institucional que termina en @epn.edu.ec
          </p>
        )}
        {ok && (
          <p className="mt-2 flex items-center gap-1 text-sm text-emerald-600">
            <I n="check" s={16} /> Dominio verificado
          </p>
        )}
      </div>
      {demo && (
        <button
          onClick={() => {
            setV("andrea.morales@epn.edu.ec");
            setTouched(true);
          }}
          className="mt-3 self-start text-sm font-medium text-navy underline dark:text-sun"
        >
          Usar correo de ejemplo
        </button>
      )}
      <Btn
        onClick={() => go(v.trim().toLowerCase())}
        disabled={!ok}
        c="mt-auto w-full"
      >
        Enviar código
      </Btn>
    </div>
  );
}
function CodeScreen({
  back,
  go,
  resend,
}: {
  back: () => void;
  go: (token: string) => void;
  resend: () => void;
}) {
  const [token, setToken] = useState("");
  const [wait, setWait] = useState(60);
  useEffect(() => {
    if (wait) {
      const t = setTimeout(() => setWait(wait - 1), 1000);
      return () => clearTimeout(t);
    }
  }, [wait]);
  return (
    <div className="flex h-full flex-col px-6 pb-10 text-navy dark:text-white">
      <Top title="" onBack={back} />
      <h2 className="text-2xl font-bold">Revisa tu correo</h2>
      <p className="mt-1 text-sm text-slate-500">
        {demo
          ? "Usa el código de prueba 482915."
          : "Abre el enlace de acceso que recibiste o ingresa el código si tu correo lo incluye."}
      </p>
      <input
        aria-label="Código de verificación"
        autoComplete="one-time-code"
        inputMode="numeric"
        maxLength={10}
        value={token}
        onChange={(e) => setToken(e.target.value.replace(/\D/g, ""))}
        className="mt-8 h-14 rounded-2xl border-2 border-slate-200 bg-white text-center text-xl tracking-[.45em] text-navy"
      />
      {demo && (
        <button
          className="mt-4 text-sm underline"
          onClick={() => setToken("482915")}
        >
          Autocompletar código
        </button>
      )}
      <Btn c="mt-6" disabled={token.length < 6} onClick={() => go(token)}>
        Verificar código
      </Btn>
      <button
        className="mt-auto text-sm font-semibold text-coral"
        disabled={wait > 0}
        onClick={() => {
          resend();
          setWait(60);
        }}
      >
        Reenviar {wait ? "en " + wait + " s" : ""}
      </button>
    </div>
  );
}
function Verified({ go }: { go: () => void }) {
  return (
    <div className="flex h-full flex-col overflow-auto items-center px-6 pb-10 text-center">
      <div className="pop mt-[15vh] grid size-28 place-items-center rounded-full bg-emerald-500 text-white shadow-xl">
        <I n="check" s={56} />
      </div>
      <h2 className="mt-6 text-2xl font-bold text-navy dark:text-white">
        ¡Cuenta verificada!
      </h2>
      <p className="mt-2 text-slate-500 dark:text-slate-400">
        Bienvenid@ a la comunidad politécnica. Armemos tu perfil en 4 pasos
        rápidos.
      </p>
      <Btn onClick={go} c="mt-auto w-full">
        Crear mi perfil
      </Btn>
    </div>
  );
}

/* ---------- Onboarding ---------- */
function Onboarding({ me, setMe, privacy, setPrivacy, done }: Setup) {
  const [step, setStep] = useState(0);
  useBack(step > 0, 4, () => setStep(step - 1));
  const [q, setQ] = useState("");
  const tog = (k: "subjects" | "interests" | "slots" | "looking", v: string) =>
    setMe((m) => ({
      ...m,
      [k]: m[k].includes(v)
        ? m[k].filter((x: string) => x !== v)
        : [...m[k], v],
    }));
  const titles = [
    "Cuéntanos de ti",
    "¿Qué materias llevas?",
    "¿Qué te gusta?",
    "Tu tiempo y lo que buscas",
  ];
  const valid = [
    me.name.trim().length > 1,
    me.subjects.length > 0,
    me.interests.length >= 3,
    me.looking.length > 0,
  ][step];
  return (
    <div className="flex h-full flex-col">
      <div className="px-6 pt-2">
        <div className="flex items-center gap-2">
          <button
            aria-label="Volver"
            disabled={step === 0}
            onClick={() => setStep(step - 1)}
            className="grid size-12 -ml-3 place-items-center text-navy disabled:opacity-0 dark:text-white"
          >
            <I n="back" />
          </button>
          <div className="flex flex-1 gap-1.5">
            {[0, 1, 2, 3].map((i) => (
              <div
                key={i}
                className={`h-2 flex-1 rounded-full transition-all ${i <= step ? "bg-coral" : "bg-slate-200 dark:bg-slate-800"}`}
              />
            ))}
          </div>
          <span className="w-10 text-right text-xs font-medium text-slate-500">
            {step + 1}/4
          </span>
        </div>
        <h2 className="mt-4 text-2xl font-bold text-navy dark:text-white">
          {titles[step]}
        </h2>
      </div>
      <div
        key={step}
        className="fade-up flex-1 overflow-y-auto no-sb px-6 py-4"
      >
        {step === 0 && (
          <>
            <label
              tabIndex={0}
              className="mx-auto mb-5 flex flex-col items-center gap-2"
            >
              {me.photo ? (
                <Avatar
                  photo={me.photo}
                  name={me.name || "Andrea Morales"}
                  color="#E4572E"
                  size={96}
                />
              ) : (
                <div className="grid size-24 place-items-center rounded-full border-2 border-dashed border-slate-300 text-slate-400">
                  <I n="camera" s={32} />
                </div>
              )}
              <span className="text-sm font-medium text-navy dark:text-sun">
                {me.photo ? "Cambiar foto" : "Agregar foto"}
              </span>
              <input
                type="file"
                className="sr-only"
                accept="image/png,image/jpeg,image/webp"
                onChange={async (e) => {
                  const file = e.target.files?.[0];
                  if (file)
                    try {
                      setMe({ ...me, photo: await readPhoto(file) });
                    } catch {
                      alert("Usa una imagen JPG, PNG o WebP de hasta 10 MB.");
                    }
                }}
              />
            </label>
            <label className="text-sm font-medium text-slate-700 dark:text-slate-200">
              Nombre
            </label>
            <input
              maxLength={60}
              value={me.name}
              onChange={(e) => setMe({ ...me, name: e.target.value })}
              placeholder="Ej. Andrea Morales"
              className="mt-2 mb-5 h-14 w-full rounded-2xl border-2 border-slate-200 bg-white px-4 outline-none focus:border-navy dark:border-slate-700 dark:bg-slate-900 dark:text-white"
            />
            <label className="text-sm font-medium text-slate-700 dark:text-slate-200">
              Carrera
            </label>
            <div className="mt-2 mb-5 flex flex-wrap gap-2">
              {CAREERS.map((c) => (
                <Chip
                  key={c}
                  label={c}
                  on={me.career === c}
                  onClick={() => setMe({ ...me, career: c })}
                />
              ))}
            </div>
            <label className="text-sm font-medium text-slate-700 dark:text-slate-200">
              Semestre
            </label>
            <div className="mt-2 flex gap-2 overflow-x-auto no-sb">
              {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((s) => (
                <button
                  key={s}
                  onClick={() => setMe({ ...me, sem: s })}
                  className={`size-12 shrink-0 rounded-2xl font-semibold ${me.sem === s ? "bg-navy text-white dark:bg-sun dark:text-navy" : "bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-200"}`}
                >
                  {s}
                </button>
              ))}
            </div>
          </>
        )}
        {step === 1 && (
          <>
            <div className="mb-4 flex h-12 items-center gap-2 rounded-2xl bg-white px-4 text-slate-400 shadow-sm dark:bg-slate-900">
              <I n="search" s={18} />
              <input
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="Buscar materia"
                className="min-w-0 flex-1 bg-transparent text-slate-800 outline-none dark:text-white"
              />
            </div>
            <div className="flex flex-wrap gap-2">
              {SUBJECTS.filter((s) =>
                s.toLowerCase().includes(q.toLowerCase()),
              ).map((s) => (
                <Chip
                  key={s}
                  label={s}
                  on={me.subjects.includes(s)}
                  onClick={() => tog("subjects", s)}
                />
              ))}
            </div>
            {SUBJECTS.every(
              (s) => !s.toLowerCase().includes(q.toLowerCase()),
            ) && (
              <p className="mt-4 text-sm text-slate-500">
                Sin resultados para "{q}".
              </p>
            )}
          </>
        )}
        {step === 2 && (
          <>
            <p className="mb-4 text-sm text-slate-500 dark:text-slate-400">
              Elige al menos 3. Te ayudaremos a encontrar gente afín.
            </p>
            <div className="flex flex-wrap gap-2">
              {INTERESTS.map((s) => (
                <Chip
                  key={s}
                  label={s}
                  on={me.interests.includes(s)}
                  onClick={() => tog("interests", s)}
                />
              ))}
            </div>
          </>
        )}
        {step === 3 && (
          <>
            <p className="mb-2 text-sm font-medium text-slate-700 dark:text-slate-200">
              Disponibilidad semanal
            </p>
            <div className="grid grid-cols-[64px_repeat(5,1fr)] gap-1.5 text-center text-[11px] text-slate-500">
              <span />
              {WEEK.slice(0, 5).map((d) => (
                <span key={d} className="font-medium">
                  {d}
                </span>
              ))}
              {["Mañana", "Mediodía", "Tarde", "Noche"].map((t) => (
                <Fragment key={t}>
                  <span className="self-center text-left">{t}</span>
                  {WEEK.slice(0, 5).map((d) => {
                    const k = `${d}-${t}`;
                    const on = me.slots.includes(k);
                    return (
                      <button
                        key={k}
                        aria-label={k}
                        onClick={() => tog("slots", k)}
                        className={`h-10 rounded-xl transition ${on ? "bg-coral" : "bg-slate-100 dark:bg-slate-800"}`}
                      />
                    );
                  })}
                </Fragment>
              ))}
            </div>
            <p className="mt-6 mb-2 text-sm font-medium text-slate-700 dark:text-slate-200">
              ¿Qué buscas?
            </p>
            <div className="grid grid-cols-3 gap-2">
              {[
                ["Amistad", "users"],
                ["Estudio", "book"],
                ["Actividades", "spark"],
              ].map(([l, ic]) => {
                const on = me.looking.includes(l);
                return (
                  <button
                    key={l}
                    onClick={() => tog("looking", l)}
                    className={`flex min-h-20 flex-col items-center justify-center gap-1 rounded-2xl border-2 text-sm font-medium ${on ? "border-coral bg-coral/10 text-coral" : "border-slate-200 text-slate-600 dark:border-slate-700 dark:text-slate-300"}`}
                  >
                    <I n={ic} />
                    {l}
                  </button>
                );
              })}
            </div>
            <p className="mt-6 text-sm font-medium text-slate-700 dark:text-slate-200">
              Privacidad
            </p>
            <Toggle
              label="Mostrar mi horario"
              sub="Solo coincidencias de horario hasta conectar"
              on={privacy.horario}
              onChange={() =>
                setPrivacy({ ...privacy, horario: !privacy.horario })
              }
            />
            <Toggle
              label="Aparecer en Descubrir"
              on={privacy.visible}
              onChange={() =>
                setPrivacy({ ...privacy, visible: !privacy.visible })
              }
            />
          </>
        )}
      </div>
      <div className="px-6 pb-8 pt-2">
        <Btn
          disabled={!valid}
          c="w-full"
          onClick={() => (step < 3 ? setStep(step + 1) : done())}
        >
          {step < 3 ? "Continuar" : "¡Listo, a descubrir!"}
        </Btn>
      </div>
    </div>
  );
}

/* ---------- Descubrir ---------- */
function Discover({
  setTab,
  offline,
  blocked,
  people,
  passed,
  vote,
  repeat,
  block,
  me,
  flash,
}: Ctx) {
  const ME_INT: string[] = me.interests,
    ME_SUB: string[] = me.subjects;
  const [mode, setMode] = useState<"amistad" | "estudio">("amistad");

  const [filters, setFilters] = useState<{
    career: string[];
    subject: string[];
    interest: string[];
    slot: string[];
  }>({ career: [], subject: [], interest: [], slot: [] });
  const [sheet, setSheet] = useState(false);
  const [match, setMatch] = useState<Person | null>(null);
  const [view, setView] = useState<Person | null>(null);
  const [report, setReport] = useState<Person | null>(null);
  const [dx, setDx] = useState(0);
  const start = useRef<number | null>(null);

  const filtered = useMemo(
    () =>
      (people as Person[]).filter(
        (p) =>
          (p.mode.includes(mode) ||
            (p.mode.includes("actividades") && mode === "amistad")) &&
          !blocked.some((b: Block) => b.target === p.id) &&
          (!filters.career.length || filters.career.includes(p.career)) &&
          (!filters.subject.length ||
            p.subjects.some((s) => filters.subject.includes(s))) &&
          (!filters.interest.length ||
            p.interests.some((s) => filters.interest.includes(s))) &&
          (!filters.slot.length ||
            p.slots.some((s) => filters.slot.some((f) => s.startsWith(f)))),
      ),
    [mode, filters, blocked, people],
  );
  useBack(!!(sheet || match || view || report), 3, () => {
    if (report) setReport(null);
    else if (view) setView(null);
    else if (match) setMatch(null);
    else setSheet(false);
  });
  const deck = filtered.filter((p) => !passed.includes(p.id));
  const top = deck[0];
  const nFilters = Object.values(filters).flat().length;

  useEffect(() => {
    const handle = (event: KeyboardEvent) => {
      if (
        !top ||
        sheet ||
        match ||
        report ||
        view ||
        offline ||
        event.repeat ||
        event.altKey ||
        event.ctrlKey ||
        event.metaKey
      )
        return;
      if (event.key === "ArrowLeft" || event.key === "ArrowRight")
        act(top, event.key === "ArrowRight");
    };
    window.addEventListener("keydown", handle);
    return () => window.removeEventListener("keydown", handle);
  });
  const act = (p: Person, connect: boolean) => {
    tap();
    setDx(connect ? 500 : -500);
    vote(p, connect, () => setMatch(p)).finally(() => {
      setDx(0);
      setView(null);
    });
  };
  const openChat = (p: Person) => {
    sessionStorage.setItem("openChat", `p${p.id}`);
    setTab("chats");
  };

  return (
    <div className="discover flex h-full flex-col">
      <div className="flex items-center justify-between px-5 pt-2">
        <div>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Hola, {me.name.split(" ")[0]} 👋{" "}
            {demo && <span className="demo-tag">Demo</span>}
          </p>
          <h1 className="text-xl font-bold text-navy dark:text-white">
            Descubrir
          </h1>
        </div>
        <button
          onClick={() => setSheet(true)}
          aria-label="Filtros"
          className="relative grid size-12 place-items-center rounded-2xl bg-white text-navy shadow-sm dark:bg-slate-900 dark:text-white"
        >
          <I n="filter" />
          {nFilters > 0 && (
            <span className="absolute -top-1 -right-1 grid size-5 place-items-center rounded-full bg-coral text-[10px] text-white">
              {nFilters}
            </span>
          )}
        </button>
      </div>
      <div className="mx-5 mt-3 grid grid-cols-2 rounded-2xl bg-slate-200/70 p-1 dark:bg-slate-800">
        {(["amistad", "estudio"] as const).map((m) => (
          <button
            key={m}
            onClick={() => setMode(m)}
            className={`flex min-h-11 items-center justify-center gap-2 rounded-xl text-sm font-semibold transition ${mode === m ? "bg-white text-navy shadow dark:bg-slate-950 dark:text-white" : "text-slate-500"}`}
          >
            <I n={m === "amistad" ? "users" : "book"} s={18} />
            {m === "amistad" ? "Amistad" : "Estudio"}
          </button>
        ))}
      </div>
      <div className="relative flex-1 px-5 pt-4">
        {offline ? (
          <Empty
            icon="wifi"
            title="Sin conexión"
            text="No podemos cargar nuevas personas. Revisa tu Wi-Fi o datos e inténtalo de nuevo."
            action={
              <Btn v="soft" onClick={() => flash("Aún sin conexión")}>
                Reintentar
              </Btn>
            }
          />
        ) : !filtered.length ? (
          <Empty
            icon="search"
            title="Sin resultados"
            text="Ningún perfil coincide con tus filtros. Prueba ampliarlos."
            action={
              <Btn
                v="soft"
                onClick={() =>
                  setFilters({
                    career: [],
                    subject: [],
                    interest: [],
                    slot: [],
                  })
                }
              >
                Limpiar filtros
              </Btn>
            }
          />
        ) : !top ? (
          <Empty
            icon="users"
            title="Aún no hay coincidencias"
            text="Ya viste a todos por hoy. Mientras tanto, únete a un grupo abierto y conoce gente en persona."
            action={
              <div className="flex gap-2">
                <Btn onClick={() => setTab("groups")}>Ver grupos abiertos</Btn>
                <Btn v="ghost" onClick={repeat}>
                  Repetir
                </Btn>
              </div>
            }
          />
        ) : (
          <>
            {deck[1] && (
              <div className="absolute inset-x-8 top-6 bottom-28 rounded-3xl bg-white shadow dark:bg-slate-900" />
            )}
            <div
              key={top.id}
              onPointerDown={(e) => {
                start.current = e.clientX;
                (e.target as HTMLElement).setPointerCapture?.(e.pointerId);
              }}
              onPointerCancel={() => {
                start.current = null;
                setDx(0);
              }}
              onPointerMove={(e) =>
                start.current !== null && setDx(e.clientX - start.current)
              }
              onPointerUp={() => {
                const d = dx;
                start.current = null;
                if (d > 110) act(top, true);
                else if (d < -110) act(top, false);
                else setDx(0);
              }}
              className="student-card absolute inset-x-5 top-4 bottom-24 touch-pan-y select-none overflow-y-auto no-sb rounded-3xl bg-white shadow-xl dark:bg-slate-900"
              style={{
                transform: `translateX(${dx}px) rotate(${dx / 20}deg)`,
                transition:
                  start.current === null ? "transform .25s ease" : "none",
              }}
            >
              <div
                className="portrait-area relative h-[46%] min-h-[138px]"
                style={{
                  background: `linear-gradient(160deg, ${top.color}, #0B2A5B)`,
                }}
              >
                <div className="absolute inset-0 grid place-items-center">
                  <Avatar
                    photo={top.photo}
                    name={top.name}
                    color={top.color}
                    size={120}
                    ring
                  />
                </div>
                {demo && (
                  <div className="shared-count">
                    {top.interests.filter((i) => me.interests.includes(i))
                      .length +
                      top.subjects.filter((i) => me.subjects.includes(i))
                        .length}{" "}
                    en común
                  </div>
                )}
                {dx > 40 && (
                  <span className="absolute top-5 left-5 rounded-xl border-2 border-white px-3 py-1 font-bold text-white">
                    CONECTAR
                  </span>
                )}
                {dx < -40 && (
                  <span className="absolute top-5 right-5 rounded-xl border-2 border-white px-3 py-1 font-bold text-white">
                    PASAR
                  </span>
                )}
                <button
                  onClick={() => setReport(top)}
                  aria-label="Más opciones"
                  className="absolute top-3 right-3 grid size-12 place-items-center rounded-full text-white"
                >
                  <I n="more" />
                </button>
              </div>
              <div className="student-info space-y-3 p-4">
                <div>
                  <h2 className="text-xl font-bold text-navy dark:text-white">
                    {top.name}
                  </h2>
                  <p className="text-sm text-slate-500 dark:text-slate-400">
                    {top.career
                      ? `${top.career} · ${top.sem}.º semestre`
                      : "Estudiante EPN"}
                  </p>
                </div>
                <p className="bio text-slate-600 dark:text-slate-300">
                  {top.bio}
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {top.interests.map((i) => (
                    <span
                      key={i}
                      className={`rounded-full px-2.5 py-1 text-xs font-medium ${ME_INT.includes(i) ? "bg-sun/50 text-navy" : "bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300"}`}
                    >
                      {ME_INT.includes(i) && "★ "}
                      {i}
                    </span>
                  ))}
                </div>
                <div className="flex items-start gap-2 text-sm text-slate-700 dark:text-slate-200">
                  <I n="book" s={18} c="text-coral shrink-0 mt-0.5" />
                  <span>
                    {top.subjects.filter((s) => ME_SUB.includes(s)).length ? (
                      <>
                        Comparten:{" "}
                        <b>
                          {top.subjects
                            .filter((s) => ME_SUB.includes(s))
                            .join(", ")}
                        </b>
                      </>
                    ) : (
                      top.subjects.join(", ")
                    )}
                  </span>
                </div>
                <div className="flex items-start gap-2 text-sm text-slate-700 dark:text-slate-200">
                  <I n="clock" s={18} c="text-coral shrink-0 mt-0.5" />
                  <span>
                    {top.slots.length
                      ? "Libres juntos"
                      : "Sin horarios compartidos"}{" "}
                    <b>{top.slots.join(" · ")}</b>
                  </span>
                </div>
              </div>
            </div>
            <div className="swipe-actions absolute inset-x-0 bottom-5 flex items-center justify-center gap-5">
              <button
                onClick={() => act(top, false)}
                aria-label="Pasar"
                className="grid size-16 place-items-center rounded-full bg-white text-slate-500 shadow-lg transition active:scale-90 dark:bg-slate-800"
              >
                <I n="x" s={28} />
                <span className="desktop-label">Pasar</span>
              </button>
              <button
                onClick={() => setView(top)}
                aria-label="Ver perfil"
                className="grid size-12 place-items-center rounded-full bg-white text-navy shadow-lg active:scale-90 dark:bg-slate-800 dark:text-white"
              >
                <I n="eye" />
              </button>
              <button
                onClick={() => act(top, true)}
                aria-label="Conectar"
                className="grid size-16 place-items-center rounded-full bg-coral text-white shadow-lg shadow-coral/40 transition active:scale-90"
              >
                <I n="hand" s={28} />
                <span className="desktop-label">Conectar</span>
              </button>
            </div>
          </>
        )}
      </div>

      {sheet && (
        <Sheet onClose={() => setSheet(false)}>
          <h3 className="mb-3 text-lg font-semibold text-navy dark:text-white">
            Filtros
          </h3>
          {(
            [
              ["career", "Carrera", CAREERS],
              ["subject", "Materia", SUBJECTS],
              ["interest", "Intereses", INTERESTS],
              ["slot", "Disponibilidad", WEEK],
            ] as const
          ).map(([k, l, opts]) => (
            <div key={k} className="mb-4">
              <p className="mb-2 text-sm font-medium text-slate-600 dark:text-slate-300">
                {l}
              </p>
              <div className="flex flex-wrap gap-2">
                {opts.map((o) => (
                  <Chip
                    key={o}
                    label={o}
                    on={filters[k].includes(o)}
                    onClick={() =>
                      setFilters({
                        ...filters,
                        [k]: filters[k].includes(o)
                          ? filters[k].filter((x) => x !== o)
                          : [...filters[k], o],
                      })
                    }
                  />
                ))}
              </div>
            </div>
          ))}
          <div className="mt-2 flex gap-2">
            <Btn
              v="ghost"
              c="flex-1"
              onClick={() =>
                setFilters({ career: [], subject: [], interest: [], slot: [] })
              }
            >
              Limpiar
            </Btn>
            <Btn
              c="flex-1"
              onClick={() => {
                setSheet(false);
              }}
            >
              Ver {deck.length} perfiles
            </Btn>
          </div>
        </Sheet>
      )}
      {view && (
        <ProfileView
          me={me}
          p={view}
          close={() => setView(null)}
          connect={() => act(view, true)}
          report={() => setReport(view)}
        />
      )}
      {report && (
        <ReportFlow
          name={report.name}
          close={() => setReport(null)}
          onBlock={(r) => {
            setView(null);
            return block(report.id, report.name, r);
          }}
        />
      )}
      {match && (
        <div className="absolute inset-0 z-40 flex flex-col items-center justify-center overflow-hidden bg-navy/95 px-8 text-center">
          {Array.from({ length: 36 }).map((_, i) => (
            <span
              key={i}
              className="confetti"
              style={{
                left: `${(i * 37) % 100}%`,
                background: ["#FFC857", "#E4572E", "#fff", "#7DD3FC"][i % 4],
                animationDelay: `${(i % 9) * 0.12}s`,
              }}
            />
          ))}
          <div className="pop flex items-center">
            <Avatar photo={me.photo} name="Tú" color="#E4572E" size={96} ring />
            <div className="-ml-5">
              <Avatar
                photo={match.photo}
                name={match.name}
                color={match.color}
                size={96}
                ring
              />
            </div>
          </div>
          <h2 className="pop mt-6 text-3xl font-bold text-white">
            ¡Conexión mutua!
          </h2>
          <p className="mt-2 text-white/80">
            Tú y {match.name.split(" ")[0]} quieren conectar. Tienen{" "}
            {match.interests.filter((i) => ME_INT.includes(i)).length} intereses
            en común.
          </p>
          <Btn
            v="coral"
            c="mt-8 w-full"
            onClick={() => {
              const m = match;
              setMatch(null);
              openChat(m);
            }}
          >
            <I n="send" s={18} /> Enviar mensaje
          </Btn>
          <button
            onClick={() => setMatch(null)}
            className="mt-3 min-h-12 font-medium text-white/80"
          >
            Seguir descubriendo
          </button>
        </div>
      )}
    </div>
  );
}
function ProfileView({
  me,
  p,
  close,
  connect,
  report,
}: {
  me: Profile;
  p: Person;
  close: () => void;
  connect: () => void;
  report: () => void;
}) {
  return (
    <div className="fade-up absolute inset-0 z-30 flex flex-col bg-[#F6F8FC] dark:bg-slate-950">
      <div
        className="relative h-56 shrink-0"
        style={{ background: `linear-gradient(160deg, ${p.color}, #0B2A5B)` }}
      >
        <button
          onClick={close}
          aria-label="Cerrar"
          className="absolute top-2 left-2 grid size-12 place-items-center text-white"
        >
          <I n="back" />
        </button>
        <button
          onClick={report}
          aria-label="Bloquear o reportar"
          className="absolute top-2 right-2 grid size-12 place-items-center text-white"
        >
          <I n="more" />
        </button>
        <div className="absolute -bottom-12 left-5">
          <Avatar
            photo={p.photo}
            name={p.name}
            color={p.color}
            size={104}
            ring
          />
        </div>
      </div>
      <div className="flex-1 space-y-5 overflow-y-auto no-sb px-5 pt-14 pb-28">
        <div>
          <h2 className="text-2xl font-bold text-navy dark:text-white">
            {p.name}
          </h2>
          <p className="text-slate-500 dark:text-slate-400">
            {p.career ? `${p.career} · ${p.sem}.º semestre` : "Estudiante EPN"}
          </p>
          <p className="mt-2 text-sm text-slate-700 dark:text-slate-200">
            {p.bio}
          </p>
        </div>
        <section>
          <h3 className="mb-2 text-sm font-semibold text-slate-600 dark:text-slate-300">
            Intereses
          </h3>
          <div className="flex flex-wrap gap-2">
            {p.interests.map((i) => (
              <Chip key={i} label={i} hl={me.interests.includes(i)} />
            ))}
          </div>
        </section>
        <section>
          <h3 className="mb-2 text-sm font-semibold text-slate-600 dark:text-slate-300">
            Materias
          </h3>
          <div className="flex flex-wrap gap-2">
            {p.subjects.map((i) => (
              <Chip key={i} label={i} hl={me.subjects.includes(i)} />
            ))}
          </div>
        </section>
        <section>
          <h3 className="mb-2 text-sm font-semibold text-slate-600 dark:text-slate-300">
            Horarios compatibles
          </h3>
          <div className="flex flex-wrap gap-2">
            {p.slots.map((i) => (
              <Chip key={i} label={i} />
            ))}
          </div>
        </section>
      </div>
      <div className="absolute inset-x-0 bottom-0 flex gap-2 bg-gradient-to-t from-[#F6F8FC] p-5 dark:from-slate-950">
        <Btn v="ghost" c="flex-1" onClick={close}>
          Volver
        </Btn>
        <Btn v="coral" c="flex-1" onClick={connect}>
          <I n="hand" s={18} /> Conectar
        </Btn>
      </div>
    </div>
  );
}
function ReportFlow({
  name,
  close,
  onBlock,
}: {
  name: string;
  close: () => void;
  onBlock: (reason?: string) => Promise<boolean>;
}) {
  const [step, setStep] = useState<"menu" | "reasons" | "done">("menu");
  const [reason, setReason] = useState("");
  const [kind, setKind] = useState<"block" | "report">("block");
  return (
    <Sheet onClose={close}>
      {step === "menu" && (
        <>
          <h3 className="mb-3 text-lg font-semibold text-navy dark:text-white">
            {name}
          </h3>
          <button
            onClick={async () => {
              setKind("block");
              if (await onBlock()) setStep("done");
            }}
            className="flex min-h-14 w-full items-center gap-3 rounded-2xl px-2 text-left font-medium text-slate-800 dark:text-slate-100"
          >
            <I n="ban" c="text-coral" /> Bloquear
          </button>
          <button
            onClick={() => {
              setKind("report");
              setStep("reasons");
            }}
            className="flex min-h-14 w-full items-center gap-3 rounded-2xl px-2 text-left font-medium text-slate-800 dark:text-slate-100"
          >
            <I n="flag" c="text-coral" /> Reportar
          </button>
          <Btn v="ghost" c="mt-3 w-full" onClick={close}>
            Cancelar
          </Btn>
        </>
      )}
      {step === "reasons" && (
        <>
          <h3 className="text-lg font-semibold text-navy dark:text-white">
            ¿Por qué lo reportas?
          </h3>
          <p className="mb-3 text-sm text-slate-500">
            Tu reporte es confidencial.
          </p>
          {[
            "Perfil falso o suplantación",
            "Acoso o mensajes inapropiados",
            "Contenido ofensivo",
            "Spam o ventas",
            "Lenguaje romántico no deseado",
            "Otro motivo",
          ].map((r) => (
            <button
              key={r}
              onClick={() => setReason(r)}
              className={`mb-2 flex min-h-12 w-full items-center justify-between rounded-2xl border-2 px-4 text-left text-sm font-medium ${reason === r ? "border-coral bg-coral/5 text-coral" : "border-slate-200 text-slate-700 dark:border-slate-700 dark:text-slate-200"}`}
            >
              {r}
              {reason === r && <I n="check" s={18} />}
            </button>
          ))}
          <Btn
            v="coral"
            c="mt-2 w-full"
            disabled={!reason}
            onClick={async () => {
              if (await onBlock(reason)) setStep("done");
            }}
          >
            Enviar reporte y bloquear
          </Btn>
        </>
      )}
      {step === "done" && (
        <div className="flex flex-col items-center py-4 text-center">
          <div className="pop mb-4 grid size-20 place-items-center rounded-full bg-emerald-500 text-white">
            <I n="shield" s={36} />
          </div>
          <h3 className="text-lg font-semibold text-navy dark:text-white">
            {kind === "report"
              ? "Gracias por cuidar la comunidad"
              : `Bloqueaste a ${name.split(" ")[0]}`}
          </h3>
          <p className="mt-1 mb-5 text-sm text-slate-500">
            {kind === "report"
              ? "Ya no verás este perfil."
              : "No podrá verte ni escribirte. Puedes deshacerlo en Perfil › Bloqueados."}
          </p>
          <Btn c="w-full" onClick={close}>
            Entendido
          </Btn>
        </div>
      )}
    </Sheet>
  );
}

/* ---------- Grupos ---------- */
function GroupCard({ g, onClick }: { g: Group; onClick: () => void }) {
  const left = g.cap - g.members.length;
  return (
    <button
      onClick={onClick}
      className="w-full rounded-3xl bg-white p-4 text-left shadow-sm transition active:scale-[.98] dark:bg-slate-900"
    >
      <div className="mb-2 flex items-center justify-between">
        <span className="rounded-full bg-navy/8 px-2.5 py-1 text-xs font-semibold text-navy dark:bg-white/10 dark:text-sun">
          {g.cat}
        </span>
        {g.owned && !!g.requests?.length ? (
          <span className="text-xs font-semibold text-coral">
            {g.requests.length} solicitudes
          </span>
        ) : g.pending ? (
          <span className="text-xs text-slate-500">Pendiente</span>
        ) : (
          g.joined && (
            <span className="flex items-center gap-1 text-xs font-semibold text-emerald-600">
              <I n="check" s={14} /> Unido
            </span>
          )
        )}
      </div>
      <h3 className="font-semibold leading-snug text-navy dark:text-white">
        {g.title}
      </h3>
      <div className="mt-2 space-y-1 text-sm text-slate-500 dark:text-slate-400">
        <p className="flex items-center gap-1.5">
          <I n="pin" s={16} />
          {g.place} · {g.campus ? "Campus" : "Fuera del campus"}
        </p>
        <p className="flex items-center gap-1.5">
          <I n="clock" s={16} />
          {formatDate(g.date ?? dates[g.day])} · {g.time}
        </p>
      </div>
      <div className="mt-3 flex items-center justify-between">
        <div className="flex">
          {g.members.slice(0, 4).map((m, i) => (
            <div key={i} className={i ? "-ml-2" : ""}>
              <Avatar name={m} size={30} ring />
            </div>
          ))}
          {g.members.length > 4 && (
            <span className="-ml-2 grid size-[30px] place-items-center rounded-full bg-slate-200 text-[10px] font-semibold text-slate-600 ring-2 ring-white dark:bg-slate-700 dark:text-slate-200 dark:ring-slate-900">
              +{g.members.length - 4}
            </span>
          )}
        </div>
        <span
          className={`text-xs font-semibold ${left <= 2 ? "text-coral" : "text-slate-600 dark:text-slate-300"}`}
        >
          {left > 0 ? `${left} cupos libres` : "Lleno"}
        </span>
      </div>
    </button>
  );
}
function Groups({
  groups,
  createGroup,
  joinGroup,
  offline,
  setTab,
  leave,
  decide,
}: Ctx) {
  const [q, setQ] = useState("");
  const [cat, setCat] = useState("Todos");
  const [open, setOpen] = useState<string | null>(null);
  const [create, setCreate] = useState(false);
  useBack(create || !!open, 2, () => {
    setCreate(false);
    setOpen(null);
  });
  const list = (groups as Group[]).filter(
    (g) =>
      (cat === "Todos" || g.cat === cat) &&
      [g.title, g.desc, g.place, ...g.members]
        .join(" ")
        .toLowerCase()
        .includes(q.toLowerCase()),
  );
  const g = (groups as Group[]).find((x) => x.id === open);
  return (
    <div className="flex h-full flex-col">
      <Top
        title="Grupos y actividades"
        right={
          <span className="text-xs text-slate-500">{list.length} grupos</span>
        }
      />
      <div className="px-5">
        <div className="flex h-12 items-center gap-2 rounded-2xl bg-white px-4 text-slate-400 shadow-sm dark:bg-slate-900">
          <I n="search" s={18} />
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Buscar grupos o actividades"
            className="min-w-0 flex-1 bg-transparent text-slate-800 outline-none dark:text-white"
          />
        </div>
      </div>
      <div className="flex gap-2 overflow-x-auto no-sb px-5 py-3">
        {CATS.map((c) => (
          <Chip key={c} label={c} on={cat === c} onClick={() => setCat(c)} />
        ))}
      </div>
      <div className="club-grid flex-1 overflow-y-auto no-sb px-5 pb-24">
        {offline ? (
          <Empty
            icon="wifi"
            title="Sin conexión"
            text="Conéctate para ver grupos nuevos."
          />
        ) : list.length ? (
          list.map((x) => (
            <GroupCard key={x.id} g={x} onClick={() => setOpen(x.id)} />
          ))
        ) : (
          <Empty
            icon="search"
            title="Sin resultados"
            text="No encontramos grupos con esa búsqueda. ¡Crea uno tú!"
            action={<Btn onClick={() => setCreate(true)}>Crear grupo</Btn>}
          />
        )}
      </div>
      <button
        onClick={() => setCreate(true)}
        className="absolute right-5 bottom-5 flex h-14 items-center gap-2 rounded-2xl bg-coral px-5 font-semibold text-white shadow-lg shadow-coral/40 active:scale-95"
      >
        <I n="plus" /> Crear grupo
      </button>
      {g && (
        <GroupDetail
          g={g}
          leave={() => leave(g)}
          decide={(id, approve) => decide(g, id, approve)}
          close={() => setOpen(null)}
          join={() => joinGroup(g.id)}
          chat={() => {
            sessionStorage.setItem("openChat", `g${g.id}`);
            setTab("chats");
          }}
          agenda={() => {
            sessionStorage.setItem("agendaDay", String(Math.max(0, g.day)));
            setTab("agenda");
          }}
        />
      )}
      {create && (
        <CreateGroup
          close={() => setCreate(false)}
          save={(ng) =>
            createGroup(ng, () => {
              setQ("");
              setCat("Todos");
              setCreate(false);
              setOpen(ng.id);
            })
          }
        />
      )}
    </div>
  );
}
function CampusMap({ place }: { place: string }) {
  return (
    <div className="relative overflow-hidden rounded-3xl bg-emerald-50 dark:bg-slate-800">
      <svg viewBox="0 0 340 150" className="w-full">
        <rect
          width="340"
          height="150"
          fill="currentColor"
          className="text-emerald-50 dark:text-slate-800"
        />
        <path
          d="M0 75h340M170 0v150M60 0l40 150"
          stroke="#cbd5e1"
          strokeWidth="10"
        />
        {[
          [20, 15, 60, 40, "Sistemas"],
          [200, 15, 70, 40, "Biblioteca"],
          [210, 95, 90, 40, "Cancha"],
          [20, 95, 70, 40, "Teatro"],
          [110, 15, 45, 40, "Química"],
        ].map(([x, y, w, h, l]) => (
          <g key={l as string}>
            <rect
              x={x as number}
              y={y as number}
              width={w as number}
              height={h as number}
              rx="8"
              fill="#0B2A5B"
              opacity=".15"
            />
            <text
              x={(x as number) + 6}
              y={(y as number) + 24}
              fontSize="10"
              fill="#0B2A5B"
              className="dark:fill-slate-300"
            >
              {l}
            </text>
          </g>
        ))}
      </svg>
      <div className="absolute top-[38%] left-[64%] flex -translate-x-1/2 -translate-y-full flex-col items-center">
        <span className="mb-1 rounded-lg bg-white px-2 py-0.5 text-[10px] font-semibold text-navy shadow">
          {place.split(",")[0]}
        </span>
        <span className="text-coral">
          <I n="pin" s={28} />
        </span>
      </div>
    </div>
  );
}
function GroupDetail({
  g,
  close,
  join,
  chat,
  agenda,
  leave,
  decide,
}: {
  leave: () => void;
  decide: (id: string, approve: boolean) => void;
  g: Group;
  close: () => void;
  join: () => void;
  chat: () => void;
  agenda: () => void;
}) {
  return (
    <div className="fade-up absolute inset-0 z-30 flex flex-col bg-[#F6F8FC] dark:bg-slate-950">
      <Top title={g.cat} onBack={close} />
      <div className="flex-1 space-y-5 overflow-y-auto no-sb px-5 pb-32">
        <div>
          <h2 className="text-2xl font-bold leading-tight text-navy dark:text-white">
            {g.title}
          </h2>
          <div className="mt-3 grid grid-cols-2 gap-2 text-sm">
            <div className="rounded-2xl bg-white p-3 dark:bg-slate-900">
              <p className="text-xs text-slate-500">Cuándo</p>
              <p className="font-semibold text-navy dark:text-white">
                {formatDate(g.date ?? dates[g.day])} · {g.time}
              </p>
            </div>
            <div className="rounded-2xl bg-white p-3 dark:bg-slate-900">
              <p className="text-xs text-slate-500">Cupos</p>
              <p className="font-semibold text-navy dark:text-white">
                {g.members.length}/{g.cap} ·{" "}
                {g.approval ? "Con aprobación" : "Abierto"}
              </p>
            </div>
          </div>
        </div>
        <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-200">
          {g.desc}
        </p>
        <section>
          <h3 className="mb-2 flex items-center gap-1.5 text-sm font-semibold text-slate-600 dark:text-slate-300">
            <I n="pin" s={16} />
            {g.place}
          </h3>
          {g.campus ? (
            <CampusMap place={g.place} />
          ) : (
            <div className="rounded-3xl bg-sun/30 p-4 text-sm text-navy dark:text-sun">
              Actividad fuera del campus. Punto de encuentro: entrada principal
              de la EPN, 30 min antes.
            </div>
          )}
        </section>
        <section>
          <h3 className="mb-2 text-sm font-semibold text-slate-600 dark:text-slate-300">
            Miembros ({g.members.length})
          </h3>
          <div className="space-y-2">
            {g.members.map((m, i) => (
              <div
                key={i}
                className="flex items-center gap-3 rounded-2xl bg-white p-2.5 dark:bg-slate-900"
              >
                <Avatar name={m} size={36} />
                <span className="text-sm font-medium text-slate-800 dark:text-slate-100">
                  {m}
                </span>
              </div>
            ))}
          </div>
        </section>
        {g.owned &&
          g.requests?.map((r) => (
            <div className="space-y-2 dark:text-white" key={r.id}>
              Solicitud de {r.name}
              <div className="flex gap-2">
                <Btn
                  disabled={g.members.length >= g.cap}
                  onClick={() => decide(r.id, true)}
                >
                  Aceptar
                </Btn>
                <Btn v="ghost" onClick={() => decide(r.id, false)}>
                  Rechazar
                </Btn>
              </div>
            </div>
          ))}
        {g.joined && (
          <button onClick={leave} className="text-sm font-semibold text-coral">
            {g.owned ? "Eliminar grupo" : "Salir del grupo"}
          </button>
        )}
      </div>
      <div className="absolute inset-x-0 bottom-0 flex gap-2 bg-gradient-to-t from-[#F6F8FC] via-[#F6F8FC] p-5 dark:from-slate-950 dark:via-slate-950">
        {g.joined ? (
          <>
            <Btn v="ghost" c="flex-1" onClick={agenda}>
              <I n="cal" s={18} /> Ver en Agenda
            </Btn>
            <Btn c="flex-1" onClick={chat}>
              <I n="chat" s={18} /> Chat grupal
            </Btn>
          </>
        ) : (
          <Btn
            v="coral"
            c="w-full"
            disabled={g.day < 0 || g.pending || g.members.length >= g.cap}
            onClick={join}
          >
            {g.day < 0
              ? "Actividad pasada"
              : g.pending
                ? "Solicitud pendiente"
                : g.approval
                  ? "Solicitar unirme"
                  : "Unirme"}
          </Btn>
        )}
      </div>
    </div>
  );
}
function CreateGroup({
  close,
  save,
}: {
  close: () => void;
  save: (g: Group) => void;
}) {
  const [f, setF] = useState({
    cat: "Estudio",
    title: "",
    desc: "",
    place: "Biblioteca Central",
    campus: true,
    day: 2,
    time: "15:00",
    cap: 6,
    approval: false,
  });
  const inp =
    "mt-1.5 h-12 w-full rounded-2xl border-2 border-slate-200 bg-white px-4 outline-none focus:border-navy dark:border-slate-700 dark:bg-slate-900 dark:text-white";
  return (
    <div className="fade-up absolute inset-0 z-30 flex flex-col bg-[#F6F8FC] dark:bg-slate-950">
      <Top title="Crear grupo" onBack={close} />
      <div className="flex-1 space-y-4 overflow-y-auto no-sb px-5 pb-28 text-sm font-medium text-slate-700 dark:text-slate-200">
        <div>
          Categoría
          <div className="mt-2 flex flex-wrap gap-2">
            {CATS.slice(1).map((c) => (
              <Chip
                key={c}
                label={c}
                on={f.cat === c}
                onClick={() => setF({ ...f, cat: c })}
              />
            ))}
          </div>
        </div>
        <label className="block">
          Nombre
          <input
            className={inp}
            maxLength={65}
            value={f.title}
            onChange={(e) => setF({ ...f, title: e.target.value })}
            placeholder="Ej. Repaso de Física II"
          />
        </label>
        <label className="block">
          Descripción
          <textarea
            className={inp + " h-20 py-3"}
            maxLength={320}
            value={f.desc}
            onChange={(e) => setF({ ...f, desc: e.target.value })}
            placeholder="¿Qué harán? ¿Qué deben traer?"
          />
        </label>
        <div>
          Lugar
          <div className="mt-2 flex flex-wrap gap-2">
            {[...SPOTS, "Fuera del campus"].map((s) => (
              <Chip
                key={s}
                label={s}
                on={f.place === s}
                onClick={() =>
                  setF({ ...f, place: s, campus: s !== "Fuera del campus" })
                }
              />
            ))}
          </div>
        </div>
        <div>
          Fecha
          <div className="mt-2 flex gap-1.5">
            {DAYS.map((d, i) => (
              <button
                key={d}
                onClick={() => setF({ ...f, day: i })}
                className={`flex h-14 flex-1 flex-col items-center justify-center rounded-2xl text-xs ${f.day === i ? "bg-navy text-white dark:bg-sun dark:text-navy" : "bg-white dark:bg-slate-900"}`}
              >
                {d}
                <b className="text-sm">{DATES[i]}</b>
              </button>
            ))}
          </div>
        </div>
        <div className="flex gap-3">
          <label className="flex-1">
            Hora
            <input
              type="time"
              className={inp}
              value={f.time}
              onChange={(e) => setF({ ...f, time: e.target.value })}
            />
          </label>
          <div className="flex-1">
            Cupo
            <div className="mt-1.5 flex h-12 items-center justify-between rounded-2xl border-2 border-slate-200 bg-white px-1 dark:border-slate-700 dark:bg-slate-900">
              <button
                className="size-10 text-lg"
                onClick={() => setF({ ...f, cap: Math.max(2, f.cap - 1) })}
              >
                −
              </button>
              <b>{f.cap}</b>
              <button
                className="size-10 text-lg"
                onClick={() => setF({ ...f, cap: Math.min(500, f.cap + 1) })}
              >
                +
              </button>
            </div>
          </div>
        </div>
        <div>
          Visibilidad
          <div className="mt-2 grid grid-cols-2 gap-2">
            {[
              ["Abierto", false],
              ["Con aprobación", true],
            ].map(([l, v]) => (
              <button
                key={l as string}
                onClick={() => setF({ ...f, approval: v as boolean })}
                className={`min-h-12 rounded-2xl border-2 ${f.approval === v ? "border-coral bg-coral/10 text-coral" : "border-slate-200 dark:border-slate-700"}`}
              >
                {l as string}
              </button>
            ))}
          </div>
        </div>
      </div>
      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#F6F8FC] via-[#F6F8FC] p-5 dark:from-slate-950 dark:via-slate-950">
        <Btn
          c="w-full"
          disabled={!f.time || f.title.trim().length < 3}
          onClick={() =>
            save({
              id: crypto.randomUUID(),
              title: f.title,
              cat: f.cat,
              place: f.place,
              campus: f.campus,
              day: f.day,
              time: f.time,
              cap: f.cap,
              members: ["Tú"],
              desc: f.desc.trim() || "Grupo creado por ti.",
              joined: true,
              approval: f.approval,
            })
          }
        >
          Publicar grupo
        </Btn>
      </div>
    </div>
  );
}

/* ---------- Agenda ---------- */
function Agenda({ groups, joinGroup, setTab }: Ctx) {
  const [day, setDay] = useState(() =>
    Number(sessionStorage.getItem("agendaDay") ?? 0),
  );
  const mine = (groups as Group[]).filter((g) => g.joined && g.day >= 0);
  const open = (groups as Group[]).filter(
    (g) => g.day >= 0 && !g.joined && !g.approval && g.cap > g.members.length,
  );
  const today = mine.filter((g) => g.day === day);
  return (
    <div className="flex h-full flex-col">
      <Top
        title="Agenda"
        right={
          <span className="text-sm font-medium text-slate-500">
            {formatDate(dates[0])} – {formatDate(dates[6])}
          </span>
        }
      />
      <div className="mx-5 grid grid-cols-7 gap-1 rounded-3xl bg-white p-2 shadow-sm dark:bg-slate-900">
        {DAYS.map((d, i) => (
          <button
            key={d}
            onClick={() => setDay(i)}
            className={`flex h-16 flex-col items-center justify-center rounded-2xl text-xs transition ${day === i ? "bg-navy text-white dark:bg-sun dark:text-navy" : "text-slate-600 dark:text-slate-300"}`}
          >
            {d}
            <b className="text-base">{DATES[i]}</b>
            <span
              className={`mt-0.5 size-1.5 rounded-full ${mine.some((g) => g.day === i) ? (day === i ? "bg-sun dark:bg-coral" : "bg-coral") : "bg-transparent"}`}
            />
          </button>
        ))}
      </div>
      <div className="flex-1 overflow-y-auto no-sb px-5 pt-4 pb-6">
        <h3 className="mb-2 text-sm font-semibold text-slate-600 dark:text-slate-300">
          Mis planes · {DAYS[day]} {DATES[day]}
        </h3>
        {today.length ? (
          today.map((g) => (
            <div
              key={g.id}
              className="fade-up mb-2 flex gap-3 rounded-2xl bg-white p-3 shadow-sm dark:bg-slate-900"
            >
              <div className="w-1 rounded-full bg-coral" />
              <div className="flex-1">
                <p className="font-semibold text-navy dark:text-white">
                  {g.title}
                </p>
                <p className="text-xs text-slate-500">
                  {g.time} · {g.place}
                </p>
              </div>
            </div>
          ))
        ) : (
          <div className="mb-2 rounded-2xl border-2 border-dashed border-slate-200 p-4 text-center text-sm text-slate-500 dark:border-slate-700">
            Nada para este día.{" "}
            {mine.length
              ? "Mira otros días con punto rojo."
              : "Únete a un grupo y aparecerá aquí."}
          </div>
        )}
        {mine.length > 0 && (
          <>
            <h3 className="mt-5 mb-2 text-sm font-semibold text-slate-600 dark:text-slate-300">
              Próximos
            </h3>
            {mine.map((g) => (
              <button
                key={g.id}
                onClick={() => setDay(g.day)}
                className="mb-2 flex w-full items-center gap-3 rounded-2xl bg-white p-3 text-left dark:bg-slate-900"
              >
                <div className="grid size-12 place-items-center rounded-xl bg-sun/40 text-center text-xs font-semibold leading-tight text-navy">
                  {DAYS[g.day]}
                  <br />
                  {DATES[g.day]}
                </div>
                <div className="flex-1 truncate text-sm font-medium text-slate-800 dark:text-slate-100">
                  {g.title}
                </div>
                <I n="chev" s={18} c="text-slate-400" />
              </button>
            ))}
          </>
        )}
        <h3 className="mt-5 mb-2 text-sm font-semibold text-slate-600 dark:text-slate-300">
          Tablero: abiertas a todos
        </h3>
        <div className="flex gap-3 overflow-x-auto no-sb pb-2">
          {open.length ? (
            open.map((g) => (
              <div
                key={g.id}
                className="w-56 shrink-0 rounded-3xl bg-navy p-4 text-white"
              >
                <span className="rounded-full bg-white/15 px-2 py-0.5 text-[11px]">
                  {g.cat}
                </span>
                <p className="mt-2 line-clamp-2 font-semibold leading-snug">
                  {g.title}
                </p>
                <p className="mt-1 text-xs text-white/70">
                  {DAYS[g.day]} {DATES[g.day]} · {g.time}
                </p>
                <button
                  onClick={() => {
                    joinGroup(g.id);
                    setDay(g.day);
                  }}
                  className="mt-3 min-h-11 w-full rounded-xl bg-sun font-semibold text-navy active:scale-95"
                >
                  Unirme
                </button>
              </div>
            ))
          ) : (
            <button
              onClick={() => setTab("groups")}
              className="text-sm font-medium text-navy underline dark:text-sun"
            >
              Explorar más grupos
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

/* ---------- Chats ---------- */
function Chats({ convs, setConvs, blocked, block, send }: Ctx) {
  const [openId, setOpenId] = useState<string | null>(() =>
    sessionStorage.getItem("openChat"),
  );
  useEffect(() => {
    sessionStorage.removeItem("openChat");
  }, []);
  const [q, setQ] = useState("");
  const c = convs.find(
    (x) => x.id === openId && !blocked.some((b) => x.id === "p" + b.target),
  );
  useBack(!!c, 2, () => setOpenId(null));
  const last = c?.msgs.at(-1)?.id;
  useEffect(() => {
    if (c && (c.unread || (!c.read && !c.group && !c.msgs.length))) {
      localStorage.setItem("read." + openId, last ?? "new");
      setConvs((cs: Conv[]) =>
        cs.map((x) => (x.id === openId ? { ...x, unread: 0, read: true } : x)),
      );
    }
  }, [openId, last, c?.unread]);
  if (c)
    return (
      <Conversation
        c={c}
        back={() => setOpenId(null)}
        deliver={send}
        onBlock={(r) => block(c.id.slice(1), c.name, r)}
      />
    );
  const list = (convs as Conv[]).filter(
    (x) =>
      !blocked.some((b: Block) => x.id === "p" + b.target) &&
      x.name.toLowerCase().includes(q.toLowerCase()),
  );
  return (
    <div className="flex h-full flex-col">
      <Top title="Chats" />
      <div className="px-5 pb-3">
        <div className="flex h-12 items-center gap-2 rounded-2xl bg-white px-4 text-slate-400 shadow-sm dark:bg-slate-900">
          <I n="search" s={18} />
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Buscar conversación"
            className="min-w-0 flex-1 bg-transparent text-slate-800 outline-none dark:text-white"
          />
        </div>
      </div>
      <div className="flex-1 overflow-y-auto no-sb px-3">
        {list.length ? (
          (["Conexiones", "Grupos"] as const).map((sec) => {
            const items = list.filter((x) => x.group === (sec === "Grupos"));
            return items.length ? (
              <div key={sec}>
                <p className="px-2 py-2 text-xs font-semibold uppercase tracking-wide text-slate-500">
                  {sec}
                </p>
                {items.map((x) => (
                  <button
                    key={x.id}
                    onClick={() => setOpenId(x.id)}
                    className="flex min-h-16 w-full items-center gap-3 rounded-2xl px-2 py-2 text-left active:bg-slate-100 dark:active:bg-slate-800"
                  >
                    {x.group ? (
                      <div className="grid size-12 place-items-center rounded-2xl bg-navy text-white">
                        <I n="users" />
                      </div>
                    ) : (
                      <Avatar
                        photo={x.photo}
                        name={x.name}
                        color={x.color}
                        size={48}
                      />
                    )}
                    <div className="min-w-0 flex-1">
                      <p className="truncate font-semibold text-slate-800 dark:text-white">
                        {x.name}
                      </p>
                      <p className="truncate text-sm text-slate-500">
                        {x.msgs.at(-1)?.text ?? "¡Nueva conexión! Saluda 👋"}
                      </p>
                    </div>
                    {!!x.unread && (
                      <span className="grid size-6 place-items-center rounded-full bg-coral text-xs font-semibold text-white">
                        {x.unread}
                      </span>
                    )}
                  </button>
                ))}
              </div>
            ) : null;
          })
        ) : (
          <Empty
            icon="chat"
            title="Sin conversaciones"
            text="Conecta con alguien en Descubrir o únete a un grupo para empezar a chatear."
          />
        )}
      </div>
    </div>
  );
}
function Conversation({
  c,
  back,
  deliver,
  onBlock,
}: {
  c: Conv;
  back: () => void;
  deliver: (c: Conv, text: string) => Promise<boolean>;
  onBlock: (reason?: string) => Promise<boolean>;
}) {
  const [text, setText] = useState("");
  const [tips, setTips] = useState(!c.group);
  const [report, setReport] = useState(false);
  useBack(report, 3, () => setReport(false));
  const end = useRef<HTMLDivElement>(null);
  useEffect(() => {
    end.current?.scrollIntoView({ behavior: "smooth" });
  }, [c.msgs.length]);
  const send = async (t: string) => {
    if (t.trim() && (await deliver(c, t.trim()))) setText("");
  };
  return (
    <div className="flex h-full flex-col bg-[#F6F8FC] dark:bg-slate-950">
      <div className="flex h-16 items-center gap-2 border-b border-slate-200 bg-white px-2 dark:border-slate-800 dark:bg-slate-900">
        <button
          onClick={back}
          aria-label="Volver"
          className="grid size-12 place-items-center text-navy dark:text-white"
        >
          <I n="back" />
        </button>
        {c.group ? (
          <div className="grid size-10 place-items-center rounded-xl bg-navy text-white">
            <I n="users" s={18} />
          </div>
        ) : (
          <Avatar photo={c.photo} name={c.name} color={c.color} size={40} />
        )}
        <div className="min-w-0 flex-1">
          <p className="truncate font-semibold text-slate-800 dark:text-white">
            {c.name}
          </p>
          <p className="text-xs text-emerald-600">
            {c.group ? "Chat grupal" : "Conexión mutua"}
          </p>
        </div>
        {!c.group && (
          <button
            onClick={() => setReport(true)}
            aria-label="Bloquear o reportar"
            className="grid size-12 place-items-center text-slate-500"
          >
            <I n="more" />
          </button>
        )}
      </div>
      <div className="flex-1 space-y-2 overflow-y-auto no-sb px-4 py-3">
        {tips && (
          <div className="fade-up mb-3 rounded-2xl border border-sun bg-sun/25 p-3 text-sm text-navy dark:text-sun">
            <div className="mb-1 flex items-center gap-2 font-semibold">
              <I n="shield" s={18} /> Antes del primer encuentro
            </div>
            <ul className="ml-1 list-inside list-disc space-y-0.5 text-[13px]">
              <li>Reúnanse en un lugar público del campus.</li>
              <li>Cuéntale a un amig@ dónde estarás.</li>
              <li>Si algo te incomoda, usa Bloquear / Reportar.</li>
            </ul>
            <button
              onClick={() => setTips(false)}
              className="mt-1 min-h-10 font-semibold underline"
            >
              Entendido
            </button>
          </div>
        )}
        {c.msgs.length === 0 && (
          <p className="py-6 text-center text-sm text-slate-500">
            ¡Conectaron! Rompe el hielo con una sugerencia 👇
          </p>
        )}
        {c.msgs.map((m, i) => (
          <div
            key={i}
            className={`fade-up flex ${m.me ? "justify-end" : "justify-start"}`}
          >
            <div
              className={`max-w-[78%] rounded-3xl px-4 py-2.5 text-[15px] ${m.me ? "rounded-br-md bg-navy text-white dark:bg-sun dark:text-navy" : "rounded-bl-md bg-white text-slate-800 shadow-sm dark:bg-slate-800 dark:text-slate-100"}`}
            >
              {m.who && !m.me && (
                <p className="text-xs font-semibold text-coral">{m.who}</p>
              )}
              {m.text}
            </div>
          </div>
        ))}
        <div ref={end} />
      </div>
      <div className="space-y-2 border-t border-slate-200 bg-white px-3 pt-2 pb-3 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex gap-2 overflow-x-auto no-sb">
          {QUICK.map((s) => (
            <button
              key={s}
              onClick={() => send(s)}
              className="min-h-9 shrink-0 rounded-full bg-navy/8 px-3 text-sm text-navy dark:bg-white/10 dark:text-white"
            >
              {s}
            </button>
          ))}
        </div>
        {!c.group && (
          <div className="flex items-center gap-2 overflow-x-auto no-sb">
            <span className="shrink-0 text-xs font-medium text-slate-500">
              <I n="pin" s={14} c="inline" /> Puntos de encuentro
            </span>
            {SPOTS.map((s) => (
              <button
                key={s}
                onClick={() => send(`¿Nos vemos en ${s}? 📍`)}
                className="min-h-9 shrink-0 rounded-full bg-sun/40 px-3 text-sm font-medium text-navy"
              >
                {s}
              </button>
            ))}
          </div>
        )}
        <div className="flex items-center gap-2">
          <input
            maxLength={1500}
            value={text}
            onChange={(e) => setText(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && send(text)}
            placeholder="Escribe un mensaje…"
            className="h-12 flex-1 rounded-2xl bg-slate-100 px-4 outline-none dark:bg-slate-800 dark:text-white"
          />
          <button
            onClick={() => send(text)}
            aria-label="Enviar"
            className="grid size-12 place-items-center rounded-2xl bg-coral text-white active:scale-90"
          >
            <I n="send" s={20} />
          </button>
        </div>
      </div>
      {report && (
        <ReportFlow
          name={c.name}
          close={() => setReport(false)}
          onBlock={onBlock}
        />
      )}
    </div>
  );
}

/* ---------- Perfil ---------- */
function Profile({
  me,
  notif,
  setNotif,
  dark,
  setDark,
  setOffline,
  offline,
  privacy,
  setPrivacy,
  blocked,
  unblock,
  updateProfile,
  logout,
  flash,
}: Preferences) {
  const [edit, setEdit] = useState(false);
  const [showBlocked, setShowBlocked] = useState(false);
  const [draft, setDraft] = useState<Profile>(me);
  const [wizard, setWizard] = useState(false);
  const [settings, setSettings] = useState<Privacy>(privacy);
  useBack(wizard || edit || showBlocked, 2, () => {
    setWizard(false);
    setEdit(false);
    setShowBlocked(false);
  });
  if (wizard)
    return (
      <div className="flex h-full flex-col">
        <button
          className="text-sm p-2 text-coral"
          onClick={() => setWizard(false)}
        >
          Cancelar
        </button>
        <div className="min-h-0 flex-1">
          <Onboarding
            me={draft}
            setMe={setDraft}
            privacy={settings}
            setPrivacy={setSettings}
            done={() => updateProfile(draft, settings, () => setWizard(false))}
          />
        </div>
      </div>
    );
  const name = me.name || "Andrea Morales";
  const Row = ({
    ic,
    label,
    onClick,
    danger,
  }: {
    ic: string;
    label: string;
    onClick: () => void;
    danger?: boolean;
  }) => (
    <button
      onClick={onClick}
      className={`flex min-h-14 w-full items-center gap-3 px-4 text-left text-sm font-medium ${danger ? "text-coral" : "text-slate-800 dark:text-slate-100"}`}
    >
      <I n={ic} s={20} c={danger ? "" : "text-navy dark:text-sun"} />
      <span className="flex-1">{label}</span>
      {!danger && <I n="chev" s={18} c="text-slate-400" />}
    </button>
  );
  const Card = ({ t, children }: { t: string; children: ReactNode }) => (
    <section>
      <h3 className="mb-2 px-1 text-xs font-semibold uppercase tracking-wide text-slate-500">
        {t}
      </h3>
      <div className="rounded-3xl bg-white px-4 py-1 shadow-sm dark:bg-slate-900">
        {children}
      </div>
    </section>
  );
  return (
    <div className="h-full overflow-y-auto no-sb pb-8">
      <div className="relative bg-navy px-5 pt-4 pb-16 text-white">
        <div className="flex items-center justify-between">
          <h1 className="text-xl font-bold">Perfil</h1>
          <button
            onClick={() => {
              setDraft(me);
              setEdit(true);
            }}
            className="flex min-h-11 items-center gap-1.5 rounded-xl bg-white/15 px-3 text-sm font-medium"
          >
            <I n="edit" s={16} /> Editar
          </button>
        </div>
        <div className="mt-4 flex items-center gap-4">
          <Avatar photo={me.photo} name={name} color="#E4572E" size={80} ring />
          <div>
            <p className="text-lg font-semibold">{name}</p>
            <p className="text-sm text-white/75">
              {me.career} · {me.sem}.º semestre
            </p>
            <p className="mt-1 text-xs text-sun">
              Busca: {me.looking.join(" · ")}
            </p>
          </div>
        </div>
      </div>
      <div className="relative -mt-10 space-y-5 px-5">
        <div className="rounded-3xl bg-white p-4 shadow-sm dark:bg-slate-900">
          <p className="text-sm text-slate-700 dark:text-slate-200">{me.bio}</p>
          <p className="mt-3 mb-1.5 text-xs font-semibold text-slate-500">
            Mis intereses
          </p>
          <div className="flex flex-wrap gap-1.5">
            {me.interests.map((i: string) => (
              <Chip key={i} label={i} hl />
            ))}
          </div>
          <p className="mt-3 mb-1.5 text-xs font-semibold text-slate-500">
            Mis materias
          </p>
          <div className="flex flex-wrap gap-1.5">
            {me.subjects.map((i: string) => (
              <Chip key={i} label={i} />
            ))}
          </div>
        </div>
        <Row
          ic="edit"
          label="Foto, carrera y disponibilidad"
          onClick={() => {
            setDraft(me);
            setSettings(privacy);
            setWizard(true);
          }}
        />
        <Card t="Privacidad · qué ven los demás">
          <Toggle
            label="Mostrar mi horario"
            sub={
              privacy.horario
                ? "Solo coincidencias de horario hasta conectar"
                : "Nadie"
            }
            on={privacy.horario}
            onChange={() =>
              setPrivacy({ ...privacy, horario: !privacy.horario })
            }
          />
          <Toggle
            label="Mostrar carrera y semestre"
            sub="Todos los estudiantes EPN"
            on={privacy.carrera}
            onChange={() =>
              setPrivacy({ ...privacy, carrera: !privacy.carrera })
            }
          />
          <Toggle
            label="Aparecer en Descubrir"
            on={privacy.visible}
            onChange={() =>
              setPrivacy({ ...privacy, visible: !privacy.visible })
            }
          />
        </Card>
        <Card t="Notificaciones en la app">
          <Toggle
            label="Nuevas conexiones"
            on={notif.conexiones}
            onChange={() =>
              setNotif({ ...notif, conexiones: !notif.conexiones })
            }
          />
          <Toggle
            label="Recordatorios de grupos"
            sub="30 minutos antes, con la app abierta"
            on={notif.grupos}
            onChange={() => setNotif({ ...notif, grupos: !notif.grupos })}
          />
          <Toggle
            label="Mensajes"
            on={notif.mensajes}
            onChange={() => setNotif({ ...notif, mensajes: !notif.mensajes })}
          />
        </Card>
        <Card t="App">
          <Toggle
            label="Modo oscuro"
            on={dark}
            onChange={() => setDark(!dark)}
          />
          {demo && (
            <Toggle
              label="Simular sin conexión"
              sub="Para ver el estado de error"
              on={offline}
              onChange={() => setOffline(!offline)}
            />
          )}
        </Card>
        <div className="overflow-hidden rounded-3xl bg-white shadow-sm dark:bg-slate-900">
          <Row
            ic="ban"
            label={`Bloqueados (${blocked.length})`}
            onClick={() => setShowBlocked(true)}
          />
          <Row
            ic="shield"
            label="Consejos de seguridad"
            onClick={() =>
              flash("Reúnanse siempre en lugares públicos del campus")
            }
          />
          <Row
            ic="logout"
            label={demo ? "Salir y borrar demo" : "Cerrar sesión"}
            onClick={logout}
            danger
          />
        </div>
      </div>
      {edit && (
        <Sheet onClose={() => setEdit(false)}>
          <h3 className="mb-3 text-lg font-semibold text-navy dark:text-white">
            Editar perfil
          </h3>
          <label className="text-sm font-medium text-slate-600 dark:text-slate-300">
            Nombre
            <input
              maxLength={60}
              value={draft.name}
              onChange={(e) => setDraft({ ...draft, name: e.target.value })}
              className="mt-1.5 mb-3 h-12 w-full rounded-2xl border-2 border-slate-200 px-4 outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-white"
            />
          </label>
          <label className="text-sm font-medium text-slate-600 dark:text-slate-300">
            Sobre mí
            <textarea
              maxLength={360}
              value={draft.bio}
              onChange={(e) => setDraft({ ...draft, bio: e.target.value })}
              className="mt-1.5 mb-3 h-20 w-full rounded-2xl border-2 border-slate-200 p-3 outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-white"
            />
          </label>
          <p className="mb-2 text-sm font-medium text-slate-600 dark:text-slate-300">
            Intereses
          </p>
          <div className="mb-4 flex flex-wrap gap-2">
            {INTERESTS.map((i) => (
              <Chip
                key={i}
                label={i}
                on={draft.interests.includes(i)}
                onClick={() =>
                  setDraft({
                    ...draft,
                    interests: draft.interests.includes(i)
                      ? draft.interests.filter((x: string) => x !== i)
                      : [...draft.interests, i],
                  })
                }
              />
            ))}
          </div>
          <p className="mb-2 text-sm font-medium text-slate-600 dark:text-slate-300">
            Materias
          </p>
          <div className="mb-4 flex flex-wrap gap-2">
            {SUBJECTS.map((i) => (
              <Chip
                key={i}
                label={i}
                on={draft.subjects.includes(i)}
                onClick={() =>
                  setDraft({
                    ...draft,
                    subjects: draft.subjects.includes(i)
                      ? draft.subjects.filter((x: string) => x !== i)
                      : [...draft.subjects, i],
                  })
                }
              />
            ))}
          </div>
          <Btn
            c="w-full"
            disabled={
              draft.name.trim().length < 2 ||
              draft.interests.length < 3 ||
              !draft.subjects.length
            }
            onClick={() =>
              updateProfile(draft, privacy, () => {
                setEdit(false);
                flash("Perfil actualizado");
              })
            }
          >
            Guardar cambios
          </Btn>
        </Sheet>
      )}
      {showBlocked && (
        <Sheet onClose={() => setShowBlocked(false)}>
          <h3 className="mb-3 text-lg font-semibold text-navy dark:text-white">
            Bloqueados
          </h3>
          {blocked.length ? (
            blocked.map((b: Block) => (
              <div key={b.target} className="flex items-center gap-3 py-2">
                <Avatar name={b.label} size={40} />
                <span className="flex-1 text-sm font-medium text-slate-800 dark:text-white">
                  {b.label}
                </span>
                <Btn
                  v="ghost"
                  c="!min-h-10 text-sm"
                  onClick={() => unblock(b.target)}
                >
                  Desbloquear
                </Btn>
              </div>
            ))
          ) : (
            <p className="py-4 text-center text-sm text-slate-500">
              No has bloqueado a nadie.
            </p>
          )}
        </Sheet>
      )}
    </div>
  );
}
