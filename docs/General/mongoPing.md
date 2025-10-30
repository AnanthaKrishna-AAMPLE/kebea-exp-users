---
# The text title of your document
title: Mongo Ping

# The description of your document
description: "Verify mongoDB connection"
---

<!-- General notes regarding the API -->

# General Notes

- Verify `readyState` property of the mongoose connection

# Flow

<!-- Mermaid sequence diagram depicting the API flow  -->

```mermaid
sequenceDiagram
autonumber
participant c as Client
participant a as API

c->>a: Mongo ping
note over a: Check mongo connection
alt Connection healthy
a->>c: 204
else Connection unhealthy
a->>c: 500
end
```

# Method & URL

```
GET v1/general/health/mongo
```
