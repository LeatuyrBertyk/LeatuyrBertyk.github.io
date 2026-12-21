---
title: "OGK — Open Guard Kids"
summary: "Cross-platform parental control and usage management system featuring a client policy agent, FastAPI control server, SQLite/SQLAlchemy persistence, and React/Tailwind dashboard."
category: "Systems/C++"
year: "2026"
featured: true
order: 2
tech:
  - Python
  - FastAPI
  - SQLite / SQLAlchemy
  - React
  - Tailwind CSS
  - Systems & Networking
repoUrl: "https://github.com/LeatuyrBertyk/CS10008-Open_Guard_Kids"
courseOrContext: "CS10008 — Computer Networks Course Project (HCMUS)"
---

## Overview

Open Guard Kids (OGK) is a client-server parental control and device usage management system designed for controlled network environments. The platform separates endpoint enforcement from administrative policy management so usage rules, application restrictions, and telemetry remain auditable across client sessions.

## System Architecture

The system comprises three coordinated layers:

- **Endpoint Agent (`OGK-Agent`):** Runs as a privileged Windows service (`pywin32` / `psutil`) responsible for screen-time accounting, application policy enforcement, and periodic TLS 1.2+ heartbeats every 60 seconds.
- **Control Server (`OGK-Server`):** Exposes authenticated REST endpoints built with FastAPI and Uvicorn (`/auth`, `/enroll`, `/policy`, `/events`, `/commands`, `/reports`, `/audit`) backed by SQLite via SQLAlchemy.
- **Management Dashboard:** A React and Tailwind CSS web interface for parent configuration, schedule policies, and activity reporting.

## Networking and Reliability Considerations

- Explicit device enrollment and token-authenticated heartbeat synchronization prevent unauthorized policy tampering on LAN or lab VPS deployments.
- Audit logging records policy transitions and enforcement events separately from transient heartbeat telemetry to simplify post-hoc diagnostics.
