---
title: Use these docs with AI tools
description: Connect your assistant to the docs, so it reads the current pages instead of guessing.
---

An assistant that answers from memory mixes NotForm up with other form libraries. Give it these docs to read.

## MCP server

The docs have an [MCP](https://modelcontextprotocol.io) server at `https://notform.favorodera.dev/mcp`. It needs no account, and it only reads. Your assistant can search the docs, list the pages, and read one.

<Tabs :items="['Claude Code', 'Cursor', 'VS Code']" label="Editor">
<Tab value="Claude Code">

```sh
claude mcp add --transport http notform https://notform.favorodera.dev/mcp
```

</Tab>
<Tab value="Cursor">

```json title=".cursor/mcp.json"
{
  "mcpServers": {
    "notform": {
      "url": "https://notform.favorodera.dev/mcp"
    }
  }
}
```

</Tab>
<Tab value="VS Code">

```json title=".vscode/mcp.json"
{
  "servers": {
    "notform": {
      "type": "http",
      "url": "https://notform.favorodera.dev/mcp"
    }
  }
}
```

</Tab>
</Tabs>

Any other client that can use an MCP server over HTTP takes the same address.

## Agent skill

The server gives an assistant the pages. The skill tells it which pages to read for a task, and which mistakes to avoid.

With pnpm 12.11 or later, the skill comes with the package. Approve it once, and pnpm links it into the skills folder of your tool:

```sh
pnpm approve
```

It then always matches the version of NotForm in your project.

With any other package manager, add it from GitHub:

```npm
npx skills add favorodera/notform
```

It is one file, [`SKILL.md`](https://github.com/favorodera/notform/blob/main/.agents/skills/notform/SKILL.md). You can also copy it into the skills folder of your tool.

## Plain Markdown

- Add `.md` to the address of any page for its Markdown, such as [`/docs/learn/fields.md`](/docs/learn/fields.md).
- [`/llms.txt`](/llms.txt) lists every page.
- [`/llms-full.txt`](/llms-full.txt) holds all of them in one file.

## Ask on this site

"Ask AI" at the top answers from these docs. It can be wrong, so follow its links before you rely on an answer.
