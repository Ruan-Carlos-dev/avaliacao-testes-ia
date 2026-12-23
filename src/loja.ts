// Baixa a loja no commit fixado, aplica dados/bugs.patch e gera loja/build.
import { execSync } from "node:child_process";
import { existsSync } from "node:fs";

const COMMIT = "443de3b";

if (existsSync("loja")) throw new Error("A pasta loja/ já existe. Apague-a para preparar de novo.");
const rodar = (comando: string, cwd?: string) => execSync(comando, { cwd, stdio: "inherit" });
rodar("git clone -c core.autocrlf=false https://github.com/saucelabs/sample-app-web.git loja");
rodar(`git checkout -q ${COMMIT}`, "loja");
rodar("git apply ../dados/bugs.patch", "loja");
rodar("npm ci --ignore-scripts --no-audit --no-fund", "loja");
rodar("npx vite build", "loja");
