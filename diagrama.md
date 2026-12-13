
# Diagrama de flujo del juego

```mermaid
flowchart TD
    A([Inicio]) --> B[Presentación del juego]
    B --> C[Introducción a la boutique]
    C --> D[Resolver el puzle]
    D --> E{¿Puzle correcto?}

    E -- No --> F[Mostrar errores]
    F --> D

    E -- Sí --> G[Presentar el encargo de la clienta]
    G --> H[Elegir y colocar decoraciones]
    H --> I[La clienta reacciona]
    I --> J[Confirmar escaparate]
    J --> K{¿Pedido correcto?}

    K -- No --> L[Mostrar reacción negativa]
    L --> M{¿Se ha alcanzado el límite?}
    M -- No --> H
    M -- Sí --> N([Derrota])

    K -- Sí --> O([Victoria])

    N --> P[Pantalla de resultados]
    O --> P
    P --> Q{¿Volver a jugar?}
    Q -- Sí --> G
    Q -- No --> R([Fin])
```
