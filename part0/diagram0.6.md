# Diagram for ex. 0.6

```mermaid
sequenceDiagram
    participant browser
    participant server

    Note right of browser: The user adds a new note
    browser->>server: POST https://studies.cs.helsinki.fi/exampleapp/new_note_spa
    activate server
    server-->>browser: 201 Created
    deactivate server
```