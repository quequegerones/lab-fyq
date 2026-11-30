window.STUDY.topics.push({
  id: "medidas", sym: "Md", num: 2,
  title: "Magnitudes, medidas y unidades",
  unit: "Unidad 1 · De las ideas a la materia",
  color: "#f7a8c4",
  intro: "Aprende a medir, a cambiar de unidades con factores de conversión y a escribir números enormes o diminutos.",
  gens: ["conv", "sci"], labs: ["stairs"],

  lessons: [
    {
      title: "Magnitud, medida y unidad",
      body: "<p>Una <b>magnitud</b> es cualquier propiedad que se puede medir y expresar con un número: la longitud, la masa, el tiempo, la temperatura, el volumen. La simpatía o la belleza no son magnitudes porque no se pueden medir.</p><p><b>Medir</b> es comparar una magnitud con un patrón, que llamamos <b>unidad</b>, para saber cuántas veces lo contiene. El resultado es la <b>medida</b>: siempre un número acompañado de su unidad.</p><div class='tip'>«La mesa mide 1,2 m»: la magnitud es la longitud, la unidad es el metro y la medida es 1,2 m.</div><p>Una misma magnitud se puede expresar con unidades distintas. La velocidad, por ejemplo, se da en km/h en casi todo el mundo y en millas por hora en Estados Unidos o el Reino Unido.</p><div class='warn'>Un número sin unidad no es una medida. «La masa es 340» no dice nada: ¿340 g o 340 kg?</div>"
    },
    {
      title: "El Sistema Internacional (SI)",
      body: "<p>Si cada país usa sus unidades, comparar medidas es un lío. Por eso existe un acuerdo internacional: el <b>Sistema Internacional de Unidades (SI)</b>, que fija una unidad para cada magnitud.</p><p>El SI tiene <b>siete unidades fundamentales</b>:</p><table><tr><th>Magnitud</th><th>Unidad</th><th>Símbolo</th></tr><tr><td>Longitud</td><td>metro</td><td>m</td></tr><tr><td>Masa</td><td>kilogramo</td><td>kg</td></tr><tr><td>Tiempo</td><td>segundo</td><td>s</td></tr><tr><td>Temperatura</td><td>kelvin</td><td>K</td></tr><tr><td>Intensidad de corriente</td><td>amperio</td><td>A</td></tr><tr><td>Intensidad luminosa</td><td>candela</td><td>cd</td></tr><tr><td>Cantidad de sustancia</td><td>mol</td><td>mol</td></tr></table><p>Todas las demás son <b>unidades derivadas</b>: se obtienen combinando las fundamentales. Ejemplos: m² (superficie), m³ (volumen), m/s (velocidad) y kg/m³ (densidad).</p><div class='warn'>La unidad de masa del SI es el kilogramo, no el gramo. Y el símbolo de kilo es una k minúscula: km y kg, no Km ni Kg.</div>"
    },
    {
      title: "Múltiplos, submúltiplos y la escalera",
      body: "<p>Para medir cosas muy grandes o muy pequeñas añadimos <b>prefijos</b> a la unidad. De mayor a menor:</p><p><b>k</b> (kilo) · <b>h</b> (hecto) · <b>da</b> (deca) · <b>unidad</b> · <b>d</b> (deci) · <b>c</b> (centi) · <b>m</b> (mili)</p><p>Imagínalos como una escalera con la unidad mayor arriba. Sirve igual para longitud (km … mm), masa (kg … mg) y capacidad (kL … mL):</p><ul><li><b>Bajar</b> un escalón (unidad más pequeña): multiplicas por 10.</li><li><b>Subir</b> un escalón (unidad más grande): divides entre 10.</li></ul><div class='tip'>0,85 hm a mm: bajas 5 escalones, así que multiplicas por 100 000. Resultado: 85 000 mm.<br>250 mm a dm: subes 2 escalones, divides entre 100. Resultado: 2,5 dm.</div><div class='warn'>El tiempo no va de 10 en 10: 1 h = 60 min = 3600 s y 1 día = 24 h = 86 400 s.</div>"
    },
    {
      title: "Superficie, volumen y capacidad",
      body: "<p>En las unidades al cuadrado y al cubo los escalones son más altos:</p><ul><li><b>Superficie</b> (m², dm², cm²…): cada escalón vale <b>100</b>.</li><li><b>Volumen</b> (m³, dm³, cm³…): cada escalón vale <b>1000</b>.</li></ul><p>Por eso 1 m² = 10 000 cm² (dos escalones de 100) y 1 m³ = 1 000 000 cm³ (dos escalones de 1000).</p><p>El volumen y la capacidad miden lo mismo, y hay dos puentes que tienes que saber de memoria:</p><span class='formula'>1 L = 1 dm³ &nbsp;·&nbsp; 1 mL = 1 cm³</span><div class='tip'>300 cm³ a L, en dos pasos: 300 cm³ = 300 mL, y 300 mL · (1 L / 1000 mL) = 0,3 L.</div><div class='warn'>Error típico: usar 100 para pasar de m² a cm², o 1000 para pasar de m³ a cm³. Son 10 000 y 1 000 000.</div>"
    },
    {
      title: "Factores de conversión",
      body: "<p>Un <b>factor de conversión</b> es una fracción que tiene arriba y abajo la misma cantidad escrita en unidades distintas. Como vale 1, al multiplicar por ella cambia la unidad pero no la medida.</p><ol><li><b>Decide la unidad final</b> (por ejemplo, la del SI).</li><li><b>Escribe la fracción</b>: la unidad que quieres eliminar va abajo y la unidad nueva, arriba.</li><li><b>Pon los números y opera</b>, tachando las unidades que se repiten arriba y abajo.</li></ol><span class='formula'>340 g · (1 kg / 1000 g) = 0,34 kg</span><p>Los gramos se cancelan y solo quedan kilogramos.</p><div class='tip'>Otro ejemplo: 54 km · (10 000 dm / 1 km) = 540 000 dm.</div><div class='warn'>Si después de tachar no te queda la unidad que buscabas, has puesto el factor al revés.</div>"
    },
    {
      title: "Unidades compuestas",
      body: "<p>En unidades como km/h o g/cm³ hay dos unidades que cambiar. Usa <b>un factor por cada una</b>, uno detrás de otro.</p><div class='tip'>90 km/h · (1000 m / 1 km) · (1 h / 3600 s) = 25 m/s</div><p>Fíjate en la hora: está abajo en km/h, así que en el factor va <b>arriba</b> para poder tacharla.</p><div class='tip'>1,2 g/cm³ · (1 kg / 1000 g) · (1 000 000 cm³ / 1 m³) = 1200 kg/m³</div><p>Dos atajos para comprobar el resultado:</p><ul><li>De km/h a m/s divides entre 3,6. De m/s a km/h multiplicas por 3,6.</li><li>De g/cm³ a kg/m³ multiplicas por 1000. Además, 1 g/cm³ = 1 kg/L.</li></ul><div class='warn'>Error típico: convertir solo la unidad de arriba y olvidarte de la de abajo.</div>"
    },
    {
      title: "Notación científica y redondeo",
      body: "<p>Para escribir números enormes o diminutos sin llenar la hoja de ceros se usa la <b>notación científica</b>:</p><span class='formula'>a · 10<sup>n</sup></span><ol><li>Deja <b>una sola cifra</b> (del 1 al 9) delante de la coma.</li><li>Cuenta cuántos lugares has movido la coma: ese es el exponente.</li><li>Número grande: exponente <b>positivo</b>. Número menor que 1: exponente <b>negativo</b>.</li></ol><div class='tip'>150 000 000 km = 1,5 · 10<sup>8</sup> km (la coma se mueve 8 lugares).<br>0,00000731 = 7,31 · 10<sup>−6</sup> (6 lugares).</div><p>Para volver a la notación decimal haces lo contrario: 7,2 · 10<sup>−3</sup> = 0,0072.</p><p><b>Redondeo:</b> si la primera cifra que quitas es 5 o más, sumas 1 a la anterior; si es menor que 5, la dejas igual. Con dos decimales: 1,7683 → 1,77 y 3,2278 → 3,23.</p><div class='warn'>Cuidado con el arrastre: 3,995 · 10<sup>6</sup> se redondea a 4,00 · 10<sup>6</sup>.</div>"
    },
    {
      title: "Medir masa y volumen en el laboratorio",
      body: "<p>La <b>masa</b> indica cuánta materia tiene un cuerpo y se mide con la <b>balanza</b>. Su <b>sensibilidad</b> es la mínima variación que es capaz de detectar.</p><ol><li>Enciende la balanza.</li><li>Coloca el recipiente: vidrio de reloj para un sólido; probeta o vaso de precipitados para un líquido.</li><li><b>Tara</b> y comprueba que marca 0. Así no cuentas la masa del recipiente.</li><li>Añade la sustancia.</li><li>Anota el resultado.</li></ol><p>El <b>volumen</b> de un líquido se lee en la <b>probeta</b>, fijándote en el <b>menisco</b> (la curva que forma la superficie). El de un sólido irregular se mide por desplazamiento de agua:</p><span class='formula'>V<sub>sólido</sub> = V<sub>final</sub> − V<sub>inicial</sub></span><div class='tip'>El agua marca 22 mL. Metes la piedra y sube a 26 mL. La piedra ocupa 26 − 22 = 4 mL, es decir, 4 cm³.</div><div class='warn'>Anota el volumen inicial antes de meter el sólido, y resta siempre final menos inicial.</div>"
    },
    {
      title: "Citar las fuentes en formato APA",
      body: "<p>En los trabajos de ciencias hay que decir de dónde sacas la información. Se hace con el formato <b>APA</b>.</p><p><b>Artículo de revista:</b><br>Apellido, Inicial. (Año, día de mes). Título del artículo. <i>Nombre de la revista</i>, <i>volumen</i>(número).</p><div class='tip'>Valiente-López, S. (2025, 15 de marzo). Reacciones químicas sorprendentes que ocurren en tu cocina. <i>Ciencia Joven</i>, <i>6</i>(1).</div><p><b>Libro:</b> Autor/es. (Año). <i>Título del libro</i>. Editorial.</p><p><b>Página web:</b> Organización. (Año, día de mes). Título de la página. <i>Nombre del sitio web</i>. URL</p><ul><li>Se quitan los tratamientos (Dr., Dra.) y el nombre queda en su inicial.</li><li>Dos autores se unen con «, &amp;».</li><li>A mano, lo que va en cursiva se <b>subraya</b>.</li></ul><div class='warn'>Tres fallos típicos: escribir el nombre completo del autor, poner el título del artículo entre comillas y olvidar la cursiva de la revista.</div>"
    },
    {
      title: "Errores típicos antes del examen",
      body: "<p>Repasa esta lista antes de entregar:</p><ul><li><b>Factor al revés.</b> La unidad que quieres quitar tiene que quedar en el lado contrario de la fracción. Tacha las unidades y mira qué queda.</li><li><b>Cuadrados y cubos.</b> Superficie: escalones de 100. Volumen: escalones de 1000.</li><li><b>Unidades compuestas a medias.</b> En km/h o g/cm³ hay que cambiar las dos unidades.</li><li><b>Contar mal los ceros.</b> De hg a cg hay cuatro escalones: 1 hg = 10 000 cg.</li><li><b>Signo del exponente.</b> Número menor que 1, exponente negativo.</li><li><b>Olvidar la unidad</b> en el resultado.</li></ul><div class='tip'>Ejemplo completo: pasa 900 cm/min al SI. La unidad del SI es m/s.<br>900 cm/min · (1 m / 100 cm) · (1 min / 60 s) = 0,15 m/s.<br>Se tachan cm y min, y quedan m arriba y s abajo.</div><div class='warn'>Comprueba si el resultado tiene sentido: al pasar a una unidad más pequeña, el número tiene que salir más grande.</div>"
    }
  ],

  cards: [
    ["¿Qué es una magnitud?", "Cualquier propiedad que se puede medir y expresar con un número y una unidad."],
    ["¿Qué es medir?", "Comparar una magnitud con una unidad (patrón) para saber cuántas veces la contiene."],
    ["¿Qué diferencia hay entre magnitud y unidad?", "La magnitud es lo que mides (masa); la unidad es el patrón con el que lo mides (kilogramo)."],
    ["¿Qué es el SI?", "El Sistema Internacional de Unidades: el conjunto de unidades acordado internacionalmente para poder comparar medidas."],
    ["Las siete unidades fundamentales del SI", "Metro, kilogramo, segundo, kelvin, amperio, candela y mol."],
    ["¿Qué es una unidad derivada?", "La que se define a partir de las fundamentales, como m², m³, m/s o kg/m³."],
    ["Orden de los prefijos, de mayor a menor", "kilo, hecto, deca, unidad, deci, centi, mili."],
    ["La escalera: ¿cuándo multiplico y cuándo divido?", "Bajar a una unidad más pequeña: multiplicas. Subir a una más grande: divides."],
    ["¿Cuánto vale cada escalón?", "10 en longitud, masa y capacidad; 100 en superficie; 1000 en volumen."],
    ["1 m² en cm² y 1 m³ en cm³", "1 m² = 10 000 cm². 1 m³ = 1 000 000 cm³."],
    ["Equivalencias entre volumen y capacidad", "1 L = 1 dm³ y 1 mL = 1 cm³. Además, 1 m³ = 1000 L."],
    ["¿Qué es un factor de conversión?", "Una fracción con la misma cantidad arriba y abajo en unidades distintas. Vale 1."],
    ["¿Dónde va cada unidad en el factor?", "La que quieres eliminar, en el lado contrario al que está; la nueva, en el otro lado."],
    ["De km/h a m/s con factores", "· (1000 m / 1 km) · (1 h / 3600 s). Equivale a dividir entre 3,6."],
    ["De g/cm³ a kg/m³", "· (1 kg / 1000 g) · (1 000 000 cm³ / 1 m³). Equivale a multiplicar por 1000."],
    ["Segundos de una hora y de un día", "1 h = 3600 s. 1 día = 24 h = 86 400 s."],
    ["Forma de un número en notación científica", "a · 10ⁿ, con una sola cifra (del 1 al 9) delante de la coma."],
    ["Signo del exponente en notación científica", "Positivo para números grandes; negativo para números menores que 1."],
    ["Regla del redondeo", "Si la cifra que quitas es 5 o más, sumas 1 a la anterior. Si es menor que 5, se queda igual."],
    ["¿Qué es la sensibilidad de un instrumento?", "La mínima variación que es capaz de detectar."],
    ["¿Qué es tarar la balanza?", "Ponerla a 0 con el recipiente encima para no contar su masa."],
    ["¿Cómo se mide el volumen de un sólido irregular?", "Sumergiéndolo en una probeta con agua: V = V final − V inicial."],
    ["APA: artículo de revista", "Apellido, Inicial. (Año, día de mes). Título. Revista en cursiva, volumen en cursiva(número)."],
    ["APA: libro", "Autor/es. (Año). Título del libro en cursiva. Editorial."]
  ],

  questions: [
    // ---- mc (13)
    { t: "mc", q: "¿Cuál de estas es una magnitud?", o: ["La temperatura", "El metro", "La balanza", "La simpatía"], a: 0,
      e: "La temperatura se puede medir. El metro es una unidad, la balanza es un instrumento y la simpatía no se puede medir." },
    { t: "mc", q: "¿Para qué se creó el Sistema Internacional de Unidades?", o: ["Para que todo el mundo use las mismas unidades y las medidas se puedan comparar", "Para que cada país tenga sus propias unidades", "Para que las medidas sean números más pequeños", "Para no tener que escribir la unidad junto al número"], a: 0,
      e: "Usar unidades distintas dificulta comparar medidas. El SI es el acuerdo internacional que fija una unidad para cada magnitud." },
    { t: "mc", q: "Quieres pasar 380 mm a dm. ¿Qué factor de conversión está bien planteado?", o: ["380 mm · (1 dm / 100 mm)", "380 mm · (100 mm / 1 dm)", "380 mm · (1 dm / 10 mm)", "380 mm · (100 dm / 1 mm)"], a: 0,
      e: "Los mm van abajo para tacharse y 1 dm = 100 mm. Resultado: 380 mm · (1 dm / 100 mm) = 3,8 dm." },
    { t: "mc", q: "Lucía escribe: 0,45 m² · (100 cm² / 1 m²) = 45 cm². ¿Dónde está el fallo?", o: ["1 m² son 10 000 cm², no 100", "El factor está puesto al revés", "Tenía que dividir entre 100", "No hay fallo, está bien"], a: 0,
      e: "En superficie cada escalón vale 100 y de m² a cm² hay dos. Lo correcto: 0,45 m² · (10 000 cm² / 1 m²) = 4500 cm²." },
    { t: "mc", q: "¿Qué planteamiento es correcto para pasar 54 km/h a m/s?", o: ["54 km/h · (1000 m / 1 km) · (1 h / 3600 s)", "54 km/h · (1000 m / 1 km) · (3600 s / 1 h)", "54 km/h · (1 km / 1000 m) · (3600 s / 1 h)", "54 km/h · (1 km / 1000 m) · (1 h / 3600 s)"], a: 0,
      e: "Los km están arriba, así que en el factor van abajo. Las horas están abajo, así que van arriba. Resultado: 15 m/s." },
    { t: "mc", q: "Para pasar la densidad del aluminio al SI, Hugo escribe: 2,7 g/cm³ · (1 kg / 1000 g) = 0,0027 kg/m³. ¿Qué ha hecho mal?", o: ["Ha cambiado los gramos, pero no los cm³", "Ha puesto el factor de la masa al revés", "1 kg son 100 g, no 1000", "Nada: el resultado es correcto"], a: 0,
      e: "Falta el factor del volumen: 2,7 g/cm³ · (1 kg / 1000 g) · (1 000 000 cm³ / 1 m³) = 2700 kg/m³." },
    { t: "mc", q: "Una balanza marca 10,3 g. Añades unos granos de azúcar y pasa a 10,4 g, sin mostrar nunca más decimales. ¿Cuál es su sensibilidad?", o: ["0,1 g", "1 g", "10,4 g", "0,01 g"], a: 0,
      e: "La sensibilidad es la mínima variación que detecta el instrumento. Esta balanza cambia de décima en décima de gramo: 0,1 g." },
    { t: "mc", q: "Vas a medir la masa de un poco de azúcar con un vidrio de reloj. ¿Para qué taras la balanza con el vidrio encima?", o: ["Para que no se sume la masa del vidrio de reloj", "Para encender la balanza", "Para aumentar la sensibilidad de la balanza", "Para que el azúcar no se caiga"], a: 0,
      e: "Tarar pone la pantalla a 0 con el recipiente encima. Así la balanza marca solo la masa del azúcar." },
    { t: "mc", q: "En la práctica tienes que pesar unos 10 g de agua, de azúcar y de alubias. ¿Con cuál es más difícil acercarse a 10 g?", o: ["Con las alubias, porque cada una añade mucha masa de golpe", "Con el agua, porque es un líquido", "Con el azúcar, porque los granos son muy pequeños", "Con las tres es igual de difícil"], a: 0,
      e: "El agua se añade gota a gota y el azúcar grano a grano, así que ajustas mucho. Con las alubias la masa sube a saltos grandes." },
    { t: "mc", q: "¿Cuál de estos números está bien escrito en notación científica?", o: ["3,4 · 10<sup>5</sup>", "34 · 10<sup>4</sup>", "0,34 · 10<sup>6</sup>", "340 · 10<sup>3</sup>"], a: 0,
      e: "Los cuatro valen 340 000, pero en notación científica solo puede haber una cifra del 1 al 9 delante de la coma." },
    { t: "mc", q: "Escribe 0,00029461 en notación científica redondeando a dos decimales.", o: ["2,95 · 10<sup>−4</sup>", "2,94 · 10<sup>−4</sup>", "2,95 · 10<sup>4</sup>", "2,95 · 10<sup>−5</sup>"], a: 0,
      e: "La coma se mueve 4 lugares a la derecha: 2,9461 · 10<sup>−4</sup>. La cifra que se quita es un 6, así que 2,94 pasa a 2,95." },
    { t: "mc", q: "Escribe 6 997 000 en notación científica redondeando a dos decimales.", o: ["7,00 · 10<sup>6</sup>", "6,99 · 10<sup>6</sup>", "6,10 · 10<sup>6</sup>", "7,00 · 10<sup>7</sup>"], a: 0,
      e: "6,997 · 10<sup>6</sup>. Se quita un 7, así que se suma 1 al 9 anterior y el arrastre llega hasta las unidades: 7,00 · 10<sup>6</sup>." },
    { t: "mc", q: "¿Qué referencia de un artículo de revista está bien escrita en formato APA?", o: [
        "Cerdà-Sanchis, M. (2025, 12 de noviembre). ¿De qué está hecha la materia? Viaje al interior del átomo. <i>Mundo Científico Escolar</i>, <i>10</i>(4).",
        "Marc Cerdà-Sanchis. (2025, 12 de noviembre). ¿De qué está hecha la materia? Viaje al interior del átomo. <i>Mundo Científico Escolar</i>, <i>10</i>(4).",
        "Cerdà-Sanchis, M. (2025, 12 de noviembre). «¿De qué está hecha la materia? Viaje al interior del átomo». <i>Mundo Científico Escolar</i>, <i>10</i>(4).",
        "Cerdà-Sanchis, M. ¿De qué está hecha la materia? Viaje al interior del átomo. <i>Mundo Científico Escolar</i>, <i>10</i>(4). 12 de noviembre de 2025."], a: 0,
      e: "Apellido e inicial, fecha entre paréntesis con el año primero, título sin comillas, y revista y volumen en cursiva con el número entre paréntesis." },

    // ---- tf (6)
    { t: "tf", q: "La unidad de masa del Sistema Internacional es el gramo.", a: false,
      e: "Es el kilogramo (kg). El gramo es un submúltiplo: 1 kg = 1000 g." },
    { t: "tf", q: "En la escalera de las unidades de volumen (m³, dm³, cm³…) cada escalón vale 10.", a: false,
      e: "En volumen cada escalón vale 1000. El 10 es para longitud, masa y capacidad." },
    { t: "tf", q: "230 mL de zumo ocupan 230 cm³.", a: true,
      e: "1 mL = 1 cm³, así que 230 mL · (1 cm³ / 1 mL) = 230 cm³." },
    { t: "tf", q: "Multiplicar una medida por un factor de conversión cambia su unidad, pero no la cantidad medida.", a: true,
      e: "El factor tiene la misma cantidad arriba y abajo (por ejemplo, 1 kg y 1000 g), así que vale 1." },
    { t: "tf", q: "Para hallar el volumen de una piedra con una probeta se resta el volumen inicial menos el volumen final.", a: false,
      e: "Es al revés: V sólido = V final − V inicial. El nivel sube al meter la piedra." },
    { t: "tf", q: "En formato APA, el título de un artículo de revista se escribe entre comillas.", a: false,
      e: "El título del artículo va sin comillas y sin cursiva. Lo que va en cursiva es el nombre de la revista y el volumen." },

    // ---- num (12)
    { t: "num", q: "Un coche circula a 81 km/h. Expresa su velocidad en m/s.", a: 22.5, tol: 1e-6, u: "m/s",
      e: "81 km/h · (1000 m / 1 km) · (1 h / 3600 s) = 81 000 / 3600 = 22,5 m/s." },
    { t: "num", q: "Un guepardo corre a 35 m/s. Expresa su velocidad en km/h.", a: 126, tol: 1e-6, u: "km/h",
      e: "35 m/s · (1 km / 1000 m) · (3600 s / 1 h) = 35 · 3600 / 1000 = 126 km/h." },
    { t: "num", q: "La densidad de un jarabe es 1,6 g/cm³. Exprésala en kg/m³.", a: 1600, tol: 1e-6, u: "kg/m³",
      e: "1,6 g/cm³ · (1 kg / 1000 g) · (1 000 000 cm³ / 1 m³) = 1600 kg/m³." },
    { t: "num", q: "La densidad del cobre es 8900 kg/m³. Exprésala en g/cm³.", a: 8.9, tol: 1e-6, u: "g/cm³",
      e: "8900 kg/m³ · (1000 g / 1 kg) · (1 m³ / 1 000 000 cm³) = 8,9 g/cm³." },
    { t: "num", q: "Una cartulina tiene una superficie de 0,36 m². ¿Cuántos cm² son?", a: 3600, tol: 1e-6, u: "cm²",
      e: "0,36 m² · (10 000 cm² / 1 m²) = 3600 cm². En superficie, de m² a cm² son dos escalones de 100." },
    { t: "num", q: "Una bañera contiene 0,18 m³ de agua. ¿Cuántos litros son?", a: 180, tol: 1e-6, u: "L",
      e: "0,18 m³ · (1000 dm³ / 1 m³) · (1 L / 1 dm³) = 180 L." },
    { t: "num", q: "Un vaso contiene 750 mL de agua. Expresa ese volumen en dm³.", a: 0.75, tol: 1e-6, u: "dm³",
      e: "750 mL · (1 L / 1000 mL) · (1 dm³ / 1 L) = 0,75 dm³." },
    { t: "num", q: "Un caracol avanza a 150 cm/min. Expresa su velocidad en la unidad del SI (m/s).", a: 0.025, tol: 1e-6, u: "m/s",
      e: "150 cm/min · (1 m / 100 cm) · (1 min / 60 s) = 150 / 6000 = 0,025 m/s." },
    { t: "num", q: "Un experimento dura 2 días. Expresa ese tiempo en la unidad del SI (segundos).", a: 172800, tol: 1e-6, u: "s",
      e: "2 días · (24 h / 1 día) · (3600 s / 1 h) = 172 800 s, que en notación científica es 1,73 · 10<sup>5</sup> s." },
    { t: "num", q: "Una plancha de metal tiene 40 kg/m². Exprésalo en g/cm².", a: 4, tol: 1e-6, u: "g/cm²",
      e: "40 kg/m² · (1000 g / 1 kg) · (1 m² / 10 000 cm²) = 40 000 / 10 000 = 4 g/cm²." },
    { t: "num", q: "Un agua mineral tiene 450 mg/L de sales. Exprésalo en kg/m³.", a: 0.45, tol: 1e-6, u: "kg/m³",
      e: "450 mg/L · (1 kg / 1 000 000 mg) · (1000 L / 1 m³) = 0,45 kg/m³." },
    { t: "num", q: "Una probeta tiene agua hasta 35 mL. Metes una llave y el nivel sube hasta 47 mL. ¿Cuál es el volumen de la llave en cm³?", a: 12, tol: 1e-6, u: "cm³",
      e: "V = V final − V inicial = 47 mL − 35 mL = 12 mL. Y 12 mL · (1 cm³ / 1 mL) = 12 cm³." },

    // ---- fill (4)
    { t: "fill", q: "El conjunto de unidades acordado por consenso entre los países se llama Sistema ___ de Unidades.", a: ["Internacional"],
      e: "El Sistema Internacional (SI) tiene siete unidades fundamentales; las demás son derivadas." },
    { t: "fill", q: "La ___ de un instrumento es la mínima variación que es capaz de detectar.", a: ["sensibilidad"],
      e: "Por ejemplo, una balanza que cambia de 0,1 g en 0,1 g tiene una sensibilidad de 0,1 g." },
    { t: "fill", q: "Antes de añadir la sustancia hay que ___ la balanza, para que marque 0 con el recipiente encima.", a: ["tarar"],
      e: "Al tarar se descuenta la masa del vidrio de reloj o del vaso, y la balanza marca solo la sustancia." },
    { t: "fill", q: "Al leer el volumen en una probeta hay que tener en cuenta la curva que forma la superficie del líquido, llamada ___.", a: ["menisco"],
      e: "Si no te fijas en el menisco, lees mal el nivel y la medida del volumen sale equivocada." },

    // ---- order (4)
    { t: "order", q: "Ordena estas unidades de longitud de mayor a menor.", items: ["km", "hm", "dam", "m", "dm", "cm", "mm"],
      e: "Es el orden de la escalera: kilo, hecto, deca, unidad, deci, centi, mili. Cada escalón es 10 veces menor que el anterior." },
    { t: "order", q: "Ordena los pasos para medir la masa de un sólido con la balanza.", items: ["Encender la balanza", "Colocar el vidrio de reloj sobre el disco", "Tarar y comprobar que marca 0", "Añadir el sólido en el vidrio de reloj", "Anotar el resultado en el cuaderno"],
      e: "Se tara después de poner el vidrio de reloj y antes de añadir el sólido. Si no, se suma la masa del vidrio." },
    { t: "order", q: "Ordena los pasos para medir el volumen de una piedra.", items: ["Poner agua en la probeta y anotar el volumen inicial", "Introducir la piedra en la probeta", "Leer el nuevo nivel del agua (volumen final)", "Restar el volumen final menos el inicial"],
      e: "El volumen del sólido es la diferencia entre los dos niveles. Si no anotas el inicial antes de meter la piedra, no puedes restar." },
    { t: "order", q: "Ordena los elementos de la referencia APA de un artículo de revista.", items: ["Apellido e inicial del autor", "Fecha entre paréntesis", "Título del artículo", "Nombre de la revista en cursiva", "Volumen en cursiva y número entre paréntesis"],
      e: "Fórmula: Apellido, Inicial. (Fecha). Título del artículo. <i>Nombre de la revista</i>, <i>volumen</i>(número)." },

    // ---- match (4)
    { t: "match", q: "Une cada magnitud fundamental con su unidad del SI.", pairs: [["Longitud", "metro"], ["Masa", "kilogramo"], ["Tiempo", "segundo"], ["Temperatura", "kelvin"], ["Intensidad de corriente", "amperio"], ["Cantidad de sustancia", "mol"]],
      e: "Son seis de las siete unidades fundamentales del SI. La que falta es la candela, de la intensidad luminosa." },
    { t: "match", q: "Une cada unidad con su equivalencia.", pairs: [["1 kg", "1000 g"], ["1 hg", "100 g"], ["1 dag", "10 g"], ["1 g", "10 dg"], ["1 cg", "10 mg"]],
      e: "Cada escalón de la escalera de masa vale 10: kg, hg, dag, g, dg, cg, mg." },
    { t: "match", q: "Une cada cantidad con su equivalencia.", pairs: [["1 m²", "10 000 cm²"], ["1 m³", "1 000 000 cm³"], ["1 dm³", "1 L"], ["1 cm³", "1 mL"], ["1 h", "3600 s"], ["1 día", "86 400 s"]],
      e: "Superficie: escalones de 100. Volumen: escalones de 1000. Y los puentes con la capacidad: 1 L = 1 dm³ y 1 mL = 1 cm³." },
    { t: "match", q: "Une cada parte de esta referencia APA con lo que indica.", pairs: [["Valiente-López, S.", "Apellido e inicial del autor"], ["(2025, 15 de marzo).", "Fecha de publicación"], ["<i>Ciencia Joven</i>", "Revista donde se publicó el artículo"], ["<i>6</i>(1).", "Volumen y número de la revista"]],
      e: "El autor va con apellido e inicial, la fecha entre paréntesis, la revista en cursiva y el volumen en cursiva con el número entre paréntesis." },

    // ---- sort (5)
    { t: "sort", q: "¿Es una magnitud o una unidad?", buckets: ["Magnitud", "Unidad"], items: [["masa", 0], ["tiempo", 0], ["volumen", 0], ["temperatura", 0], ["kilogramo", 1], ["segundo", 1], ["litro", 1], ["kelvin", 1]],
      e: "La magnitud es la propiedad que mides. La unidad es el patrón con el que la comparas." },
    { t: "sort", q: "¿La unidad es fundamental o derivada en el SI?", buckets: ["Fundamental", "Derivada"], items: [["metro (m)", 0], ["kilogramo (kg)", 0], ["segundo (s)", 0], ["kelvin (K)", 0], ["m/s", 1], ["kg/m³", 1], ["m²", 1], ["m³", 1]],
      e: "Las derivadas se forman combinando las fundamentales: m/s junta metro y segundo; kg/m³, kilogramo y metro." },
    { t: "sort", q: "¿Por cuánto multiplicas en cada cambio de unidades?", buckets: ["× 10", "× 100", "× 1000"], items: [["de m a dm", 0], ["de g a dg", 0], ["de L a dL", 0], ["de m² a dm²", 1], ["de cm² a mm²", 1], ["de m³ a dm³", 2], ["de cm³ a mm³", 2]],
      e: "Todos son un solo escalón hacia abajo: vale 10 en longitud, masa y capacidad, 100 en superficie y 1000 en volumen." },
    { t: "sort", q: "En cada cambio de unidades, ¿hay que multiplicar o dividir?", buckets: ["Multiplicar", "Dividir"], items: [["de km a m", 0], ["de L a mL", 0], ["de hm a mm", 0], ["de mg a g", 1], ["de cm a dam", 1], ["de dg a kg", 1]],
      e: "Hacia una unidad más pequeña bajas la escalera y multiplicas. Hacia una más grande subes y divides." },
    { t: "sort", q: "Al escribirlo en notación científica, ¿el exponente es positivo o negativo?", buckets: ["Positivo", "Negativo"], items: [["300 000 000 m/s", 0], ["0,0000000001 m", 1], ["24 560 000 000", 0], ["0,0072", 1], ["3 995 000", 0], ["0,00000096", 1]],
      e: "Los números grandes llevan exponente positivo. Los menores que 1 (los que empiezan por 0,…) llevan exponente negativo." }
  ]
});
