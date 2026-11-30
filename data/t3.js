window.STUDY.topics.push({
  id: "densidad",
  sym: "De", num: 3,
  title: "Masa, volumen y densidad",
  unit: "Unidad 1 · De las ideas a la materia",
  color: "#7fd6ee",
  intro: "Mide masas y volúmenes, calcula densidades y úsalas para identificar sustancias y predecir qué flota.",
  gens: ["dens"], labs: ["float"],

  lessons: [
    {
      title: "Materia y masa",
      body: `<p>La <b>materia</b> es todo aquello que ocupa un volumen y tiene una masa. El agua, el aire, la madera o tu cuerpo son materia. La luz, el sonido o las ondas wifi no lo son.</p>
<p>La <b>masa</b> indica cuánta materia contiene un cuerpo. Su unidad en el Sistema Internacional (SI) es el <b>kilogramo (kg)</b>. En el laboratorio usarás mucho el gramo: 1 kg = 1000 g.</p>
<p>La masa se mide con la <b>balanza</b>:</p>
<ul><li><b>Sólido</b>: enciende la balanza, coloca un vidrio de reloj, pulsa <b>Tara</b>, comprueba que marca 0 y añade el sólido.</li>
<li><b>Líquido</b>: coloca el recipiente vacío, pulsa Tara y vierte el líquido. La balanza descuenta el recipiente y marca solo el líquido.</li></ul>
<div class="warn">Si no taras, estás sumando la masa del recipiente a la de la sustancia.</div>`
    },
    {
      title: "El volumen y cómo se mide en los líquidos",
      body: `<p>El <b>volumen</b> de un cuerpo es el espacio que ocupa. En el SI se mide en <b>metros cúbicos (m³)</b>: un cubo de 1 m de lado. En el día a día usamos el <b>litro (L)</b>.</p>
<table><tr><th>Equivalencia</th><th>Para qué te sirve</th></tr>
<tr><td>1 m³ = 1000 L</td><td>pasar litros al SI</td></tr>
<tr><td>1 L = 1 dm³</td><td>unir litros y unidades cúbicas</td></tr>
<tr><td>1 mL = 1 cm³</td><td>leer una probeta en cm³</td></tr></table>
<p>El volumen de un líquido se mide con una <b>probeta graduada</b>. Los recipientes <b>graduados</b> tienen una escala; los <b>aforados</b>, una única marca.</p>
<p>La superficie del líquido se curva junto al vidrio: es el <b>menisco</b>.</p>
<div class="tip">Pon los ojos a la altura del líquido. Si el menisco es cóncavo (hundido en el centro), lee el fondo de la curva. Si es convexo, lee el punto más alto.</div>`
    },
    {
      title: "El volumen de los sólidos",
      body: `<p><b>Sólidos regulares.</b> Mides sus dimensiones y aplicas una fórmula:</p>
<ul><li>Ortoedro (caja): V = a · b · c</li>
<li>Cilindro: V = π · r² · h</li>
<li>Esfera: V = 4/3 · π · r³</li></ul>
<p><b>Sólidos irregulares.</b> Una piedra o una llave no tienen fórmula. Se usa el <b>desplazamiento de agua</b>:</p>
<ol><li>Echa agua en una probeta y anota el volumen inicial.</li>
<li>Introduce el sólido con cuidado, hasta que quede cubierto.</li>
<li>Lee el volumen final.</li>
<li>Resta.</li></ol>
<span class="formula">V<sub>sólido</sub> = V<sub>final</sub> − V<sub>inicial</sub></span>
<div class="tip">El agua marca 22 mL. Metes una piedra y sube a 26 mL. La piedra ocupa 26 − 22 = 4 mL = 4 cm³.</div>
<div class="warn">Si el sólido flota, empújalo con una varilla hasta sumergirlo del todo. Si no, mides solo una parte.</div>`
    },
    {
      title: "La densidad",
      body: `<p>Un kilo de paja y un kilo de plomo tienen la misma masa, pero la paja ocupa muchísimo más. La materia del plomo está más «apretada».</p>
<p>La <b>densidad</b> es la relación entre la masa de un cuerpo y el volumen que ocupa. Te dice cuánta masa hay en cada unidad de volumen.</p>
<span class="formula">d = m / V</span>
<p>De la misma fórmula salen las otras dos:</p>
<ul><li>Masa: <b>m = d · V</b></li>
<li>Volumen: <b>V = m / d</b></li></ul>
<p>Dos ideas para razonar sin calculadora:</p>
<ul><li>Más masa en el mismo volumen: más densidad.</li>
<li>La misma masa en menos volumen: más densidad.</li></ul>
<div class="tip">Una tuerca tiene 39,5 g y ocupa 5 cm³. Su densidad es d = 39,5 g / 5 cm³ = 7,9 g/cm³. Cada centímetro cúbico de esa tuerca tiene 7,9 g.</div>`
    },
    {
      title: "Unidades de densidad y cómo cambiarlas",
      body: `<p>La unidad de densidad es siempre una unidad de masa dividida entre una de volumen. En el SI es el <b>kg/m³</b>, pero en clase se usa mucho el <b>g/cm³</b>.</p>
<p>Estas valen lo mismo:</p>
<p><b>1 g/cm³ = 1 g/mL = 1 kg/L = 1000 kg/m³</b></p>
<p>El cambio se hace con factores de conversión, uno para la masa y otro para el volumen:</p>
<p>2,7 g/cm³ · (1 kg / 1000 g) · (1 000 000 cm³ / 1 m³) = 2700 kg/m³</p>
<div class="tip">Atajo: de g/cm³ a kg/m³ multiplicas por 1000. De kg/m³ a g/cm³ divides entre 1000. El agua: 1 g/cm³ = 1000 kg/m³.</div>
<div class="warn">Antes de usar la fórmula, las unidades tienen que encajar. Si la densidad está en g/cm³, la masa va en g y el volumen en cm³. Si te dan 16,5 kg, pásalos primero a 16 500 g.</div>`
    },
    {
      title: "Una propiedad que identifica a cada sustancia",
      body: `<p>La masa y el volumen son <b>propiedades extensivas</b>: dependen de la cantidad de sustancia. No sirven para saber de qué está hecho algo.</p>
<p>La densidad es una <b>propiedad intensiva</b>: no depende de la cantidad. Un clavo de hierro y una viga de hierro tienen la misma densidad. Además es <b>específica</b> (característica): cada sustancia tiene la suya.</p>
<table><tr><th>Sustancia</th><th>Densidad (g/cm³)</th></tr>
<tr><td>Alcohol</td><td>0,79</td></tr>
<tr><td>Agua</td><td>1,0</td></tr>
<tr><td>Aluminio</td><td>2,7</td></tr>
<tr><td>Hierro</td><td>7,8</td></tr>
<tr><td>Cobre</td><td>8,9</td></tr></table>
<p>Para identificar un material: mides su masa, mides su volumen, calculas d y buscas el valor en la tabla.</p>
<div class="warn">Si cortas una esfera de hierro por la mitad, la masa baja a la mitad y el volumen también. La densidad no cambia: sigue siendo hierro.</div>`
    },
    {
      title: "La gráfica masa-volumen",
      body: `<p>Si mides varias piezas del <b>mismo material</b> y representas la masa (eje vertical) frente al volumen (eje horizontal), los puntos quedan en una <b>recta que pasa por el origen</b>. Masa y volumen son directamente proporcionales.</p>
<svg viewBox="0 0 300 190" width="300" role="img" aria-label="Gráfica masa-volumen con tres rectas">
<line x1="40" y1="160" x2="285" y2="160" stroke="#1b2440" stroke-width="1.5"/>
<line x1="40" y1="160" x2="40" y2="15" stroke="#1b2440" stroke-width="1.5"/>
<line x1="40" y1="160" x2="175" y2="20" stroke="#1b2440" stroke-width="2"/>
<line x1="40" y1="160" x2="280" y2="84" stroke="#1b2440" stroke-width="2" stroke-dasharray="6 3"/>
<line x1="40" y1="160" x2="280" y2="132" stroke="#1b2440" stroke-width="2" stroke-dasharray="2 3"/>
<text x="180" y="24" font-size="11" fill="#1b2440">cobre (8,9)</text>
<text x="205" y="88" font-size="11" fill="#1b2440">aluminio (2,7)</text>
<text x="225" y="152" font-size="11" fill="#1b2440">agua (1)</text>
<text x="200" y="178" font-size="11" fill="#1b2440">Volumen (cm³)</text>
<text x="4" y="12" font-size="11" fill="#1b2440">Masa (g)</text>
</svg>
<p>La <b>pendiente</b> de la recta es la densidad. Elige un punto cualquiera de la recta y divide su masa entre su volumen.</p>
<ul><li>Recta más inclinada: sustancia más densa.</li>
<li>Puntos de piezas distintas sobre la misma recta: mismo material.</li></ul>
<div class="warn">Mira siempre qué hay en cada eje. En la práctica de las piezas de cobre la masa iba en el eje horizontal: también sale una recta por el origen, pero entonces la densidad es masa (eje X) entre volumen (eje Y).</div>`
    },
    {
      title: "¿Flota o se hunde?",
      body: `<p>Para saber si algo flota no mires solo su masa ni solo su tamaño. Compara <b>densidades</b>:</p>
<ul><li>d<sub>sólido</sub> &lt; d<sub>líquido</sub>: <b>flota</b>.</li>
<li>d<sub>sólido</sub> &gt; d<sub>líquido</sub>: <b>se hunde</b>.</li>
<li>Si son casi iguales, se queda a media altura.</li></ul>
<p>El agua tiene 1 g/cm³ (1000 kg/m³). Muchas maderas son menos densas y flotan; los metales son más densos y se hunden.</p>
<p>Los líquidos <b>inmiscibles</b> (que no se mezclan) forman capas: el más denso abajo.</p>
<svg viewBox="0 0 260 150" width="260" role="img" aria-label="Probeta con tres capas de líquido y cuatro sólidos">
<rect x="30" y="10" width="70" height="40" fill="#eaf6fb" stroke="#1b2440"/>
<rect x="30" y="50" width="70" height="40" fill="#fde9a6" stroke="#1b2440"/>
<rect x="30" y="90" width="70" height="40" fill="#cfe6f7" stroke="#1b2440"/>
<circle cx="50" cy="10" r="6" fill="#ffffff" stroke="#1b2440"/>
<circle cx="78" cy="50" r="6" fill="#ffffff" stroke="#1b2440"/>
<circle cx="52" cy="90" r="6" fill="#ffffff" stroke="#1b2440"/>
<circle cx="80" cy="123" r="6" fill="#1b2440" stroke="#1b2440"/>
<text x="110" y="34" font-size="11" fill="#1b2440">alcohol: 0,79 g/mL</text>
<text x="110" y="74" font-size="11" fill="#1b2440">aceite: 0,92 g/mL</text>
<text x="110" y="114" font-size="11" fill="#1b2440">agua: 1,00 g/mL</text>
</svg>
<div class="tip">Un sólido macizo baja hasta encontrar un líquido más denso que él. Con d = 0,95 g/cm³ atraviesa el alcohol y el aceite y se queda sobre el agua, entre el aceite y el agua.</div>`
    },
    {
      title: "Los 8 pasos para resolver un problema",
      body: `<p>En clase los problemas se resuelven siempre con estos pasos:</p>
<ol><li><b>Lee</b> el enunciado.</li>
<li><b>Anota los datos</b> con magnitud, valor y unidad: m = 2,5 kg. Lo que no sabes, con un interrogante: d = ?</li>
<li><b>Identifica</b> qué te piden.</li>
<li><b>Apunta la fórmula</b> necesaria.</li>
<li><b>Comprueba las unidades.</b> Si no encajan, cámbialas con factores de conversión.</li>
<li><b>Sustituye</b> los valores en la fórmula y calcula.</li>
<li><b>Da el resultado</b> con magnitud, valor redondeado a dos decimales y unidad: V = 0,19 m³.</li>
<li><b>Comprueba</b> que has calculado lo que pedía el problema.</li></ol>
<div class="tip">Truco del cartel: no olvides escribir siempre las unidades. Si el enunciado dice «en el Sistema Internacional», subráyalo: masa en kg, volumen en m³ y densidad en kg/m³.</div>
<div class="warn">Redondea solo al final. 26 / 3 = 8,666… se escribe 8,67, no 8,66.</div>`
    },
    {
      title: "Ejemplo resuelto tipo examen",
      body: `<p><i>Una pieza metálica de 0,267 kg se introduce en una probeta con 50 mL de agua. El nivel sube hasta 80 mL. Calcula su densidad en g/cm³ e indica de qué metal es (aluminio 2,7; hierro 7,8; cobre 8,9 g/cm³).</i></p>
<p><b>Datos</b></p>
<ul><li>m = 0,267 kg</li>
<li>V<sub>inicial</sub> = 50 mL; V<sub>final</sub> = 80 mL</li>
<li>d = ? (en g/cm³)</li></ul>
<p><b>Unidades</b></p>
<ul><li>m = 0,267 kg · (1000 g / 1 kg) = 267 g</li>
<li>V = 80 mL − 50 mL = 30 mL = 30 cm³</li></ul>
<p><b>Fórmula y sustitución</b></p>
<span class="formula">d = m / V</span>
<p>d = 267 g / 30 cm³ = 8,9 g/cm³</p>
<p><b>Resultado:</b> d = 8,90 g/cm³. Coincide con la tabla: la pieza es de <b>cobre</b>.</p>
<div class="warn">Errores que quitan puntos: dividir 0,267 entre 30 sin pasar a gramos, usar 80 mL como volumen de la pieza y dejar el resultado sin unidad.</div>`
    }
  ],

  cards: [
    ["¿Qué es la materia?", "Todo aquello que ocupa un volumen y tiene una masa."],
    ["¿Qué es la masa?", "La característica de un cuerpo que indica cuánta materia contiene. Se mide con la balanza."],
    ["Unidad de masa en el SI", "El kilogramo (kg). 1 kg = 1000 g."],
    ["¿Para qué sirve el botón Tara?", "Pone la balanza a 0 con el recipiente encima, para medir solo la masa de la sustancia."],
    ["¿Qué es el volumen?", "El espacio que ocupa un cuerpo."],
    ["Unidad de volumen en el SI", "El metro cúbico (m³). 1 m³ = 1000 L."],
    ["¿A qué equivalen 1 L y 1 mL en unidades cúbicas?", "1 L = 1 dm³ y 1 mL = 1 cm³."],
    ["¿Qué diferencia hay entre un recipiente graduado y uno aforado?", "El graduado tiene una escala y mide varios volúmenes. El aforado tiene una única marca y mide un solo volumen."],
    ["¿Cómo se lee un menisco cóncavo?", "Con los ojos a la altura del líquido, se toma el nivel del fondo de la curva."],
    ["Volumen de un ortoedro y de un cilindro", "Ortoedro: V = a · b · c. Cilindro: V = π · r² · h."],
    ["¿Cómo se mide el volumen de un sólido irregular?", "Por desplazamiento de agua en una probeta: V = V final − V inicial."],
    ["¿Qué es la densidad?", "La relación entre la masa de un cuerpo y el volumen que ocupa."],
    ["Fórmula de la densidad", "d = m / V"],
    ["¿Cómo se despejan la masa y el volumen?", "m = d · V y V = m / d."],
    ["Unidades de densidad", "En el SI, kg/m³. Muy habitual: g/cm³. También g/mL y kg/L."],
    ["¿Cómo pasas de g/cm³ a kg/m³?", "Multiplicas por 1000. Al revés, divides entre 1000. Ejemplo: 2,7 g/cm³ = 2700 kg/m³."],
    ["¿Qué diferencia hay entre propiedad extensiva e intensiva?", "La extensiva depende de la cantidad de sustancia (masa, volumen). La intensiva no (densidad)."],
    ["¿Por qué la densidad es una propiedad específica?", "Porque cada sustancia tiene su valor característico, que sirve para identificarla."],
    ["Densidad del agua", "1 g/cm³ = 1 g/mL = 1 kg/L = 1000 kg/m³."],
    ["¿Cuándo flota un sólido macizo en un líquido?", "Cuando es menos denso que el líquido. Si es más denso, se hunde."],
    ["¿Cómo se ordenan los líquidos inmiscibles en una probeta?", "Por densidad: el más denso abajo y el menos denso arriba."],
    ["¿Cómo es la gráfica masa-volumen de una sustancia?", "Una recta que pasa por el origen. Con la masa en el eje vertical, su pendiente es la densidad."],
    ["¿Cómo se da el resultado final de un problema?", "Magnitud, valor redondeado a dos decimales y unidad. Ejemplo: d = 8,67 kg/m³."],
    ["Wolframio: la cara y la cruz", "Metal muy duro que aguanta altas temperaturas (herramientas, bisturís). Su minería da empleo, pero daña el medio ambiente."]
  ],

  questions: [
    // ---------- mc (14) ----------
    { t: "mc", q: "¿Cuál de estos ejemplos NO es materia?",
      o: ["El sonido", "El aire", "El agua", "La madera"], a: 0,
      e: "La materia tiene masa y ocupa un volumen. El aire también es materia, aunque no lo veas. El sonido, la luz o las ondas wifi no lo son." },
    { t: "mc", q: "Vas a medir la masa de un líquido. ¿Para qué pulsas «Tara» con el vaso vacío sobre la balanza?",
      o: ["Para que la balanza descuente la masa del vaso y marque solo la del líquido", "Para que la balanza mida el volumen del líquido", "Para encender la balanza", "Para sumar la masa del vaso a la del líquido"], a: 0,
      e: "Al tarar, la balanza marca 0 con el recipiente encima. Lo que marque después es solo la masa del líquido." },
    { t: "mc", q: "El agua de una probeta forma un menisco cóncavo (hundido en el centro). ¿Cómo lees el volumen?",
      o: ["Con los ojos a la altura del líquido, en el fondo de la curva", "Mirando desde arriba, en el borde más alto del líquido", "Con los ojos a la altura del líquido, en el borde que toca el vidrio", "Mirando desde abajo, en el fondo de la curva"], a: 0,
      e: "La vista debe estar a la altura de la superficie. En un menisco cóncavo se toma el nivel del fondo; en uno convexo, el del punto más alto." },
    { t: "mc", q: "¿Qué tiene de especial un matraz aforado?",
      o: ["Tiene una única marca y sirve para preparar un volumen concreto", "Tiene una escala completa y mide cualquier volumen", "Tiene una llave de paso para dejar caer el líquido poco a poco", "Sirve para medir la masa de los líquidos"], a: 0,
      e: "Los recipientes aforados tienen una sola marca (un solo volumen). Los graduados, como la probeta, tienen una escala." },
    { t: "mc", q: "Quieres medir por desplazamiento el volumen de un tapón de corcho, pero flota en el agua de la probeta. ¿Qué haces?",
      o: ["Lo empujo con una varilla fina hasta sumergirlo del todo y leo el volumen final", "Leo el volumen final tal como está, flotando", "Añado más agua hasta que el corcho quede cubierto", "No se puede medir: uso la masa en su lugar"], a: 0,
      e: "El agua solo sube lo que ocupa la parte sumergida. Para medir todo el volumen, el sólido tiene que estar completamente sumergido." },
    { t: "mc", q: "Una pieza metálica tiene una masa de 31,2 g. La metes en una probeta con 20 mL de agua y el nivel sube hasta 24 mL. Tabla de densidades (g/cm³): aluminio 2,7; hierro 7,8; cobre 8,9; plata 10,5. ¿De qué metal es?",
      o: ["Hierro", "Aluminio", "Cobre", "Plata"], a: 0,
      e: "V = 24 − 20 = 4 mL = 4 cm³. d = m / V = 31,2 g / 4 cm³ = 7,8 g/cm³, que es la densidad del hierro." },
    { t: "mc", q: "Una esfera maciza de hierro tiene una densidad de 7,8 g/cm³. La cortas por la mitad. ¿Qué densidad tiene cada mitad?",
      o: ["7,8 g/cm³", "3,9 g/cm³", "15,6 g/cm³", "Depende de la forma del corte"], a: 0,
      e: "La masa se reduce a la mitad, pero el volumen también. La densidad es una propiedad intensiva: no depende de la cantidad de hierro." },
    { t: "mc", q: "Conoces la masa y la densidad de un objeto. ¿Con qué expresión calculas su volumen?",
      o: ["V = m / d", "V = d / m", "V = m · d", "V = d − m"], a: 0,
      e: "De d = m / V se despeja V = m / d. Compruébalo con las unidades: g entre g/cm³ da cm³." },
    { t: "mc", q: "¿A cuánto equivale 1 g/cm³?",
      o: ["1000 kg/m³", "0,001 kg/m³", "100 kg/m³", "1 kg/m³"], a: 0,
      e: "1 g/cm³ · (1 kg / 1000 g) · (1 000 000 cm³ / 1 m³) = 1000 kg/m³. Es la densidad del agua." },
    { t: "mc", q: "Datos de un problema: m = 16,5 kg de cobre y d = 8,9 g/cm³. Te piden el volumen. ¿Qué haces antes de sustituir en la fórmula?",
      o: ["Paso la masa a gramos: 16 500 g", "Nada: divido 16,5 entre 8,9", "Multiplico 16,5 por 8,9", "Paso la masa a miligramos"], a: 0,
      e: "La densidad está en g/cm³, así que la masa debe ir en g. V = 16 500 g / 8,9 g/cm³ = 1853,93 cm³." },
    { t: "mc", q: "En una gráfica con la masa en el eje vertical y el volumen en el horizontal hay dos rectas que pasan por el origen. La recta A pasa por el punto (10 cm³, 89 g) y la recta B por (10 cm³, 27 g). ¿Qué afirmación es correcta?",
      o: ["La sustancia A es más densa que la B", "La sustancia B es más densa que la A", "Tienen la misma densidad porque las dos rectas pasan por el origen", "No se puede comparar sin conocer la forma de los objetos"], a: 0,
      e: "d<sub>A</sub> = 89 / 10 = 8,9 g/cm³ y d<sub>B</sub> = 27 / 10 = 2,7 g/cm³. Con la masa en vertical, la recta más inclinada es la de la sustancia más densa." },
    { t: "mc", q: "En la práctica de las piezas de la calefacción mides la masa y el volumen de varias piezas de distinto tamaño. Al representarlas, todos los puntos quedan sobre una misma recta que pasa por el origen. ¿Qué demuestra?",
      o: ["Que todas las piezas son de la misma sustancia: su densidad es constante", "Que las piezas grandes son más densas que las pequeñas", "Que todas las piezas tienen la misma masa", "Que el volumen no depende de la masa"], a: 0,
      e: "Si masa y volumen son directamente proporcionales, m / V vale lo mismo en todas las piezas. Esa densidad constante (unos 8,9 g/cm³) indica que son de cobre." },
    { t: "mc", q: "Densidades de algunos gases (kg/m³): aire 1,2; helio 0,17; dióxido de carbono 1,8; butano 2,5. ¿Con cuál de estos gases llenarías un globo para que suba en el aire?",
      o: ["Helio", "Dióxido de carbono", "Butano"], a: 0,
      e: "Sube lo que es menos denso que el aire. Solo el helio (0,17 kg/m³) está por debajo de 1,2 kg/m³." },
    { t: "mc", q: "Durante la Segunda Guerra Mundial el wolframio de Galicia era muy buscado. ¿Por qué?",
      o: ["Porque daba dureza al acero de los blindajes y de las puntas de los proyectiles", "Porque es un metal muy ligero que flota en el agua", "Porque se usaba como combustible de los tanques", "Porque servía para fabricar monedas"], a: 0,
      e: "El wolframio destaca por su gran dureza y por aguantar temperaturas muy altas. Hoy se usa en herramientas de corte e instrumental quirúrgico." },

    // ---------- tf (6) ----------
    { t: "tf", q: "Un litro de aceite y un litro de leche tienen el mismo volumen, pero no tienen por qué tener la misma masa.", a: true,
      e: "El volumen es el mismo (1 L). La masa depende de la densidad de cada líquido, y no es igual." },
    { t: "tf", q: "Si triplicas la masa de un trozo de aluminio añadiendo más aluminio, su densidad también se triplica.", a: false,
      e: "Al triplicar la masa se triplica también el volumen. La densidad es una propiedad intensiva y específica: sigue siendo la del aluminio." },
    { t: "tf", q: "1 mL equivale a 1 cm³.", a: true,
      e: "Como 1 L = 1 dm³ = 1000 cm³, la milésima parte de un litro (1 mL) es 1 cm³. Por eso g/mL y g/cm³ valen lo mismo." },
    { t: "tf", q: "Un objeto macizo flota en el agua siempre que su masa sea pequeña.", a: false,
      e: "No depende solo de la masa ni solo del volumen, sino de la densidad. Un clavo pequeño de hierro se hunde y un tronco grande flota." },
    { t: "tf", q: "La masa de un objeto basta para saber de qué sustancia está hecho.", a: false,
      e: "La masa es una propiedad extensiva: depende de la cantidad. Para identificar una sustancia se usa una propiedad específica, como la densidad." },
    { t: "tf", q: "En el Sistema Internacional la densidad se expresa en g/cm³.", a: false,
      e: "En el SI la masa va en kg y el volumen en m³, así que la densidad se expresa en kg/m³. El g/cm³ es muy habitual, pero no es la unidad del SI." },

    // ---------- num (12) ----------
    { t: "num", q: "Un bloque macizo de una aleación ocupa 500 cm³ y tiene una masa de 1,35 kg. Calcula su densidad en el Sistema Internacional (kg/m³).", a: 2700, tol: 0.01, u: "kg/m³",
      e: "Datos: m = 1,35 kg; V = 500 cm³ · (1 m³ / 1 000 000 cm³) = 0,0005 m³. Fórmula: d = m / V. Sustitución: d = 1,35 kg / 0,0005 m³ = 2700 kg/m³." },
    { t: "num", q: "Una probeta contiene 40 mL de agua. Introduces una pieza de 54,6 g y el nivel sube hasta 47 mL. Calcula la densidad de la pieza en g/cm³.", a: 7.8, tol: 0.01, u: "g/cm³",
      e: "Datos: m = 54,6 g; V = 47 mL − 40 mL = 7 mL = 7 cm³. Fórmula: d = m / V. Sustitución: d = 54,6 g / 7 cm³ = 7,8 g/cm³ (hierro)." },
    { t: "num", q: "Una barra de cobre tiene un volumen de 0,04 dL. La densidad del cobre es 8,9 g/cm³. ¿Qué masa tiene la barra, en gramos?", a: 35.6, tol: 0.01, u: "g",
      e: "Datos: V = 0,04 dL · (1 L / 10 dL) · (1000 cm³ / 1 L) = 4 cm³; d = 8,9 g/cm³. Fórmula: m = d · V. Sustitución: m = 8,9 g/cm³ · 4 cm³ = 35,6 g." },
    { t: "num", q: "Un mecánico tiene una pieza de aluminio de 5,4 kg. La densidad del aluminio es 2,7 g/cm³. ¿Qué volumen ocupa la pieza, en cm³?", a: 2000, tol: 0.01, u: "cm³",
      e: "Datos: m = 5,4 kg · (1000 g / 1 kg) = 5400 g; d = 2,7 g/cm³. Fórmula: V = m / d. Sustitución: V = 5400 g / 2,7 g/cm³ = 2000 cm³." },
    { t: "num", q: "Un globo contiene 300 g de aire. La densidad del aire es 1,2 kg/m³. ¿Qué volumen ocupa el aire del globo, en m³?", a: 0.25, tol: 0.01, u: "m³",
      e: "Datos: m = 300 g · (1 kg / 1000 g) = 0,3 kg; d = 1,2 kg/m³. Fórmula: V = m / d. Sustitución: V = 0,3 kg / 1,2 kg/m³ = 0,25 m³." },
    { t: "num", q: "Un bloque con forma de ortoedro mide 5 cm de largo, 4 cm de ancho y 2 cm de alto. Su masa es 108 g. Calcula su densidad en g/cm³.", a: 2.7, tol: 0.01, u: "g/cm³",
      e: "Datos: V = a · b · c = 5 cm · 4 cm · 2 cm = 40 cm³; m = 108 g. Fórmula: d = m / V. Sustitución: d = 108 g / 40 cm³ = 2,7 g/cm³ (aluminio)." },
    { t: "num", q: "En una gráfica masa-volumen (masa en el eje vertical), la recta de un metal pasa por el origen y por el punto (8 cm³, 84 g). ¿Cuál es la densidad del metal, en g/cm³?", a: 10.5, tol: 0.01, u: "g/cm³",
      e: "La pendiente de la recta es la densidad. Datos del punto: m = 84 g; V = 8 cm³. d = m / V = 84 g / 8 cm³ = 10,5 g/cm³." },
    { t: "num", q: "En una gráfica masa-volumen, la recta de un material pasa por el origen y por el punto (5 cm³, 39 g). ¿Qué masa tendrá una pieza de 12 cm³ de ese material, en gramos?", a: 93.6, tol: 0.01, u: "g",
      e: "Primero la densidad: d = 39 g / 5 cm³ = 7,8 g/cm³. Después m = d · V = 7,8 g/cm³ · 12 cm³ = 93,6 g." },
    { t: "num", q: "La densidad del cobre es 8,9 g/cm³. Exprésala en kg/m³.", a: 8900, tol: 1e-6, u: "kg/m³",
      e: "8,9 g/cm³ · (1 kg / 1000 g) · (1 000 000 cm³ / 1 m³) = 8900 kg/m³. Atajo: multiplicar por 1000." },
    { t: "num", q: "La densidad del alcohol es 790 kg/m³. Exprésala en g/cm³.", a: 0.79, tol: 1e-6, u: "g/cm³",
      e: "790 kg/m³ · (1000 g / 1 kg) · (1 m³ / 1 000 000 cm³) = 0,79 g/cm³. Atajo: dividir entre 1000." },
    { t: "num", q: "Una mochila de 20 L está llena de libros. La densidad del papel de los libros es 975 kg/m³. ¿Qué masa de papel lleva, en kg?", a: 19.5, tol: 0.01, u: "kg",
      e: "Datos: V = 20 L · (1 m³ / 1000 L) = 0,02 m³; d = 975 kg/m³. Fórmula: m = d · V. Sustitución: m = 975 kg/m³ · 0,02 m³ = 19,5 kg." },
    { t: "num", q: "Colocas una probeta vacía sobre la balanza y pulsas «Tara». Viertes aceite hasta la marca de 50 mL y la balanza marca 46 g. Calcula la densidad del aceite en g/mL.", a: 0.92, tol: 0.01, u: "g/mL",
      e: "Gracias a la tara, 46 g es solo la masa del aceite. Datos: m = 46 g; V = 50 mL. d = m / V = 46 g / 50 mL = 0,92 g/mL." },

    // ---------- fill (4) ----------
    { t: "fill", q: "La ___ es todo aquello que ocupa un volumen y tiene una masa.", a: ["materia"],
      e: "Masa y volumen son las dos propiedades que tiene cualquier objeto material." },
    { t: "fill", q: "La curva que forma la superficie de un líquido junto a las paredes del recipiente se llama ___.", a: ["menisco"],
      e: "El menisco puede ser cóncavo o convexo. Hay que tenerlo en cuenta al leer una probeta." },
    { t: "fill", q: "Las propiedades que no dependen de la cantidad de sustancia, como la densidad, se llaman propiedades ___.", a: ["intensivas", "intensiva"],
      e: "Las extensivas (masa, volumen) dependen de la cantidad. Las intensivas, no." },
    { t: "fill", q: "Dos líquidos que no se mezclan, como el agua y el aceite, son líquidos ___.", a: ["inmiscibles", "inmiscible"],
      e: "Los líquidos inmiscibles forman capas ordenadas por densidad: el más denso abajo." },

    // ---------- order (4) ----------
    { t: "order", q: "Ya has leído el enunciado de un problema. Ordena los siete pasos que faltan según el método de clase.",
      items: ["Anotar los datos con magnitud, valor y unidad", "Identificar qué pide el problema", "Apuntar la fórmula necesaria", "Comprobar las unidades y cambiarlas con factores de conversión", "Sustituir los valores en la fórmula y calcular", "Dar el resultado con magnitud, valor con dos decimales y unidad", "Comprobar que has calculado lo que se pedía"],
      e: "Leer, datos, incógnita, fórmula, unidades, sustituir y calcular, resultado y comprobación. Las unidades se revisan antes de calcular, no después." },
    { t: "order", q: "Ordena los pasos para medir la masa de un líquido con la balanza.",
      items: ["Encender la balanza", "Colocar el recipiente vacío sobre el plato", "Pulsar «Tara» y comprobar que marca 0", "Verter el líquido en el recipiente", "Anotar el resultado en el cuaderno"],
      e: "La tara se hace con el recipiente vacío ya colocado y antes de verter el líquido. Así se descuenta la masa del recipiente." },
    { t: "order", q: "Ordena los pasos para medir el volumen de una piedra por desplazamiento de agua.",
      items: ["Echar agua en la probeta y anotar el volumen inicial", "Introducir la piedra con cuidado hasta que quede sumergida", "Leer el nuevo nivel del agua: volumen final", "Restar el volumen final menos el inicial"],
      e: "El volumen inicial se anota antes de meter la piedra. El volumen del sólido es V final − V inicial." },
    { t: "order", q: "Viertes en una probeta cuatro líquidos que no se mezclan. Ordénalos de la capa de arriba a la de abajo.",
      items: ["Alcohol (790 kg/m³)", "Aceite (0,92 g/cm³)", "Agua (1 kg/L)", "Miel (1,4 g/mL)"],
      e: "En g/cm³: alcohol 0,79; aceite 0,92; agua 1; miel 1,4. El menos denso queda arriba y el más denso abajo." },

    // ---------- match (4) ----------
    { t: "match", q: "Une cada instrumento de laboratorio con su uso.",
      pairs: [["Balanza", "Medir la masa"], ["Probeta graduada", "Medir el volumen del líquido que contiene"], ["Matraz aforado", "Preparar un volumen concreto de líquido"], ["Pipeta", "Transvasar un volumen fijo de líquido de un recipiente a otro"], ["Bureta", "Dejar caer líquido de forma controlada con una llave de paso"]],
      e: "La probeta mide, el matraz aforado prepara un volumen fijo, y la pipeta y la bureta sirven para transvasar líquido." },
    { t: "match", q: "Une cada sólido regular con la fórmula de su volumen.",
      pairs: [["Ortoedro", "V = a · b · c"], ["Cilindro", "V = π · r² · h"], ["Esfera", "V = 4/3 · π · r³"], ["Pirámide", "V = 1/3 · A<sub>b</sub> · h"]],
      e: "En el ortoedro se multiplican las tres aristas. En el cilindro, el área de la base circular (π · r²) por la altura." },
    { t: "match", q: "Une cada cantidad con su equivalencia.",
      pairs: [["1 L", "1 dm³"], ["1 mL", "1 cm³"], ["1 m³", "1000 L"], ["1 kg", "1000 g"], ["1 g/cm³", "1000 kg/m³"]],
      e: "Son los factores de conversión que más vas a usar en los problemas de densidad." },
    { t: "match", q: "El wolframio tiene su cara y su cruz. Une cada consecuencia de su extracción con el ámbito al que afecta.",
      pairs: [["La minería dio empleo a miles de personas", "Económico"], ["El espionaje creó tensión e inestabilidad en los pueblos", "Social"], ["Cambia el pH de las aguas cercanas y deteriora hábitats", "Medioambiental"], ["Galicia se volvió estratégica para las potencias en guerra", "Político"]],
      e: "En el criterio D hay que decir a qué ámbito afecta cada consecuencia y si es positiva o negativa. La económica es positiva; la social y la medioambiental, negativas." },

    // ---------- sort (4) ----------
    { t: "sort", q: "Clasifica: ¿es materia o no?", buckets: ["Es materia", "No es materia"],
      items: [["El aire", 0], ["El agua", 0], ["La madera", 0], ["Tu cuerpo", 0], ["La luz", 1], ["El sonido", 1], ["Las ondas wifi", 1], ["Los rayos X", 1]],
      e: "Es materia lo que tiene masa y ocupa un volumen. La luz, el sonido y las ondas no cumplen esas dos condiciones." },
    { t: "sort", q: "La densidad del agua es 1 g/cm³ (1000 kg/m³). Clasifica cada material macizo: ¿flota o se hunde en agua?", buckets: ["Flota", "Se hunde"],
      items: [["Corcho: 0,25 g/cm³", 0], ["Madera de pino: 430 kg/m³", 0], ["Madera de haya: 800 kg/m³", 0], ["Aluminio: 2700 kg/m³", 1], ["Madera de ébano: 1100 kg/m³", 1], ["Cobre: 8,9 g/cm³", 1]],
      e: "Flota lo que tiene menos de 1 g/cm³ (menos de 1000 kg/m³). El ébano es una madera, pero con 1100 kg/m³ se hunde." },
    { t: "sort", q: "Clasifica cada unidad según la magnitud que mide.", buckets: ["Masa", "Volumen", "Densidad"],
      items: [["kg", 0], ["hg", 0], ["mg", 0], ["m³", 1], ["mL", 1], ["dm³", 1], ["g/cm³", 2], ["kg/L", 2]],
      e: "Las unidades de densidad son siempre una unidad de masa dividida entre una de volumen." },
    { t: "sort", q: "Una probeta tiene tres capas de 100 mL: alcohol (79 g) arriba, aceite (92 g) en medio y agua (100 g) abajo. Calcula la densidad de cada sólido macizo y decide dónde queda.",
      buckets: ["Flota sobre el alcohol", "Entre el alcohol y el aceite", "Entre el aceite y el agua", "En el fondo"],
      items: [["A: m = 1,5 g; V = 2,0 cm³", 0], ["B: m = 3,4 g; V = 4,0 cm³", 1], ["C: m = 2,85 g; V = 3,0 cm³", 2], ["D: m = 2,16 g; V = 2,0 cm³", 3], ["E: m = 5,4 g; V = 2,0 cm³", 3]],
      e: "Líquidos: 0,79; 0,92 y 1,00 g/mL. Sólidos: A 0,75; B 0,85; C 0,95; D 1,08; E 2,7 g/cm³. Cada uno baja hasta encontrar un líquido más denso que él." }
  ]
});
