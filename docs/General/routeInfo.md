---
# The text title of your document
title: Routes Info

# The description of your document
description: "Retrieve information about all routes"
---

# Flow

<!-- Mermaid sequence diagram depicting the API flow  -->

```mermaid
sequenceDiagram
autonumber
participant c as Client
participant a as API

c->>a: Get routes info
a->>c: 200
```

# Method & URL

```
v1/general/routeInfo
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
  "data": [
	{
		apiMethod: <string>,
		apiPath: <string>,
		authenticationExclusionType: <string>
	}
	...
	]
}
```
