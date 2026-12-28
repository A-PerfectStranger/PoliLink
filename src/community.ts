import type { Conv, Group, Person } from "./App";
import type { Feed } from "./backend";
import { createAvatar } from "@dicebear/core";
import * as style from "@dicebear/avataaars";

const names = [
  "Ana",
  "Santiago",
  "Diana",
  "Andrés",
  "Estefanía",
  "Emilio",
  "Julieta",
  "Martín",
  "Victoria",
  "José",
  "Nicole",
  "Pablo",
  "Sofía",
  "Joaquín",
  "Alejandra",
  "Diego",
  "Doménica",
  "Bruno",
  "Micaela",
  "Gabriel",
  "Andrea",
  "Sebastián",
  "Isabela",
  "Nicolás",
  "Gabriela",
  "Luis",
  "Lucía",
  "Adrián",
  "Paula",
  "Rafael",
];
const surnames = [
  "Vargas",
  "Cevallos",
  "Salazar",
  "Vega",
  "Lema",
  "Ortiz",
  "Paredes",
  "Castro",
  "Cruz",
  "Torres",
  "Villacís",
  "Flores",
  "Zambrano",
  "Benítez",
  "León",
  "Mora",
  "Aguirre",
  "Paz",
  "Moreira",
  "López",
  "Rivas",
  "Reinoso",
  "Romero",
  "Herrera",
  "Correa",
  "Villacrés",
  "Acosta",
  "Mendoza",
  "Peralta",
  "Sánchez",
  "Reyes",
];
const topics = [
  [
    "Estudio",
    "Cálculo I",
    "Club de integrales",
    "Preparamos ejercicios de área y volumen para el parcial.",
  ],
  [
    "Estudio",
    "Programación II",
    "Código entre panas",
    "Revisamos proyectos en parejas. Trae tu portátil.",
  ],
  [
    "Estudio",
    "Estadística",
    "Datos abiertos de Quito",
    "Exploramos datos de movilidad con Python y mapas.",
  ],
  [
    "Estudio",
    "Física I",
    "Laboratorio de mecánica",
    "Medimos el movimiento con el acelerómetro del celular.",
  ],
  [
    "Cultura",
    "Fotografía",
    "FotoPoli",
    "Salimos a fotografiar la arquitectura del campus.",
  ],
  [
    "Cultura",
    "Música",
    "Jam acústica",
    "Trae tu instrumento o súmate a cantar.",
  ],
  [
    "Cultura",
    "Cine",
    "Cineforo andino",
    "Proyección y conversación sobre cine ecuatoriano.",
  ],
  [
    "Cultura",
    "Baile",
    "Salsa para principiantes",
    "Aprendemos los pasos básicos, sin pareja previa.",
  ],
  [
    "Deportes",
    "Básquet",
    "Básquet 3 contra 3",
    "Armamos equipos al llegar a la cancha.",
  ],
  [
    "Deportes",
    "Ajedrez",
    "Ajedrez relámpago",
    "Partidas de cinco minutos. Tenemos tableros extra.",
  ],
  [
    "Deportes",
    "Fútbol",
    "Fútbol mixto",
    "Entrenamiento recreativo para todos los niveles.",
  ],
  [
    "Videojuegos",
    "Videojuegos",
    "Torneo de carreras",
    "Competimos por equipos con controles compartidos.",
  ],
  [
    "Videojuegos",
    "Videojuegos",
    "Juegos cooperativos",
    "Resolvemos acertijos en equipos de cuatro.",
  ],
  [
    "Salidas",
    "Senderismo",
    "Caminata por el Itchimbía",
    "Ruta corta con parada para fotos. Lleva agua.",
  ],
  [
    "Salidas",
    "Lectura",
    "Intercambio de libros",
    "Nos reunimos a intercambiar novelas y recomendaciones.",
  ],
  [
    "Salidas",
    "Fotografía",
    "Paseo por La Floresta",
    "Visitamos murales y cafeterías del barrio.",
  ],
  [
    "Eventos",
    "Programación",
    "Hackatón del campus",
    "Diseñamos soluciones para la movilidad en la universidad.",
  ],
  [
    "Eventos",
    "Anime",
    "Encuentro de ilustración",
    "Taller de dibujo y creación de personajes.",
  ],
];
const backgrounds = ["c2dbff", "ffe2aa", "bceae2", "e6d7ff", "fdcdbd"];
const avatars = new Map<string, string>();
export function portrait(name: string) {
  const cached = avatars.get(name);
  if (cached) return cached;
  const first = name.split(" ")[0];
  const female =
    names.indexOf(first) % 2 === 0 ||
    ["Daniela", "Valentina", "Camila"].includes(first);
  const uri = createAvatar(style, {
    seed: name,
    style: ["default"],
    backgroundColor: backgrounds,
    top: female
      ? [
          "straight01",
          "straightAndStrand",
          "bigHair",
          "curvy",
          "bun",
          "bob",
          "miaWallace",
        ]
      : [
          "shortCurly",
          "shortFlat",
          "shortWaved",
          "theCaesarAndSidePart",
          "shortRound",
          "frizzle",
        ],
    eyes: ["happy", "default", "side", "wink", "default"],
    eyebrows: ["default", "defaultNatural", "raisedExcitedNatural"],
    skinColor: ["d08b5b", "edb98a", "ffdbb4", "ae5d29", "fdcaa0"],
    hairColor: ["2c1b18", "4a312c", "724133", "331c1c", "141c33"],
    mouth: ["smile", "twinkle", "smile", "default"],
    facialHairProbability: female ? 0 : 20,
    facialHair: ["beardLight", "beardMedium"],
    accessoriesProbability: 28,
    accessories: ["prescription01", "round", "prescription02"],
    clothing: ["hoodie", "shirtCrewNeck", "overall", "collarAndSweater"],
    clothesColor: ["2850a1", "eb6646", "5564c4", "ffba45", "067c7d"],
  }).toDataUri();
  avatars.set(name, uri);
  return uri;
}
const sample = (options: string[], n: number, seed: number) => {
  const copy = [...options];
  return Array.from({ length: n }, () => {
    seed = (1664525 * seed + 1013904223) >>> 0;
    return copy.splice(seed % copy.length, 1)[0];
  });
};
export function community(
  original: Person[],
  clubs: Group[],
  careers: string[],
  subjects: string[],
  interests: string[],
  colors: string[],
): Feed {
  const people = [...original];
  for (let i = 0; i < 174; i++) {
    const likes = sample(interests, 3 + (i % 3), i + 39);
    const courses = sample(subjects, 2 + (i % 2), i + 513);
    const place = [
      "la biblioteca",
      "el comedor",
      "la cafetería de Sistemas",
      "el patio central",
      "la plaza del teatro",
    ][i % 5];
    const bio = [
      "Busco un grupo para practicar " +
        courses[0] +
        ". Nos podemos reunir en " +
        place +
        ".",
      "Entre clases me encuentras en " +
        place +
        ". Me apunto a planes de " +
        likes[0].toLowerCase() +
        ".",
      "Me gusta estudiar en equipo. Puedo ayudar con " +
        courses[1] +
        " y quiero aprender más de " +
        likes[0].toLowerCase() +
        ".",
      "Me interesa conocer gente de otras facultades. ¿Un café después de " +
        courses[0] +
        "?",
      "Estoy armando un proyecto de " +
        courses[0] +
        ". También comparto mi tiempo entre " +
        likes.slice(0, 2).join(" y ").toLowerCase() +
        ".",
    ][i % 5];
    people.push({
      id: String(i + 7),
      name: names[i % 30] + " " + surnames[(i * 7) % 31],
      career: careers[i % careers.length],
      sem: 1 + ((i * 3) % 10),
      interests: likes,
      subjects: courses,
      slots: sample(
        [
          "Lun-Mañana",
          "Mar-Tarde",
          "Mié-Mediodía",
          "Jue-Tarde",
          "Vie-Noche",
          "Mié-Tarde",
        ],
        3,
        i + 975,
      ),
      bio,
      color: colors[i % colors.length],
      mutual: i % 3 !== 1,
      mode:
        i % 4 === 0
          ? ["estudio"]
          : i % 4 === 1
            ? ["amistad"]
            : ["amistad", "estudio"],
    });
  }
  const groups: Group[] = [...clubs];
  const convs: Conv[] = [];
  topics.forEach(([cat, topic, title, desc], i) => {
    const participants = people.filter((p) =>
      [...p.subjects, ...p.interests].includes(topic),
    );
    const members = participants.slice(0, 4 + (i % 7)).map((p) => p.name);
    const joined = [0, 4, 8, 12, 16].includes(i);
    const owned = i === 0;
    const requests = owned
      ? participants.slice(12, 15).map(({ id, name }) => ({ id, name }))
      : undefined;
    const cap = members.length + (i === 3 ? 0 : 4 + (i % 4));
    const day = (i * 3 + 1) % 7,
      time = ["15:00", "11:15", "16:30", "13:00", "17:30"][i % 5];
    const place =
      cat === "Deportes"
        ? "Canchas EPN"
        : cat === "Salidas"
          ? "Entrada principal EPN"
          : cat === "Estudio"
            ? "Biblioteca Central"
            : "Teatro Politécnico";
    const id = "club" + i;
    groups.push({
      id,
      cat,
      title,
      place,
      campus: cat !== "Salidas",
      day,
      time,
      cap,
      members,
      desc,
      joined,
      owned,
      requests,
      approval: owned || i === 7 || i === 14,
    });
    if (joined)
      convs.push({
        id: "g" + id,
        name: title,
        group: true,
        color: "#0B2A5B",
        unread: (i % 3) + 1,
        msgs: [
          { me: false, who: members[0], text: desc },
          {
            me: false,
            who: members[1],
            text: "¿Cuál es el punto de encuentro?",
          },
          { me: true, text: place + " a las " + time + "." },
          {
            me: false,
            who: members[2],
            text: "¡Ahí nos vemos! Voy a llegar un poco antes.",
          },
        ],
      });
  });
  const connected = people.slice(7, 19);
  for (const p of connected) {
    const [a, b] = p.subjects;
    convs.push({
      id: "p" + p.id,
      name: p.name,
      group: false,
      color: p.color,
      unread: Number(p.id) % 3 === 0 ? 1 : 0,
      msgs: [
        {
          me: false,
          text:
            "¡Hola! Soy " +
            p.name.split(" ")[0] +
            ". ¿También te interesa " +
            p.interests[0].toLowerCase() +
            "?",
        },
        { me: true, text: "¡Sí! Tengo un hueco después de " + a + "." },
        {
          me: false,
          text: "Salgo de " + b + " a las 14:00. ¿Nos vemos en el campus?",
        },
      ],
    });
  }
  return {
    people,
    groups,
    convs,
    blocked: [],
    passed: connected.map((p) => p.id),
  };
}
