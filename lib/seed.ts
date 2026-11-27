export const seedModules = import.meta.glob(["../base-seed/**/*.json", "../mock-seed/**/*.json"], { eager: true });

interface SeedUser {
  email: string;
  password: string;
}

const [local] = (import.meta.glob("../base-seed/users.json", { eager: true, import: "default" })[
  "../base-seed/users.json"
] ?? []) as SeedUser[];
if (!local) throw new Error("base-seed/users.json needs the local user.");

export const localUser = { email: local.email, password: local.password };
