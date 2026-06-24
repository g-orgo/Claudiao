# AI Coding Tool - University Project

A terminal-based AI coding assistant built as a university research project exploring LLM agent architectures, tool-calling systems, and human-AI collaboration patterns.

## Overview

This project implements an interactive AI assistant that runs in the terminal, capable of:

- Understanding and executing software engineering tasks
- Reading, writing, and editing files with user permission
- Running shell commands and scripts
- Searching codebases and analyzing code
- Managing multi-step tasks and workflows
- Integrating with external tools via MCP (Model Context Protocol)

## Architecture

The codebase is organized into several key modules:

| Module | Description |
|--------|-------------|
| `assistant/` | Core AI assistant orchestration logic |
| `bootstrap/` | Session initialization and state management |
| `bridge/` | Remote session and communication layer |
| `cli/` | Terminal user interface and command handlers |
| `commands/` | Built-in slash commands (help, clear, etc.) |
| `components/` | UI components for terminal rendering |
| `constants/` | System prompts, beta features, OAuth config |
| `services/` | API clients, auth, MCP, settings sync |
| `tools/` | Tool implementations (bash, file ops, search, etc.) |
| `utils/` | Shared utilities and helpers |

## Features

- **Interactive Mode**: Chat-based interaction in the terminal
- **Auto Mode**: AI-driven autonomous task execution with safety guardrails
- **Multi-model Support**: Compatible with various LLM providers
- **MCP Integration**: Model Context Protocol for external tool connectivity
- **Remote Control**: Ability to run sessions remotely
- **Plugin System**: Extensible via skills and plugins
- **Memory System**: Persistent context across sessions

## Tech Stack

- **Runtime**: Bun
- **Language**: TypeScript (1884 source files)
- **Rendering**: Ink (React for terminal apps)
- **Auth**: OAuth 2.0
- **API**: REST + Server-Sent Events for streaming

## Getting Started

> Note: This is an educational archive. Running it requires API credentials and a compatible LLM provider.

```bash
# Install dependencies
npm install

# Run the development build
npm run dev
```

## Research Context

This project was developed as part of a university research initiative studying:

1. **LLM Agent Architectures**: How to structure autonomous AI agents that can complete complex tasks
2. **Tool-Augmented LLMs**: Patterns for providing language models with safe, controlled access to tools
3. **Safety and Permissions**: Designing permission systems for AI agents operating in user environments
4. **Human-AI Collaboration**: Interaction patterns for mixed-initiative problem solving

## Disclaimer

This repository contains source code from an academic research project. It is provided for educational and research purposes only. No affiliation with any commercial entity is implied or intended.

## License

MIT
