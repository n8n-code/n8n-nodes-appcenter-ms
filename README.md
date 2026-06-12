# @n8n-dev/n8n-nodes-appcenter-ms

![appcenter-ms Banner](banner.svg)

[![npm version](https://img.shields.io/npm/v/@n8n-dev/n8n-nodes-appcenter-ms.svg)](https://www.npmjs.com/package/@n8n-dev/n8n-nodes-appcenter-ms)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

---

**Stop writing appcenter-ms API integrations by hand.**

Every time you connect n8n to appcenter-ms, you waste hours mapping endpoints, defining parameters, and debugging schemas. You copy-paste from docs, fix edge cases, and pray nothing breaks.

**What if connecting n8n to appcenter-ms took 5 minutes, not half a day?**

This node gives you **12+ resources** out of the box: **Account**, **Alerting**, **Analytics**, **Billing**, **Build**, and 7 more: with full CRUD operations, typed parameters, and zero manual configuration.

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
npm install @n8n-dev/n8n-nodes-appcenter-ms
```

**Or in n8n:**
1. **Settings → Community Nodes → Install**
2. Search: `@n8n-dev/n8n-nodes-appcenter-ms`
3. Click **Install**

---

## Quick Start

1. Install the node (above)
2. Add credentials: **appcenter-ms API** → paste your API key
3. Drag the **appcenter-ms** node into your workflow
4. Pick a resource → pick an operation → done.

That's it. No configuration files. No code. It just works.

---

## Resources

<details>
<summary><b>Account</b> (95 operations)</summary>

- Get Organizations List Administered
- Get User API Tokens List
- Post User API Tokens New
- Delete User API Tokens Delete
- Get Apps List
- Post Apps Create
- Delete Apps Delete
- Get Apps Get
- Patch Apps Update
- Get App API Tokens List
- Post App API Tokens New
- Delete App API Tokens Delete
- Delete Apps Delete Avatar
- Post Apps Update Avatar
- Get Azure Subscription List For App
- Post Azure Subscription Link For App
- Delete Azure Subscription Delete For App
- Get Distribution Groups List
- Post Distribution Groups Create
- Delete Distribution Groups Delete
- Get Distribution Groups Get
- Patch Distribution Groups Update
- Get Distribution Groups List Users
- Post Distribution Groups Add User
- Post Distribution Groups Remove User
- Post Distribution Groups Resend Invite
- Get App Invitations List
- Post App Invitations Create
- Delete App Invitations Delete
- Patch App Invitations Update Permissions
- Get Apps Get Teams
- Get Apps List Testers
- Post Apps Transfer Ownership
- Post Apps Transfer To Org
- Get Users List
- Delete Apps Remove User
- Patch Apps Update User Permissions
- Get Azure Subscription List For User
- Get Invitations Sent
- Get Organizations List
- Post Organizations Create Or Update
- Delete Organizations Delete
- Get Organizations Get
- Patch Organizations Update
- Get Apps List For Org
- Post Apps Create For Org
- Delete Organization Delete Avatar
- Post Organization Update Avatar
- Get Azure Subscription List For Org
- Get Distribution Groups List For Org
- Post Distribution Groups Create For Org
- Delete Distribution Groups Delete For Org
- Get Distribution Groups Get For Org
- Patch Distribution Groups Patch For Org
- Get Distribution Groups Get Apps
- Post Distribution Groups Add Apps
- Post Distribution Groups Bulk Delete Apps
- Get Distribution Groups List Users For Org
- Post Distribution Groups Add Users For Org
- Post Distribution Groups Bulk Delete Users
- Post Distribution Groups Resend Shared Invite
- Get Distribution Groups Details For Org
- Delete Org Invitations Delete
- Get Org Invitations List Pending
- Post Org Invitations Create
- Patch Org Invitations Update
- Post Org Invitations Send New Invitation
- Post Org Invitations
- Get Teams List All
- Post Teams Create Team
- Delete Teams Delete
- Get Teams Get Team
- Patch Teams Update
- Get Teams List Apps
- Post Teams Add App
- Delete Teams Remove App
- Patch Teams Update Permissions
- Get Teams Get Users
- Post Teams Add User
- Delete Teams Remove User
- Get Distribution Groups List All Testers For Org
- Get Users List For Org
- Delete Users Remove From Org
- Get Users Get For Org
- Patch Users Update Org Role
- Get Apps Get For Org User
- Get Users Get
- Patch Users Update
- Get Sharedconnection Connections
- Post App Invitations Accept
- Post App Invitations Reject
- Post Distribution Group Invitations Accept All
- Post Org Invitations Accept
- Post Org Invitations Reject
- Get Users Get User Metadata

</details>

<details>
<summary><b>Alerting</b> (5 operations)</summary>

- Get Bugtracker Get Settings
- Get Bug Tracker Get Repo Issue From Crash
- Get Notifications Get App Email Settings
- Get Webhooks List
- Get Notifications Get User Email Settings

</details>

<details>
<summary><b>Analytics</b> (34 operations)</summary>

- Get Analytics Device Counts
- Get Analytics List Audiences
- Post Analytics Test Audience
- Get Analytics List Custom Properties
- Get Analytics List Device Properties
- Get Analytics List Device Property Values
- Delete Analytics Delete Audience
- Get Analytics Get Audience
- Head Analytics Audience Name Exists
- Put Analytics Create Or Update Audience
- Post Analytics Crash Groups Totals
- Post Analytics Distribution Release Counts
- Delete Analytics Events Delete Logs
- Get Analytics Events
- Delete Analytics Events Delete
- Get Analytics Event Per Device Count
- Get Analytics Event Per Session Count
- Get Analytics Event Device Count
- Get Analytics Event Count
- Get Analytics Event Properties
- Get Analytics Event Property Counts
- Get Analytics Generic Log Flow
- Get Analytics Language Counts
- Get Analytics Log Flow
- Get Analytics Model Counts
- Get Analytics Operating System Counts
- Get Analytics Place Counts
- Get Analytics Session Counts
- Get Analytics Session Durations Distribution
- Get Analytics Per Device Counts
- Get Analytics Versions
- Get Crashes List Session Logs
- Put App Block Logs
- Put Devices Block Logs

</details>

<details>
<summary><b>Billing</b> (3 operations)</summary>

- Get Billing Aggregated Information Get By App
- Get Billing Aggregated Information Get All
- Get Billing Aggregated Information Get For Org

</details>

<details>
<summary><b>Build</b> (23 operations)</summary>

- Get Builds List Branches
- Get Builds List By Branch
- Post Builds Create
- Delete Branch Configurations Delete
- Get Branch Configurations Get
- Post Branch Configurations Create
- Put Branch Configurations Update
- Get Build Configurations Get
- Get Builds List Toolset Projects
- Get Builds Get Status By App ID
- Get Builds Get
- Patch Builds Update
- Post Builds Distribute
- Get Builds Get Download Uri
- Get Builds Get Log
- Get Commits List By Sha List
- Post File Assets Create
- Delete Repository Configurations Delete
- Get Repository Configurations List
- Post Repository Configurations Create Or Update
- Get Repositories List
- Get Builds List Toolsets
- Post Builds WEBHOOK

</details>

<details>
<summary><b>Codepush</b> (20 operations)</summary>

- Get Code Push Deployments List
- Post Code Push Deployments Create
- Delete Code Push Deployments Delete
- Get Code Push Deployments Get
- Patch Code Push Deployments Update
- Get Code Push Deployment Metrics Get
- Post Code Push Deployments Promote
- Delete Code Push Deployment Releases Delete
- Get Code Push Deployment Releases Get
- Post Code Push Deployment Releases Create
- Patch Deployment Releases Update
- Post Code Push Deployment Release Rollback
- Post Code Push Deployment Upload Create
- Post Legacy Code Push Acquisition Update Installs Status
- Post Legacy Code Push Acquisition Update Download Status
- Get Legacy Code Push Acquisition Update Check
- Post Code Push Acquisition Update Deploy Status
- Post Code Push Acquisition Update Download Status
- Get Code Push Acquisition Get Acquisition Status
- Get Code Push Acquisition Update Check

</details>

<details>
<summary><b>Crash</b> (14 operations)</summary>

- Get s top N ordered by crash count of crash groups by missing symbol
- Get s missing symbol crash group by its ID
- Get s application level statistics for all missing symbol groups
- Get Symbol Uploads List
- Post Symbol Uploads Create
- Delete Symbol Uploads Delete
- Get Symbol Uploads Get
- Patch Symbol Uploads Complete
- Get Symbol Uploads Get Location
- Get Symbols List
- Get Symbols Get
- Post Symbols Ignore
- Get Symbols Get Location
- Get Symbols Get Status

</details>

<details>
<summary><b>Distribute</b> (52 operations)</summary>

- Delete Apple Mapping Delete
- Get Apple Mapping Get
- Post Apple Mapping Create
- Get Devices List
- Get Devices List CSV Format
- Get Releases List By Distribution Group
- Delete Releases Delete With Distribution Group ID
- Get Releases Get Latest By Distribution Group
- Get Stores List
- Post Stores Create
- Delete Stores Delete
- Get Stores Get
- Patch Stores Patch
- Get Store Releases Get Latest
- Get Store Releases List
- Delete Store Releases Delete
- Get Store Releases Get
- Get Store Releases Get Publish Error
- Get Store Release Publish Logs Get
- Get Store Releases Get Real Time Status By Release ID
- Get Releases List Latest
- Get Releases List
- Delete Releases Delete
- Get Releases Get Latest By User
- Patch Releases Update
- Put Releases Update Details
- Post Releases Add Distribution Group
- Delete Releases Delete Distribution Group
- Put Releases Put Distribution Group
- Get Provisioning Profile
- Post Releases Add Store
- Delete Releases Delete Distribution Store
- Post Releases Add Testers
- Delete Releases Delete Distribution Tester
- Put Releases Put Distribution Tester
- Get Devices Get Release Update Devices Status
- Get Store Notifications Get Notification By App ID
- Delete Releases Delete Tester From Destinations
- Post Releases Create Release Upload
- Get Releases Get Release Upload Status
- Patch Releases Update Release Upload Status
- Get Releases Get Ios Manifest
- Post Distibution Releases Install Analytics
- Get Releases Get Latest By Public Distribution Group
- Get Releases Get Public Groups For Release By Hash
- Get Releases Get Sparkle Feed
- Get Releases Get Latest Private Release
- Get Releases Get Latest By Hash
- Get Devices User Devices List
- Delete Devices Remove User Device
- Get Devices Device Details
- Post Devices Register User For Device

</details>

<details>
<summary><b>Errors</b> (26 operations)</summary>

- Get Errors App Builds List
- Get Errors Available Versions
- Get Errors Counts Per Day
- Get Errors Group List
- Get Errors Error Groups Search
- Get Errors Group Details
- Patch Errors Update State
- Get Errors Group Counts Per Day
- Get Errors Group Error Free Device Percentages
- Get Errors List For Group
- Get Errors Latest Error Details
- Delete Errors Delete Error
- Get Errors Get Error Details
- Get Errors Error Download
- Get Errors Error Location
- Get Errors Error Stack Trace
- Get Errors Group Model Counts
- Get Errors Group Operating System Counts
- Get Errors Group Error Stack Trace
- Get Errors Error Free Device Percentages
- Get s the retention settings in days
- Get Errors Error Search
- Get Errors Error Attachments
- Get Errors Error Attachment Location
- Get Errors Error Attachment Text
- Get Errors List Session Logs

</details>

<details>
<summary><b>Export</b> (7 operations)</summary>

- Get Export Configurations List
- Post Export Configurations Create
- Delete Export Configurations Delete
- Get Export Configurations Get
- Patch Export Configurations Partial Update
- Post Export Configurations Disable
- Post Export Configurations Enable

</details>

<details>
<summary><b>Gdpr</b> (6 operations)</summary>

- Post Data Subject Right Delete Request
- Get Data Subject Right Delete Status Request
- Post Data Subject Right Cancel Delete Request
- Post Data Subject Right Export Request
- Get Data Subject Right Export Status Request
- Post Data Subject Right Cancel Export Request

</details>

<details>
<summary><b>Test</b> (39 operations)</summary>

- Get Test Gdpr Export Accounts
- Get Test Gdpr Export Account
- Get Test Gdpr Export Feature Flag
- Get Test Get Device Configurations
- Post Test Create Device Selection
- Get Test List Device Sets Of Owner
- Post Test Create Device Set Of Owner
- Delete Test Delete Device Set Of Owner
- Get Test Get Device Set Of Owner
- Put Test Update Device Set Of Owner
- Get Test Get Subscriptions
- Post Test Create Subscription
- Get Test Gdpr Export Apps
- Get Test Gdpr Export App
- Get Test Gdpr Export File Set File
- Get Test Gdpr Export Hash File
- Get Test Gdpr Export Pipeline Test
- Get Test Gdpr Export Test Run
- Get Test Get Test Runs
- Post Test Create Test Run
- Delete Test Archive Test Run
- Get Test Get Test Run
- Post Test Start Uploading File
- Post Test Upload Hash
- Post Test Upload Hashes Batch
- Get Test Get Test Report
- Post Test Start Test Run
- Get Test Get Test Run State
- Put Test Stop Test Run
- Get Test Get All Test Series
- Post Test Create Test Series
- Delete Test Delete Test Series
- Patch Test Patch Test Series
- Get Test Get All Test Runs For Series
- Get Test List Device Sets Of User
- Post Test Create Device Set Of User
- Delete Test Delete Device Set Of User
- Get Test Get Device Set Of User
- Put Test Update Device Set Of User

</details>

---

## Why This Node?

**Without this node:**
- Hours of manual API integration
- Copy-pasting from appcenter-ms docs
- Debugging auth, pagination, error handling
- Maintaining your own client code

**With this node:**
- Install → configure → use. 5 minutes.
- Auto-generated from the official appcenter-ms OpenAPI spec
- Always up to date when the API changes
- Native n8n performance

---

## Auto-Generated
This node was auto-generated from the official **appcenter-ms** OpenAPI specification using
[@n8n-dev/n8n-openapi-node-ultimate](https://github.com/kelvinzer0/n8n-openapi-node-ultimate),
then validated against the live API so you get accurate types and real parameters, not guesswork.

When the appcenter-ms API updates, this node updates too.

---


## License

MIT © [kelvinzer0](https://github.com/n8n-code)
