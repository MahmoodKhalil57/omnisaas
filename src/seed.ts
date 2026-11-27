export const seedModules = import.meta.glob("./seed/**/*.json", { eager: true });

interface SeedUser {
  email: string;
  password: string;
}

const [local] = (import.meta.glob("./seed/users.json", { eager: true, import: "default" })["./seed/users.json"] ??
  []) as SeedUser[];
if (!local) throw new Error("src/seed/users.json needs the local user.");

export const localUser = { email: local.email, password: local.password };
