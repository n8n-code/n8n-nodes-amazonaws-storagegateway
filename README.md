# @n8n-dev/n8n-nodes-amazonaws-storagegateway

![amazonaws-storagegateway Banner](banner.svg)

[![npm version](https://img.shields.io/npm/v/@n8n-dev/n8n-nodes-amazonaws-storagegateway.svg)](https://www.npmjs.com/package/@n8n-dev/n8n-nodes-amazonaws-storagegateway)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

---

**Stop writing amazonaws-storagegateway API integrations by hand.**

Every time you connect n8n to amazonaws-storagegateway, you waste hours mapping endpoints, defining parameters, and debugging schemas. You copy-paste from docs, fix edge cases, and pray nothing breaks.

**What if connecting n8n to amazonaws-storagegateway took 5 minutes, not half a day?**

This node gives you **1+ resources** out of the box: **Default**: with full CRUD operations, typed parameters, and zero manual configuration.

---

## What You Get

- **Zero boilerplate**: Resources, operations, and fields are pre-configured and ready to use
- **Full CRUD**: Create, read, update, and delete support where the API allows it
- **Typed parameters**: No more guessing field types
- **Built-in auth**: API key authentication, ready to go
- **Declarative**: Native n8n performance, no custom execute() overhead

---

## Install

```bash
npm install @n8n-dev/n8n-nodes-amazonaws-storagegateway
```

**Or in n8n:**
1. **Settings → Community Nodes → Install**
2. Search: `@n8n-dev/n8n-nodes-amazonaws-storagegateway`
3. Click **Install**

---

## Quick Start

1. Install the node (above)
2. Add credentials: **amazonaws-storagegateway API** → paste your API key
3. Drag the **amazonaws-storagegateway** node into your workflow
4. Pick a resource → pick an operation → done.

That's it. No configuration files. No code. It just works.

---

## Resources

<details>
<summary><b>Default</b> (90 operations)</summary>

- Post Activate Gateway
- Post Add Cache
- Post Add Tags To Resource
- Post Add Upload Buffer
- Post Add Working Storage
- Post Assign Tape Pool
- Post Associate File System
- Post Attach Volume
- Post Cancel Archival
- Post Cancel Retrieval
- Post Create Cachedi SCSI Volume
- Post Create NFS File Share
- Post Create SMB File Share
- Post Create Snapshot
- Post Create Snapshot From Volume Recovery Point
- Post Create Storedi SCSI Volume
- Post Create Tape Pool
- Post Create Tape With Barcode
- Post Create Tapes
- Post Delete Automatic Tape Creation Policy
- Post Delete Bandwidth Rate Limit
- Post Delete Chap Credentials
- Post Delete File Share
- Post Delete Gateway
- Post Delete Snapshot Schedule
- Post Delete Tape
- Post Delete Tape Archive
- Post Delete Tape Pool
- Post Delete Volume
- Post Describe Availability Monitor Test
- Post Describe Bandwidth Rate Limit
- Post Describe Bandwidth Rate Limit Schedule
- Post Describe Cache
- Post Describe Cachedi SCSI Volumes
- Post Describe Chap Credentials
- Post Describe File System Associations
- Post Describe Gateway Information
- Post Describe Maintenance Start Time
- Post Describe NFS File Shares
- Post Describe SMB File Shares
- Post Describe SMB Settings
- Post Describe Snapshot Schedule
- Post Describe Storedi SCSI Volumes
- Post Describe Tape Archives
- Post Describe Tape Recovery Points
- Post Describe Tapes
- Post Describe Upload Buffer
- Post Describe VTL Devices
- Post Describe Working Storage
- Post Detach Volume
- Post Disable Gateway
- Post Disassociate File System
- Post Join Domain
- Post List Automatic Tape Creation Policies
- Post List File Shares
- Post List File System Associations
- Post List Gateways
- Post List Local Disks
- Post List Tags For Resource
- Post List Tape Pools
- Post List Tapes
- Post List Volume Initiators
- Post List Volume Recovery Points
- Post List Volumes
- Post Notify When Uploaded
- Post Refresh Cache
- Post Remove Tags From Resource
- Post Reset Cache
- Post Retrieve Tape Archive
- Post Retrieve Tape Recovery Point
- Post Set Local Console Password
- Post Set SMB Guest Password
- Post Shutdown Gateway
- Post Start Availability Monitor Test
- Post Start Gateway
- Post Update Automatic Tape Creation Policy
- Post Update Bandwidth Rate Limit
- Post Update Bandwidth Rate Limit Schedule
- Post Update Chap Credentials
- Post Update File System Association
- Post Update Gateway Information
- Post Update Gateway Software Now
- Post Update Maintenance Start Time
- Post Update NFS File Share
- Post Update SMB File Share
- Post Update SMB File Share Visibility
- Post Update SMB Local Groups
- Post Update SMB Security Strategy
- Post Update Snapshot Schedule
- Post Update VTL Device Type

</details>

---

## Why This Node?

**Without this node:**
- Hours of manual API integration
- Copy-pasting from amazonaws-storagegateway docs
- Debugging auth, pagination, error handling
- Maintaining your own client code

**With this node:**
- Install → configure → use. 5 minutes.
- Auto-generated from the official amazonaws-storagegateway OpenAPI spec
- Always up to date when the API changes
- Native n8n performance

---

## Auto-Generated
This node was auto-generated from the official **amazonaws-storagegateway** OpenAPI specification using
[@n8n-dev/n8n-openapi-node-ultimate](https://github.com/kelvinzer0/n8n-openapi-node-ultimate),
then validated against the live API so you get accurate types and real parameters, not guesswork.

When the amazonaws-storagegateway API updates, this node updates too.

---

## Support This Project

If this node saved you hours of work, consider supporting continued development, new APIs, better error handling, and faster updates.

[![Keep It Moving.](https://crypto-donate.insidexofficial.workers.dev/eyJ0aXRsZSI6IktlZXAgSXQgTW92aW5nIiwiZGVzYyI6Ik9uZSBkZXZlbG9wZXIgYnVpbHQgYSB0b29sIHRoYXQgYXV0by1nZW5lcmF0ZXNcbm44biBub2RlcyBmcm9tIGFueSBPcGVuQVBJIHNwZWMuXG5cbllvdXIgZG9uYXRpb24gZnVuZHMgbmV3IGZlYXR1cmVzLCBtb3JlIEFQSSBzdXBwb3J0LFxuYW5kIGJldHRlciB0b29saW5nIGZvciBldmVyeSBkZXZlbG9wZXIgYWZ0ZXIgeW91LiIsInRhcmdldCI6NTAwMCwiYWRkcmVzc2VzIjp7ImV0aGVyZXVtIjoiMHhmMDU1NWQ0MGRiRkI0ZTNCZjA3MDQ0MjgyQjc4RjJmRTFmNTFFZjcyIiwic29sYW5hIjoiNlpEVk5BYmpZZExEcXo4cGt3VUNHYllaNVV3QlFranB0QzU1Wk5vTFcybVUifSwiZGlzY29yZCI6Imh0dHBzOi8vZGlzY29yZC5nZy9wdERaOGU0aDkzIn0/badge)](https://n8n-code.github.io/membership/#/eyJ0aXRsZSI6IktlZXAgSXQgTW92aW5nIiwiZGVzYyI6Ik9uZSBkZXZlbG9wZXIgYnVpbHQgYSB0b29sIHRoYXQgYXV0by1nZW5lcmF0ZXNcbm44biBub2RlcyBmcm9tIGFueSBPcGVuQVBJIHNwZWMuXG5cbllvdXIgZG9uYXRpb24gZnVuZHMgbmV3IGZlYXR1cmVzLCBtb3JlIEFQSSBzdXBwb3J0LFxuYW5kIGJldHRlciB0b29saW5nIGZvciBldmVyeSBkZXZlbG9wZXIgYWZ0ZXIgeW91LiIsInRhcmdldCI6NTAwMCwiYWRkcmVzc2VzIjp7ImV0aGVyZXVtIjoiMHhmMDU1NWQ0MGRiRkI0ZTNCZjA3MDQ0MjgyQjc4RjJmRTFmNTFFZjcyIiwic29sYW5hIjoiNlpEVk5BYmpZZExEcXo4cGt3VUNHYllaNVV3QlFranB0QzU1Wk5vTFcybVUifSwiZGlzY29yZCI6Imh0dHBzOi8vZGlzY29yZC5nZy9wdERaOGU0aDkzIn0)

---

## License

MIT © [kelvinzer0](https://github.com/n8n-code)
