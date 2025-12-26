# Spectre Discord Bot

## Overview

Spectre is a Discord moderation bot built with discord.js v14. It provides essential server moderation tools including ban, kick, mute, warn, and unban functionality. The bot uses a prefix-based command system (default: `s!`) and stores moderation cases in a local SQLite database for logging and accountability.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Command Handler Pattern
- **Problem**: Need a scalable way to add and manage bot commands
- **Solution**: File-based command loading from the `/commands` directory. Each command is a separate module exporting a name, description, and execute function
- **Pros**: Easy to add new commands, separation of concerns, maintainable
- **Cons**: No built-in command categories or subcommands

### Prefix-Based Commands
- **Problem**: Users need a way to interact with the bot
- **Solution**: Traditional prefix system (`s!`) with configurable prefix via environment variable or config.json
- **Alternatives**: Slash commands (Discord's newer approach)
- **Pros**: Simple implementation, familiar to users
- **Cons**: Less discoverable than slash commands, no autocomplete

### Database Design
- **Tables**:
  - `guild_config`: Stores per-guild settings (currently just custom prefix)
  - `cases`: Moderation action log with guild_id, user_id, moderator_id, action type, reason, and timestamp
- **Solution**: SQLite via better-sqlite3 for synchronous, file-based storage
- **Pros**: Zero configuration, no external database needed, fast for small-medium workloads
- **Cons**: Not suitable for large-scale bots across many servers, single-file storage

### Permission System
- **Problem**: Only authorized users should run moderation commands
- **Solution**: Discord.js permission flags checked at command execution (e.g., `BanMembers`, `KickMembers`, `ModerateMembers`)
- **Pros**: Uses Discord's native permission system
- **Cons**: No custom permission levels or role-based overrides

## External Dependencies

### Discord.js v14
- Core library for Discord API interaction
- Requires `DISCORD_TOKEN` environment variable (bot token from Discord Developer Portal)
- Uses Gateway Intents: Guilds, GuildMessages, MessageContent

### better-sqlite3
- SQLite database driver for Node.js
- Database file stored at `./data/spectre.db`
- Synchronous API for simpler code flow

### Configuration
- `config.json`: Stores default prefix and embed colors
- Environment variable `PREFIX` can override the default prefix
- Environment variable `DISCORD_TOKEN` required for bot authentication