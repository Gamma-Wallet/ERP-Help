---
title: Do it with Claude
description: Every action in Gamma ERP can also be done by asking Claude. How to connect it, and the rules it follows.
sidebar:
  order: 8
---

Gamma ERP has its own MCP server, so Claude can work in the ERP **as you, with your rights**. Anything you can do on the screens, Claude can do when you ask. That includes finding documents, reading reports, making and posting documents, running the till, depreciation and the company's settings.

## Connect it

**Claude Code or Claude Desktop, with a token**

1. In the ERP: account menu › **Claude tokens**. Type a name, choose **Valid for** (30 days, 90 days, 1 year or No end date) and press **Make a token**. Copy it: it shows only once. After its end date it stops working. Make a new one then.
2. In Claude Code:
   ```sh
   claude mcp add --transport http gamma-erp "https://<your ERP>/mcp" --header "Authorization: Bearer $GAMMA_ERP_TOKEN"
   ```
   In Claude Desktop, add a custom connector with the same address and header.

**claude.ai (web and phone), with your sign-in**

Add a custom connector with the address `https://<your ERP>/mcp` and no token. Claude opens the ERP's sign-in page, and you sign in as yourself.

## The rules Claude follows

- **Every change needs your yes.** Claude shows you what it will change and waits for you to agree. The ERP enforces it: a tool that changes something does nothing until Claude passes on your yes.
- **Final steps are flagged.** Posting, paying and reversing are final, and Claude says so before doing them.
- **Your rights, nothing more.** Claude is refused exactly where you would be.
- **Secrets stay secret.** The open banking private key is set only on its screen, never through Claude. A token Claude may take, such as the easyPos token, is taken only after your yes, sealed by the server and never shown back.
- **Its own place.** Before it reads or writes, Claude chooses where to work, as you do after signing in. Each sign-in keeps its own place, even after the server restarts.
- **Nothing runs by itself.** Claude acts only when you ask.

Each scenario in this help ends with a **Do it with Claude** box: what to ask, and which tools Claude will use.
