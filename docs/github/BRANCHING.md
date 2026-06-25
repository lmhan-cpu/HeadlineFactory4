# Branching Strategy

Recommended branches:

- `main`: stable playable releases
- `develop`: integration branch
- `sprint/1-1-project-skeleton`: current sprint branch
- `feature/*`: single-feature branches

Merge feature branches into `develop`, then merge tested sprint releases into `main`.
