# Cómo dibujar en Aprende con Poli
Leer antes de dibujar o cambiar un dibujo. Lo que ya no funcionó está en `poli-referencias/planes/decisiones/dibujos.md`.

## Orden
1. La silueta del cuerpo, con las proporciones del objeto real.
2. Cada parte por separado.
3. Armar, sin que se topen.
4. Al final, las uniones (una sola silueta donde se tocan), la luz y los detalles.

## Estilo
- **Gel 3D:** lindos, redondeados, con relieve, colores vivos y mucha variedad del mundo. Molde: `docs/pruebas-pantallas/boceto-gel.js`. Es la base, no una camisa de fuerza; si se sale de ella, explicar por qué.
- **Se reconoce al tiro,** porque el niño no debe adivinar qué es: nada de formas genéricas con cara. Cada línea tiene un porqué.
- **Caras:** los animales siempre; los objetos, si tiene un lugar natural, se alcanza a ver en celular y aporta. Lo que cobra vida es amistoso: ojos grandes y tranquilos y sonrisa simple, sin dientes ni cejas de enojo.
- **Vistas:** media (tres cuartos) para casi todo, de lado lo que se mide, de frente las figuras planas. Animales de lado, un solo ojo; con pico no va boca; alas y brazos nacen del cuerpo.
- **Vehículos:** ojos en el parabrisas y las ruedas en el mismo piso. En vista media se calculan con `vistas.js`. De lado, la cara va en el tercio de adelante, con los dos ojos (el lejano al 70 %) y la boca en la parrilla.
- **Se muestra solo lo que se pregunta.** Al medir, va esa cosa sola con una línea punteada (`MO.cota`): la niña y el metro al lado eran tres medidas para una sola pregunta.
- La misma cosa va del mismo color en la pregunta y en la respuesta, y lo que se compara, a escala.
- **3D real:** solo donde el movimiento enseñe.

## ¿2D o foto del 3D? (piloto del 28-12)
- **Foto fija del 3D** (`foto3d.js`): dibujos nuevos en vista media o con volumen. Lo que ya está bien en 2D no se cambia.
- **2D:** de lado, figuras planas, íconos y lo que cambia de color.
- **3D en vivo:** solo premios o donde el movimiento enseñe.
- **Pasos:** foto de referencia → aprobar la forma y el modelo **desde el ángulo en que se usará** → crítica de otro agente sin contexto, a ciegas → máximo dos rondas con el dueño.
- **Mirar en la foto:** luces ovaladas y lejos de la boca (alargadas parecen bigotes), boca con borde, línea pareja y que combine con un dibujo 2D al lado.

## Antes de mostrarlo
- `node docs/pruebas-pantallas/lamina-dibujos.js revisar` (ojos, cortes, piezas sueltas, bordes) y `mirar` (piezas que se topan o se ven pegadas).
- **Mirarlo en grande, en silueta y a 48 px:** ¿se reconoce?, ¿se parece al objeto real?, ¿se ve natural y armónico?, ¿tapa un número o la cara? Eso no lo mide una herramienta, y lo que falle no lo debe encontrar el dueño.
