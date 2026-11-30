{
  id: "v1_ChdnVzRGYThYQ0tPU2l6N3NQalpIb3lRSRIXZ1c0RmE4WENLT1NpejdzUGpaSG95UUk",
  status: "requires_action",
  usage: {
    total_tokens: 93,
    total_input_tokens: 74,
    input_tokens_by_modality: [
      {
        modality: "text",
        tokens: 74,
      }
    ],
    total_cached_tokens: 0,
    total_output_tokens: 19,
    total_tool_use_tokens: 0,
    total_thought_tokens: 0,
    initial_input_tokens: 74,
  },
  created: "2026-11-24T11:01:25Z",
  updated: "2026-11-24T11:01:25Z",
  service_tier: "standard",
  steps: [
    {
      signature: "EqkBCqYBAWkUfRPP/G1DKQUDnfUFSS35d/fBdMbY9pasxtIWjIzbWM03sDwcLutJrAOeXManhOZC4aEkcNKoPRw+xZn7lhWSbxath4kIgHABI2finZfkza83HVwlWJzrWmzDFvxhp2s9Gs9E+T+Mq1b5fRXbDBKWYH9Cy0gGUj4vDicrdyThl/1zel5vDZfOK3Y7EyfS5ATijVHS52TS7BBCynnux5NtnXD0sQ==",
      type: "thought",
    }, {
      id: "call_1775564236519278602",
      type: "function_call",
      name: "get_weather",
      arguments: {
        location: "Mountain View, CA",
      },
    }
  ],
  object: "interaction",
  model: "gemini-3.1-flash-lite",
  sdkHttpResponse: {
    headers: {
      "alt-svc": "h3=\":443\"; ma=2592000,h3-29=\":443\"; ma=2592000",
      "content-encoding": "gzip",
      "content-type": "application/json",
      date: "Tue, 24 Nov 2026 11:01:29 GMT",
      server: "scaffolding on HTTPServer2",
      "server-timing": "gfet4t7; dur=7585",
      "transfer-encoding": "chunked",
      vary: "Origin, X-Origin, Referer",
      "x-content-type-options": "nosniff",
      "x-frame-options": "SAMEORIGIN",
      "x-xss-protection": "0",
    },
    responseInternal: Response (0 KB) {
      ok: true,
      url: "https://generativelanguage.googleapis.com/v1/interactions",
      status: 200,
      statusText: "OK",
      headers: Headers {
        "content-type": "application/json",
        "vary": "Origin, X-Origin, Referer",
        "content-encoding": "gzip",
        "date": "Tue, 24 Nov 2026 11:01:29 GMT",
        "x-xss-protection": "0",
        "x-frame-options": "SAMEORIGIN",
        "x-content-type-options": "nosniff",
        "server-timing": "gfet4t7; dur=7585",
        "transfer-encoding": "chunked",
        "server": "scaffolding on HTTPServer2",
        "alt-svc": "h3=\":443\"; ma=2592000,h3-29=\":443\"; ma=2592000",
      },
      redirected: false,
      bodyUsed: true
    },
    json: [AsyncFunction: json],
  },
  continuation_ids: [ "v1_ChdnVzRGYThYQ0tPU2l6N3NQalpIb3lRSRIXZ1c0RmE4WENLT1NpejdzUGpaSG95UUk" ],
}
