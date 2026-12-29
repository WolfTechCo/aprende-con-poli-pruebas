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
- **Vehículos:** ojos en el parabrisas y las ruedas en el mismo piso. En vista media, el diseño final está en `modelos/vehiculos/` (`poli-referencias`). De lado, la cara va en el tercio de adelante, con los dos ojos (el lejano al 70 %) y la boca en la parrilla.
- **Se muestra solo lo que se pregunta.** Al medir, va esa cosa sola con una línea punteada (`MO.cota`): la niña y el metro al lado eran tres medidas para una sola pregunta.
- La misma cosa va del mismo color en la pregunta y en la respuesta, y lo que se compara, a escala.
- **3D real:** solo donde el movimiento enseñe.

## Regla general: lo mejor del 3D y del 2D (dueño, 28-12)
1. **Forma y perspectiva:** salen del modelo 3D, nunca a ojo.
2. **Piezas importantes** (cara, luces, ruedas): con relieve y brillo, como en el 2D.
3. **Líneas interiores** (puertas, uniones): finas y del tono oscuro de la misma pieza, como en el 3D.
4. **Borde exterior, solo en la foto:** fino, parejo, del tono oscuro de cada parte y sin negro marcado. **En vivo (gira o se mueve), sin borde,** porque hace mirar el borde y no los detalles.
5. **Se reconoce a 48 px** y combina con un dibujo 2D al lado.
6. **Los detalles van en el modelo,** para que la foto y el vivo se vean iguales.
7. **Los detalles propios de cada modelo no se mezclan:** lo que distingue a un clásico no se le pone a un moderno.

**Vehículos:**
- **Luces:** en los clásicos, redondas, con aro claro, filete dorado y brillo; en el bus clásico, centradas en la franja. En los modernos, delgadas, sin aro, con borde dorado fino y siguiendo la curva de la carrocería. Siempre lejos de la boca.
- **Ojos:** casi negros, con brillos blancos grandes, y derechos aunque el parabrisas vaya inclinado.
- **Ruedas:** goma con grosor, aro gris y llanta clara; con tapa en los clásicos y con pernos en los modernos.
- **Puertas:** líneas sutiles y manilla. **Vidrios:** borde y un reflejo. **Espejos:** contorno cerrado.
- **Ruedas libres:** ninguna pieza pasa sobre el hueco de la rueda ni se sale de la carrocería. Se comprueba **girando el modelo**, no solo de frente (`huecos.js`).

**Hay un solo diseño final de cada vehículo:** `modelos/vehiculos/` de `poli-referencias`. Lo que ya está bien no se rehace; otros tipos se agregan cuando toque dibujarlos.

## ¿2D o foto del 3D? (piloto del 28-12)
- **Foto fija del 3D** (`foto3d.js`): dibujos nuevos en vista media o con volumen. Lo que ya está bien en 2D no se cambia.
- **2D:** de lado, figuras planas, íconos y lo que cambia de color.
- **3D en vivo:** solo premios o donde el movimiento enseñe.
- **Pasos:** foto de referencia → aprobar la forma y el modelo **desde el ángulo en que se usará** → crítica de otro agente sin contexto, a ciegas → máximo dos rondas con el dueño.
- **Nitidez:** la foto tiene más puntos que el tamaño más grande en que sale, contando las pantallas de alta resolución. Hoy ese máximo es 642 y las fotos son de 800. Se mira también a ese tamaño, no solo en celular.
- **Mirar en la foto:** luces lejos de la boca (si se acercan, parecen bigotes), boca con borde, línea pareja y que combine con un dibujo 2D al lado.

## Antes de mostrarlo
- `node docs/pruebas-pantallas/lamina-dibujos.js revisar` (ojos, cortes, piezas sueltas, bordes) y `mirar` (piezas que se topan o se ven pegadas).
- **Mirarlo en grande, en silueta y a 48 px:** ¿se reconoce?, ¿se parece al objeto real?, ¿se ve natural y armónico?, ¿tapa un número o la cara? Eso no lo mide una herramienta, y lo que falle no lo debe encontrar el dueño.
