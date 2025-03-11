# Protect.js demo

This is a demo app that showcases the Protect.js library.

## Getting started

First start by creating an account on [CipherStash](https://cipherstash.com/signup).

### Setup

Start the local Postgres database:

```bash
docker compose up
```

Install the dependencies:

```bash
pnpm install
```

Apply the schema to the database:

```bash
pnpm run db:migrate
```

Set up your CipherStash environment (need to install the `stash` CLI) and use the TOML configuration file output type:

```bash
stash setup
```

Start the Next.js development server from the application directory:

```bash
pnpm run dev
```

Seed the database with sample data:s

```bash
curl http://localhost:3000/api/seed
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.