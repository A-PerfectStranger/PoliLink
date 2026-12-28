import { test } from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { PGlite } from "@electric-sql/pglite";

test("EPN, privacidad de votos, bloqueo y acceso a chats", async (t) => {
  const db = new PGlite();
  t.after(() => db.close());
  const [a, b, c, d, e, g] = [1, 2, 3, 4, 5, 6].map(
    (i) => "00000000-0000-4000-b000-00000000000" + i,
  );
  const as = (id) =>
    db.exec("set role authenticated; set app.uid='" + id + "'");
  const denied = (sql) => assert.rejects(db.exec(sql), { code: "42501" });
  const rows = async (sql) => (await db.query(sql)).rows.length;
  const profile = (id) =>
    "insert into profiles(id,name,career,semester,bio,subjects,interests,slots,photo) values ('" +
    id +
    "','Ana','Software',4,'','{}','{}','{Mar-Tarde}','')";
  await db.exec(`create role anon; create role authenticated; create schema auth;
 create table auth.users(id uuid primary key,email text,email_confirmed_at timestamptz);
 grant usage on schema auth to authenticated;
 create function auth.uid() returns uuid language sql as $$ select current_setting('app.uid')::uuid $$;
 insert into auth.users values ('${a}','a@epn.edu.ec',now()),('${b}','b@epn.edu.ec',now()),
 ('${c}','c@epn.edu.ec',now()),('${d}','d@example.net',now()),('${e}','e@epn.edu.ec',null);`);
  await db.exec(
    await readFile("supabase/migrations/20261228124708_polilink.sql", "utf8"),
  );
  await db.exec("set role anon");
  await denied("select * from profiles");
  for (const id of [d, e]) {
    await as(id);
    await denied(profile(id));
  }
  for (const id of [a, b, c]) {
    await as(id);
    await db.exec(profile(id));
  }
  await as(a);
  await db.exec(`insert into votes(target,liked) values ('${b}',true)`);
  await as(b);
  assert.equal(await rows("select * from votes"), 0);
  const direct = `insert into messages(recipient,body) values ('${a}','Hola')`;
  await denied(direct);
  await db.exec(`insert into votes(target,liked) values ('${a}',true)`);
  await db.exec(direct);
  await db.exec(
    `insert into groups(id,title,category,description) values ('${g}','Club','Estudio','Hola')`,
  );
  const chat = `insert into messages(group_id,body) values ('${g}','Hola')`;
  await db.exec(chat);
  await as(c);
  assert.equal(await rows("select * from messages"), 0);
  await denied(chat);
  await db.exec(`insert into members(group_id) values ('${g}')`);
  await db.exec(chat);
  assert.equal(await rows("select * from messages"), 2);
  assert.equal(await rows("delete from groups returning id"), 0);
  await db.exec("delete from members");
  await denied(chat);
  await as(a);
  assert.equal(await rows("select * from messages"), 1);
  await db.exec(
    `insert into reports(target,reason) values ('${b}','Spam');insert into blocks(target) values ('${b}')`,
  );
  await denied("select * from reports");
  await as(b);
  assert.equal(await rows("select * from my_matches()"), 0);
  assert.equal(await rows("select * from directory()"), 2);
  await denied(direct);
  const closed = "00000000-0000-4000-b000-000000000007";
  await db.exec(
    `insert into groups(id,title,category,description,approval,capacity) values ('${closed}','Club privado','Estudio','Hola',true,2)`,
  );
  await as(c);
  await denied(`insert into members(group_id) values ('${closed}')`);
  await db.exec(`insert into requests(group_id) values ('${closed}')`);
  await as(b);
  await db.exec(
    `insert into members(group_id,user_id) values ('${closed}','${c}')`,
  );
  assert.equal(await rows("select * from requests"), 0);
  assert.equal(await rows("select * from profiles"), 1);
  await db.exec("update profiles set show_career=false,show_schedule=false");
  await as(c);
  assert.equal(
    await rows(
      `select * from directory() p where p->>'id'='${b}' and p->>'career' is null and p->>'slots'='[]'`,
    ),
    1,
  );
});
