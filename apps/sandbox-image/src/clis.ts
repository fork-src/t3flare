// The CLI agents the Workspace image carries (step 4a, plan §6): fixed versions, changed only by a commit and a
// deploy (ADR-0024: install and update are refused). The Dockerfile's ARGs equal these (apps/environment/test/cliManifest.test.ts), and each
// pinned version satisfies t3's compatibility manifest at the pin (apps/environment/test/cliManifest.test.ts): a nightly
// that raises a minimum fails with "bump the CLI in clis.ts".
export const CLIS = {
  codex: {
    version: "0.167.2",
    /** The release tarball `codex-x86_64-unknown-linux-musl.tar.gz` of `rust-v<version>`. */
    sha256: "8246e846c550ea21197fcc4067bc270dca895e94ea42ed6a282e6f4e0125b15f",
    /** `codex-aarch64-unknown-linux-musl.tar.gz`: only test:docker's image on an arm64 host (the Workspace image is amd64). */
    sha256Arm64: "ed81fa2c7d209689af061b6f305ed554218de92a1c2c4019142b28f66fa64add",
  },
  pi: {
    version: "1.5.2",
    /** npm's package, locked with its dependencies in image/cli/package-lock.json. */
    package: "@earendil-works/pi-coding-agent",
  },
  /** Step 4b: Claude Code over ACP. `version` is Claude Code's (the `claude` the SDK's platform package holds). */
  claude: {
    version: "2.1.331",
    /** npm's package, locked with its dependencies in image/claude/package-lock.json. */
    package: "@agentclientprotocol/claude-agent-acp",
    packageVersion: "0.112.0",
    sdkVersion: "0.3.331",
  },
  /** Step 4b: OpenCode over ACP. */
  opencode: {
    version: "2.6.1",
    /** The release tarball `opencode-linux-x64.tar.gz` of `v<version>` (anomalyco/opencode). */
    sha256: "90802c57ae6c1aab322744314812c9ca4c9aee5ea994d3f79d55d48036e5ea02",
    /** `opencode-linux-arm64.tar.gz`: only test:docker's image on an arm64 host (SPI-1151's skills probe). */
    sha256Arm64: "cbd33246b6e4766fc9f0fc6eae5617fbe9dc926aac841d6e6c1090ad4f8925b1",
  },
  /** SPI-1460 (ADR-0051): Google Antigravity CLI (`agy`) over ACP. */
  antigravity: {
    version: "1.5.32",
    /** The build id in Google's release bucket path (`<version>-<build>/linux-x64/cli_linux_x64.tar.gz`). */
    build: "6473668667244544",
    /** SHA-512 of `linux-x64/cli_linux_x64.tar.gz` (from Google's `manifests/linux_amd64.json`). */
    sha512:
      "f6ad9a71eaedf44327e9923336b5997566d2c42a960871b7dc900b38fd6a8087b37f5d2a69d155ef885292c76de655cd70d0c4c29c9e0f5592bb7f6895125545",
    /** SHA-512 of `linux-arm/cli_linux_arm64.tar.gz`: only test:docker's image on an arm64 host (the Workspace image is amd64). */
    sha512Arm64:
      "b70c88fcc428517080a2b3978b517a85bcbded6ce90d72feb7b377ee3561536fcb58a18e4a250cc853ca2ee06a338a592541c940ae51c905bf6beec41232ee16",
  },
} as const;
