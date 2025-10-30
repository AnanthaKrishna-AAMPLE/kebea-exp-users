---
# The text title of your document
title: Service Ping

# The description of your document
description: "Verify server health status"
---

<!-- General notes regarding the API -->

# General Notes

- No response from API indicates server is unhealthy

# Flow

<!-- Mermaid sequence diagram depicting the API flow  -->

```mermaid
sequenceDiagram
autonumber
participant c as Client
participant a as API

c->>a: Ping server
a->>c: 204
```

# Method & URL

```
GET v1/general/health/service
```
