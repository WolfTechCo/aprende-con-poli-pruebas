# Cómo dibujar en Aprende con Poli
Leer antes de dibujar o cambiar un dibujo. Lo que ya no funcionó está en `poli-referencias/planes/decisiones/dibujos.md`.

## ¿2D, foto 3D o 3D en vivo?
Esta es la única regla; reemplaza las del 23 y 24-12.

| Qué | Cuándo |
|---|---|
| **2D** | De lado, figuras planas, íconos, lo que cambia de color, y lo chico o que se cuenta |
| **Foto 3D** (imagen quieta) | Dibujos nuevos en vista media o con volumen |
| **3D en vivo** (gira o se mueve) | Solo premios o donde el movimiento enseñe |

Lo que ya está bien no se rehace. Para lo que tiene un diseño final, se parte de él: `modelos/` de `poli-referencias`.

## Pasos
1. **Foto de referencia** del objeto real.
2. **Solo la forma:** la silueta, cada parte por separado y el armado, sin que se topen. En 3D, en gris y desde el ángulo en que se usará. **El dueño la aprueba antes de seguir.** (*)
3. **Terminado:** las uniones (una sola silueta donde se tocan), la luz, el color, la cara y los detalles.
4. **Crítica a ciegas** de otro agente, sin contexto. (*)
5. **Máximo dos rondas con el dueño.** Si no sale, se cambia de método o de objeto.

(*) Vale para foto 3D, 3D en vivo y dibujos 2D grandes, con cara o difíciles. Los 2D chicos o simples, como íconos y fichas, avanzan solos con la revisión a ojo.

## Estilo, para todo
- **Gel 3D:** lindos, redondeados, con relieve, colores vivos y mucha variedad del mundo. Molde: `docs/pruebas-pantallas/boceto-gel.js`. Es la base, no una camisa de fuerza; si se sale de ella, explicar por qué.
- **Se reconoce al tiro,** porque el niño no debe adivinar qué es: nada de formas genéricas con cara. Cada línea tiene un porqué.
- **Caras:** los animales siempre; los objetos, si tiene un lugar natural, se alcanza a ver en celular y aporta. Lo que cobra vida es amistoso: ojos grandes y tranquilos y sonrisa simple, sin dientes ni cejas de enojo.
- **Vistas:** media (tres cuartos) para casi todo, de lado lo que se mide, de frente las figuras planas. Animales de lado, un solo ojo; con pico no va boca; alas y brazos nacen del cuerpo.
- **Se muestra solo lo que se pregunta.** Al medir, va esa cosa sola con una línea punteada (`MO.cota`): la niña y el metro al lado eran tres medidas para una sola pregunta.
- La misma cosa va del mismo color en la pregunta y en la respuesta, y lo que se compara, a escala.
- **Piezas importantes** (cara, luces, ruedas): con relieve y brillo; la boca, con borde. **Líneas interiores:** finas y del tono oscuro de la misma pieza.
- **Los detalles propios de cada modelo no se mezclan:** lo que distingue a un clásico no se le pone a un moderno.

## Solo para foto 3D y 3D en vivo
- **La forma y la perspectiva salen del modelo,** nunca a ojo. Los detalles también van en el modelo, para que la foto y el vivo se vean iguales.
- **Borde exterior:** en la foto, fino, parejo, del tono oscuro de cada parte y sin negro marcado. En vivo, sin borde, porque hace mirar el borde y no los detalles.
- **Se comprueba girando el modelo,** no solo de frente.
- **Nitidez:** la foto tiene más puntos que el tamaño más grande en que sale, contando las pantallas de alta resolución. Se mira también a ese tamaño.
- Se saca con `foto3d.js`. Lo propio de los vehículos está en `modelos/vehiculos/LEEME.md`.

## Antes de mostrarlo
- `node docs/pruebas-pantallas/lamina-dibujos.js revisar` (ojos, cortes, piezas sueltas, bordes) y `mirar` (piezas que se topan o se ven pegadas).
- **Mirarlo en grande, en silueta, a 48 px y al lado de un dibujo 2D:** ¿se reconoce?, ¿se parece al objeto real?, ¿se ve natural y armónico?, ¿combina?, ¿tapa un número o la cara? Eso no lo mide una herramienta, y lo que falle no lo debe encontrar el dueño.
