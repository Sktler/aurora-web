# Aurora Web

Read [AGENTS.md](../AGENTS.md) for the shared workflow, [development](../docs/development.md) for commands and [technical decisions](../docs/architecture/technical-foundation.md) for the prototype scope. Verify the branch, issue, discussion, acceptance IDs and existing tests before editing. The legacy WPF app is reference material.

Keep browser and installed entry points separate. Use strict TypeScript and shared React screens, Rust for trusted operations, and independent personal and household stores. Preserve profile isolation, explicit model choice, cancellation and permission checks. Use synthetic fixtures. Never expose credentials, run live devices or send data to a provider during routine tests.

Run the applicable checks and update affected technical docs in the same change. For implementation work, record progress and verification on every linked issue and keep the [project](https://github.com/users/Sktler/projects/3) current when authorized. Report tested revision, platform, simulation limits and remaining checks. Use `Refs #N` for partial work. If GitHub writes are unavailable, put the exact issue update and board action in the PR or response for a maintainer. Do not claim either was posted.
