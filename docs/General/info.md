---
# The text title of your document
title: Info

# The description of your document
description: "Fetch information about web server"
---

<!-- General notes regarding the API -->

# General Notes

- Latest git commit date must be in Indian time zone

# Flow

<!-- Mermaid sequence diagram depicting the API flow  -->

```mermaid
sequenceDiagram
autonumber
participant c as Client
participant a as API

c->>a: Get info
a->>c: 200
```

# Method & URL

```
GET v1/general/info
```

# Request

```
Headers
{
 x-aample-api-key: <string>, // 15-char-random-alphanumeric,
}
```

# Response

**2xx**

```
{
  "success": true,
  "message": <string>,
  "data": {
    "serviceName": <string>,
    "serviceVersion": <string>,
    "git": {
      "currentBranch": <string>,
      "latestHashShort": <string>,
      "latestCommitDate": <string>,
    },
    "environment": <string>
  }
}
```
