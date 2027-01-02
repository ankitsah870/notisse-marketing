# Security maintenance

Use Node 24 in a clean checkout without credentials. Run `node --test security/*.test.mjs` from the repository root. These checks use fixtures and source files. They never require real accounts or submitted forms.

Before release, check GitHub security alerts, review changed lockfile entries and package origins and run CI against the candidate commit. The version checks cover previously reported dependency lines only. Review future advisories separately. Require review for workflow and permission changes. Avoid secrets in pull request builds.

Each Monday, compare open alerts to the previous report. For new alerts record priority, business impact, owner, due date, proposed fix, tests and rollback privately. For possible data exposure, alert the owner immediately. On the first Monday each month, summarize opened, resolved and overdue issues, missing checks and decisions. Never include customer content, secrets or raw logs.

Release only after owner approval. Keep the previous known good build available. If a regression occurs, pause rollout, revert the affected commit on a review branch and run CI again. Obtain approval before deployment. Recheck alerts after rollback.

Form tests use a stubbed network. Verify successful submissions, rate limiting and unavailable providers. Logs must omit submitted content, contact details and provider response bodies. Before release, verify the complete site build with fonts and assets and review the actual hosting preview policy. Recheck the PostCSS override whenever Next.js changes and remove it once the upstream lockfile meets the fixed version without an override.
