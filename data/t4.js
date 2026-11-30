window.STUDY.topics.push({
  id: "estados",
  sym: "Ce", num: 4,
  title: "Cambios de estado",
  unit: "Unidad 1 · De las ideas a la materia",
  color: "#8fe0b5",
  intro: "Sólido, líquido y gas: cómo se pasa de uno a otro y cómo leer una curva de calentamiento o de enfriamiento.",
  gens: [], labs: ["heating"],

  lessons: [
    {
      title: "Los tres estados de la materia",
      body: "<p>El hielo, el agua del grifo y el vapor son la misma sustancia: agua. Lo que cambia es su <b>estado de agregación</b>. Hay tres: <b>sólido</b>, <b>líquido</b> y <b>gas</b>, y cada uno tiene sus propiedades.</p>" +
        "<table><tr><th></th><th>Sólido</th><th>Líquido</th><th>Gas</th></tr>" +
        "<tr><th>Forma</th><td>Propia</td><td>La del recipiente</td><td>La del recipiente</td></tr>" +
        "<tr><th>Volumen</th><td>Fijo</td><td>Fijo</td><td>Ocupa todo el espacio disponible</td></tr>" +
        "<tr><th>¿Se comprime?</th><td>No</td><td>No</td><td>Sí</td></tr></table>" +
        "<p>Un cubito mantiene su forma. El zumo cambia de forma al pasarlo de la jarra al vaso, pero sigue habiendo la misma cantidad. El aire de una jeringa tapada se puede apretar: los gases son <b>compresibles</b>.</p>" +
        "<div class=\"warn\">Los líquidos <b>no</b> se comprimen y <b>no</b> ocupan todo el recipiente. Eso solo lo hacen los gases.</div>"
    },
    {
      title: "Las partículas en cada estado",
      body: "<p>Toda la materia está hecha de partículas. El estado depende de cómo están colocadas, de cuánto se atraen y de cómo se mueven.</p>" +
        "<ul><li><b>Sólido</b>: partículas muy juntas, <b>ordenadas</b> y en posiciones fijas. Las fuerzas de atracción son intensas. Solo <b>vibran</b>.</li>" +
        "<li><b>Líquido</b>: partículas juntas pero <b>desordenadas</b>. Las fuerzas son menores, así que cambian de posición sin perder el contacto.</li>" +
        "<li><b>Gas</b>: partículas <b>totalmente separadas</b>. Las fuerzas son muy débiles o no existen. Se mueven de forma caótica y a mucha velocidad.</li></ul>" +
        "<div class=\"tip\">Usa las partículas para explicar las propiedades: un sólido tiene forma propia porque sus partículas no cambian de sitio; un líquido se adapta al recipiente porque las suyas se deslizan; un gas se comprime porque entre sus partículas hay mucho espacio vacío.</div>" +
        "<p>Al calentar una sustancia, sus partículas se mueven más deprisa. Al enfriarla, más despacio.</p>"
    },
    {
      title: "Los seis cambios de estado",
      body: "<p>Al calentar o enfriar una sustancia puede pasar de un estado a otro. Sigue siendo la misma sustancia, su masa no cambia y el cambio es reversible.</p>" +
        "<table><tr><th>Cambio</th><th>Paso</th><th>Tipo</th></tr>" +
        "<tr><td><b>Fusión</b></td><td>Sólido → líquido</td><td>Progresivo</td></tr>" +
        "<tr><td><b>Vaporización</b></td><td>Líquido → gas</td><td>Progresivo</td></tr>" +
        "<tr><td><b>Sublimación</b></td><td>Sólido → gas</td><td>Progresivo</td></tr>" +
        "<tr><td><b>Solidificación</b></td><td>Líquido → sólido</td><td>Regresivo</td></tr>" +
        "<tr><td><b>Condensación</b></td><td>Gas → líquido</td><td>Regresivo</td></tr>" +
        "<tr><td><b>Sublimación regresiva</b> (o inversa)</td><td>Gas → sólido</td><td>Regresivo</td></tr></table>" +
        "<ul><li><b>Progresivos</b>: la sustancia <b>absorbe calor</b>. Sus partículas necesitan energía para separarse y moverse más.</li>" +
        "<li><b>Regresivos</b>: la sustancia <b>cede calor</b>. Sus partículas se frenan, se acercan y se atraen más.</li></ul>" +
        "<p>Ejemplos: un helado que se derrite (fusión), la lava que se vuelve roca (solidificación), el vaho en un cristal frío (condensación), el hielo seco que pasa a gas sin dejar charco (sublimación) y la escarcha (sublimación regresiva).</p>" +
        "<div class=\"warn\">Una gráfica de <b>enfriamiento</b> muestra cambios <b>regresivos</b>, nunca progresivos.</div>"
    },
    {
      title: "Evaporación y ebullición",
      body: "<p>La <b>vaporización</b> (líquido → gas) puede ocurrir de dos maneras.</p>" +
        "<table><tr><th></th><th>Evaporación</th><th>Ebullición</th></tr>" +
        "<tr><th>¿Dónde?</th><td>Solo en la <b>superficie</b></td><td>En <b>todo el volumen</b> (salen burbujas)</td></tr>" +
        "<tr><th>¿A qué temperatura?</th><td>A cualquiera por debajo del punto de ebullición</td><td>A una temperatura concreta: el punto de ebullición</td></tr></table>" +
        "<p>La ropa tendida se seca por evaporación: el agua pasa a gas sin llegar a 100 °C. En cambio, el agua de una olla hierve cuando alcanza los 100 °C.</p>" +
        "<div class=\"tip\">Como la evaporación ocurre en la superficie, cuanta más superficie, más rápido: una toalla extendida se seca antes que una arrugada.</div>" +
        "<div class=\"warn\">El vapor de agua es invisible. El «humo» blanco que ves sobre una olla son gotitas de agua líquida: vapor que ya se ha condensado.</div>"
    },
    {
      title: "Punto de fusión y punto de ebullición",
      body: "<p>Cada sustancia cambia de estado a unas temperaturas concretas.</p>" +
        "<ul><li><b>Punto de fusión</b>: temperatura a la que el sólido pasa a líquido.</li>" +
        "<li><b>Punto de ebullición</b>: temperatura a la que el líquido hierve y pasa a gas.</li></ul>" +
        "<p>El agua funde a 0 °C y hierve a 100 °C. El hierro funde a 1535 °C y hierve a 2750 °C. El alcohol funde a −114 °C y hierve a 78 °C.</p>" +
        "<p>Son <b>propiedades características</b> (específicas) de cada sustancia: no dependen de la cantidad que tengas y sirven para <b>identificarla</b>. Mides la temperatura a la que cambia de estado, la buscas en una tabla y ya sabes qué sustancia es.</p>" +
        "<div class=\"tip\">Al enfriar, los cambios ocurren a las mismas temperaturas: el <b>punto de solidificación</b> coincide con el de fusión y el <b>punto de condensación</b> con el de ebullición. El agua se congela a 0 °C y su vapor se condensa a 100 °C.</div>"
    },
    {
      title: "¿En qué estado está a esta temperatura?",
      body: "<p>Con el punto de fusión (PF) y el de ebullición (PE) puedes saber el estado de una sustancia a cualquier temperatura. Coloca la temperatura en esta recta:</p>" +
        "<span class=\"formula\">SÓLIDO — PF — LÍQUIDO — PE — GAS</span>" +
        "<ul><li>Por debajo del PF: <b>sólido</b>.</li><li>Entre el PF y el PE: <b>líquido</b>.</li><li>Por encima del PE: <b>gas</b>.</li></ul>" +
        "<div class=\"tip\">A 20 °C: el mercurio (PF −39 °C, PE 357 °C) es líquido, porque 20 está entre los dos. El oxígeno (PF −219 °C, PE −183 °C) es gas, porque 20 está por encima de su PE.</div>" +
        "<div class=\"warn\">Cuidado con los negativos: −219 °C es <b>más frío</b> que −183 °C. Cuanto mayor es el número detrás del signo menos, más baja es la temperatura. El helio funde a −272 °C: menos que el oxígeno.</div>"
    },
    {
      title: "La curva de calentamiento",
      body: "<p>Una <b>curva de calentamiento</b> es una gráfica de la <b>temperatura</b> (eje vertical) frente al <b>tiempo</b> (eje horizontal) mientras se da calor a una sustancia. Esta es la del agua, empezando con hielo:</p>" +
        "<svg viewBox=\"0 0 320 180\" role=\"img\" aria-label=\"Curva de calentamiento del agua con tramos horizontales a 0 y 100 grados\">" +
        "<line x1=\"44\" y1=\"12\" x2=\"44\" y2=\"160\" stroke=\"#1b2440\" stroke-width=\"2\"/><line x1=\"44\" y1=\"160\" x2=\"310\" y2=\"160\" stroke=\"#1b2440\" stroke-width=\"2\"/>" +
        "<polyline points=\"44,150 74,130 124,130 204,50 264,50 294,34\" fill=\"none\" stroke=\"#1b2440\" stroke-width=\"3\" stroke-linejoin=\"round\"/>" +
        "<text x=\"38\" y=\"134\" text-anchor=\"end\" font-size=\"11\" fill=\"#1b2440\">0</text><text x=\"38\" y=\"54\" text-anchor=\"end\" font-size=\"11\" fill=\"#1b2440\">100</text>" +
        "<text x=\"6\" y=\"10\" font-size=\"11\" fill=\"#1b2440\">T (°C)</text><text x=\"310\" y=\"175\" text-anchor=\"end\" font-size=\"11\" fill=\"#1b2440\">tiempo (min)</text>" +
        "<text x=\"99\" y=\"124\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1b2440\">fusión</text><text x=\"234\" y=\"44\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1b2440\">ebullición</text>" +
        "<text x=\"66\" y=\"152\" font-size=\"10\" fill=\"#1b2440\">sólido</text><text x=\"172\" y=\"104\" font-size=\"10\" fill=\"#1b2440\">líquido</text><text x=\"286\" y=\"28\" font-size=\"10\" fill=\"#1b2440\">gas</text></svg>" +
        "<ul><li><b>Tramos inclinados</b>: la temperatura sube y hay <b>un solo estado</b> (sólido, luego líquido, luego gas).</li>" +
        "<li><b>Tramos horizontales</b>: hay un <b>cambio de estado</b> y conviven dos estados. En el primero (0 °C) hay sólido y líquido: es la fusión. En el segundo (100 °C) hay líquido y gas: es la ebullición.</li></ul>" +
        "<div class=\"tip\">La altura del primer tramo horizontal es el punto de fusión. La del segundo, el punto de ebullición. Pruébalo en el laboratorio interactivo del tema.</div>"
    },
    {
      title: "¿Por qué la temperatura se queda quieta?",
      body: "<p>Durante un cambio de estado la temperatura <b>permanece constante</b>, aunque sigas calentando. ¿Adónde va ese calor?</p>" +
        "<p>La energía que absorbe la sustancia no se usa para subir la temperatura, sino para <b>cambiar de estado</b>: para que las partículas venzan las fuerzas que las mantienen unidas y cambien de posición (fusión) o se separen del todo (ebullición). Hasta que no ha cambiado <b>toda</b> la sustancia, el termómetro no se mueve. El agua sigue a 100 °C hasta que desaparece la última gota.</p>" +
        "<p>En una <b>curva de enfriamiento</b> la línea baja y todo ocurre al revés: un gas que se enfría primero se <b>condensa</b> (primer tramo horizontal, en el punto de ebullición) y después se <b>solidifica</b> (segundo tramo horizontal, en el punto de fusión). Ahí la sustancia cede calor y la temperatura tampoco cambia.</p>" +
        "<div class=\"warn\">Tramo horizontal no significa «no pasa nada». Significa «está cambiando de estado».</div>"
    },
    {
      title: "En el laboratorio: hielo con sal y líquidos que hierven",
      body: "<p><b>Hielo y sal.</b> Dos vasos con 100 g de hielo picado y 20 mL de agua fría. Solo al vaso B se le añaden 30 g de sal. Se mide la temperatura de los dos cada minuto durante 12 minutos.</p>" +
        "<ul><li>Variable independiente: si hay sal o no. Dependiente: la temperatura. Controladas: cantidad de hielo y de agua.</li>" +
        "<li>El vaso A (sin sal) se mantiene en 0 °C mientras queda hielo: es el punto de fusión del agua.</li>" +
        "<li>En el vaso B la temperatura baja de 0 °C: con sal, el hielo funde a una temperatura más baja. Por eso se echa sal en las carreteras. Con un frío extremo, la sal ya no basta.</li></ul>" +
        "<p><b>Curva de calentamiento de dos líquidos.</b> Se calientan 80 mL de cada líquido y se anota la temperatura cada 2 minutos. Cuando se estabiliza, el líquido hierve: ese valor es su punto de ebullición y sirve para identificarlo.</p>" +
        "<div class=\"tip\">El termómetro no debe tocar el fondo ni las paredes del vaso.</div>"
    },
    {
      title: "Ejemplo resuelto: leer una curva paso a paso",
      body: "<p>Se calienta un sólido: de 0 a 5 min sube de −20 °C a 15 °C; de 5 a 12 min se mantiene en 15 °C; de 12 a 20 min sube hasta 70 °C; de 20 a 26 min se mantiene en 70 °C; de 26 a 30 min sube hasta 95 °C.</p>" +
        "<ol><li><b>¿Calentamiento o enfriamiento?</b> La temperatura sube con el tiempo: calentamiento.</li>" +
        "<li><b>Busca los tramos horizontales.</b> Hay dos: a 15 °C y a 70 °C.</li>" +
        "<li><b>Puntos.</b> Fusión: 15 °C. Ebullición: 70 °C.</li>" +
        "<li><b>Duración.</b> Resta los tiempos: la fusión dura 12 − 5 = 7 min y la ebullición 26 − 20 = 6 min.</li>" +
        "<li><b>Estados.</b> Minuto 3: sólido. Minuto 8: sólido y líquido. Minuto 15: líquido. Minuto 22: líquido y gas. Minuto 28: gas.</li>" +
        "<li><b>A 40 °C</b> está entre 15 y 70: líquido.</li></ol>" +
        "<div class=\"warn\">Errores típicos: dar el minuto final en vez de la duración y olvidar que en el tramo horizontal hay dos estados.</div>"
    }
  ],

  cards: [
    ["¿Cuáles son los tres estados de agregación?", "Sólido, líquido y gas."],
    ["Propiedades de un sólido", "Forma propia, volumen fijo y no se puede comprimir."],
    ["Propiedades de un líquido", "Volumen fijo, adopta la forma del recipiente y no se puede comprimir."],
    ["Propiedades de un gas", "Sin forma ni volumen propios: ocupa todo el espacio disponible. Se puede comprimir."],
    ["¿Cómo están las partículas de un sólido?", "Muy juntas, ordenadas, en posiciones fijas y con fuerzas intensas. Solo vibran."],
    ["¿Cómo están las partículas de un líquido?", "Juntas pero desordenadas: cambian de posición sin perder el contacto."],
    ["¿Cómo están las partículas de un gas?", "Totalmente separadas, casi sin fuerzas de atracción. Movimiento caótico y muy rápido."],
    ["Fusión", "Paso de sólido a líquido. Cambio progresivo."],
    ["Solidificación", "Paso de líquido a sólido. Cambio regresivo."],
    ["Vaporización", "Paso de líquido a gas. Puede ser evaporación o ebullición."],
    ["Condensación", "Paso de gas a líquido. Ejemplo: el vaho en un cristal frío."],
    ["Sublimación", "Paso directo de sólido a gas, sin pasar por líquido. Ejemplo: el hielo seco."],
    ["Sublimación regresiva (o inversa)", "Paso directo de gas a sólido. Ejemplo: la escarcha."],
    ["¿Qué es un cambio progresivo?", "El que ocurre cuando la sustancia absorbe calor: fusión, vaporización y sublimación."],
    ["¿Qué es un cambio regresivo?", "El que ocurre cuando la sustancia cede calor: solidificación, condensación y sublimación regresiva."],
    ["¿Qué diferencia hay entre evaporación y ebullición?", "Evaporación: en la superficie y a cualquier temperatura. Ebullición: en todo el líquido y a una temperatura concreta."],
    ["Punto de fusión", "Temperatura a la que un sólido pasa a líquido. Coincide con el punto de solidificación."],
    ["Punto de ebullición", "Temperatura a la que un líquido hierve y pasa a gas. Coincide con el punto de condensación."],
    ["Puntos de fusión y ebullición del agua", "Funde a 0 °C y hierve a 100 °C."],
    ["¿Por qué los puntos de fusión y ebullición son propiedades características?", "Porque cada sustancia tiene los suyos y sirven para identificarla."],
    ["¿Cómo saber el estado a una temperatura T?", "Por debajo del punto de fusión, sólido. Entre fusión y ebullición, líquido. Por encima del de ebullición, gas."],
    ["¿Qué indica un tramo horizontal en una curva de calentamiento?", "Un cambio de estado: la temperatura no varía y conviven dos estados."],
    ["¿Por qué no sube la temperatura durante un cambio de estado?", "Porque la energía absorbida se usa en cambiar de estado, no en calentar."],
    ["¿Qué le hace la sal al hielo?", "Hace que funda a una temperatura más baja que 0 °C. Por eso se echa en las carreteras."]
  ],

  questions: [
    // --- States, properties and particles ---
    { t: "mc", q: "Tapas la punta de una jeringa llena de aire y empujas el émbolo: el aire se comprime. Si la llenas de agua, no puedes. ¿Por qué?",
      o: ["Las partículas del gas están muy separadas y pueden acercarse; las del líquido ya están juntas", "Las partículas del gas son más pequeñas que las del líquido", "El agua pesa más que el aire", "Las partículas del líquido no se mueven"], a: 0,
      e: "Los gases son compresibles porque entre sus partículas hay mucho espacio. En los líquidos las partículas ya están en contacto, por eso son incompresibles." },
    { t: "tf", q: "Un gas no tiene volumen propio: ocupa todo el espacio del recipiente y se puede comprimir.", a: true,
      e: "Es la definición del estado gaseoso. Sólidos y líquidos, en cambio, mantienen su volumen y son incompresibles." },
    { t: "sort", q: "¿De qué estado es cada característica?", buckets: ["Sólido", "Líquido", "Gas"],
      items: [["Tiene forma propia", 0], ["Volumen fijo, pero toma la forma del recipiente", 1], ["Ocupa todo el espacio disponible", 2], ["Se puede comprimir", 2], ["Fuerzas de atracción intensas entre partículas", 0], ["Fuerzas de atracción muy débiles o inexistentes", 2]],
      e: "Sólido: forma y volumen fijos, fuerzas intensas. Líquido: volumen fijo y forma del recipiente. Gas: ocupa todo, se comprime y sus partículas casi no se atraen." },
    { t: "match", q: "Une cada estado con la descripción de sus partículas.",
      pairs: [["Sólido", "Muy juntas, ordenadas y en posiciones fijas: solo vibran"], ["Líquido", "Juntas pero desordenadas: cambian de posición sin perder el contacto"], ["Gas", "Totalmente separadas, con movimiento caótico y muy rápido"]],
      e: "Del sólido al gas, las partículas están cada vez más separadas, más desordenadas y se mueven más deprisa." },

    // --- The six changes ---
    { t: "match", q: "Une cada cambio de estado con el paso que representa.",
      pairs: [["Fusión", "Sólido → líquido"], ["Vaporización", "Líquido → gas"], ["Sublimación", "Sólido → gas"], ["Solidificación", "Líquido → sólido"], ["Condensación", "Gas → líquido"], ["Sublimación regresiva", "Gas → sólido"]],
      e: "Tres cambios van hacia el gas (fusión, vaporización, sublimación) y cada uno tiene su inverso (solidificación, condensación, sublimación regresiva)." },
    { t: "match", q: "Une cada situación con su cambio de estado.",
      pairs: [["Un helado que se derrite", "Fusión"], ["La lava que se convierte en roca", "Solidificación"], ["Un charco que se seca al sol", "Vaporización"], ["El hielo seco que pasa a gas sin dejar líquido", "Sublimación"], ["La escarcha que aparece en una ventana", "Sublimación regresiva"]],
      e: "Derretirse es fusión; la lava líquida se solidifica; el charco se evapora (vaporización); el hielo seco sublima; la escarcha es vapor de agua que pasa directamente a hielo." },
    { t: "mc", q: "Después de la ducha, el espejo del baño se llena de gotitas. ¿Qué cambio de estado ha ocurrido?",
      o: ["Condensación", "Vaporización", "Fusión", "Sublimación"], a: 0,
      e: "El vapor de agua (gas) toca el espejo frío, cede calor y pasa a líquido: condensación." },
    { t: "fill", q: "El paso de sólido a líquido se llama ___.", a: ["fusión"],
      e: "Fusión: sólido → líquido. Es un cambio progresivo, porque la sustancia absorbe calor." },
    { t: "fill", q: "El paso directo de sólido a gas, sin pasar por líquido, se llama ___.", a: ["sublimación", "sublimación directa", "sublimación progresiva"],
      e: "Sublimación: sólido → gas. Es lo que le pasa al hielo seco. El cambio contrario es la sublimación regresiva o inversa." },
    { t: "sort", q: "Clasifica los cambios de estado.", buckets: ["Progresivo (absorbe calor)", "Regresivo (cede calor)"],
      items: [["Fusión", 0], ["Vaporización", 0], ["Sublimación", 0], ["Solidificación", 1], ["Condensación", 1], ["Sublimación regresiva", 1]],
      e: "Progresivos: hacia el gas, absorbiendo calor. Regresivos: hacia el sólido, cediendo calor." },
    { t: "fill", q: "Los cambios de estado que ocurren cuando la sustancia cede calor se llaman cambios ___.", a: ["regresivos", "regresivo"],
      e: "Regresivos: solidificación, condensación y sublimación regresiva. Los que absorben calor son progresivos." },
    { t: "tf", q: "La solidificación es un cambio progresivo porque la sustancia absorbe calor al congelarse.", a: false,
      e: "Para solidificarse la sustancia cede calor: es un cambio regresivo." },

    // --- Evaporation vs boiling ---
    { t: "mc", q: "Tiendes una camiseta mojada en un día a 25 °C y al cabo de unas horas está seca. ¿Qué ha ocurrido?",
      o: ["Evaporación: el agua pasa a gas por su superficie sin llegar a 100 °C", "Ebullición: el agua ha hervido", "Condensación: el agua ha pasado al aire", "Sublimación: el agua ha pasado directamente a gas"], a: 0,
      e: "La evaporación ocurre en la superficie del líquido a cualquier temperatura por debajo del punto de ebullición." },
    { t: "sort", q: "¿Evaporación o ebullición?", buckets: ["Evaporación", "Ebullición"],
      items: [["Ocurre solo en la superficie del líquido", 0], ["Ocurre en todo el volumen y salen burbujas", 1], ["Ocurre a cualquier temperatura por debajo del punto de ebullición", 0], ["Ocurre a una temperatura concreta", 1], ["Un charco que se seca", 0], ["El agua de una olla a 100 °C", 1]],
      e: "Las dos son vaporización. La evaporación es superficial y a cualquier temperatura; la ebullición es en todo el líquido y solo en el punto de ebullición." },
    { t: "tf", q: "Para que el agua líquida pase a gas es imprescindible que llegue a 100 °C.", a: false,
      e: "El agua también se evapora por debajo de 100 °C, por su superficie. Así se seca la ropa o un charco." },
    { t: "fill", q: "La vaporización que ocurre solo en la superficie del líquido se llama ___.", a: ["evaporación"],
      e: "Evaporación: en la superficie y a cualquier temperatura. Si ocurre en todo el líquido, es ebullición." },

    // --- Melting and boiling points ---
    { t: "tf", q: "El punto de fusión y el punto de solidificación de una sustancia son la misma temperatura.", a: true,
      e: "El cambio ocurre a la misma temperatura en los dos sentidos: el agua funde y se congela a 0 °C." },
    { t: "mc", q: "El punto de ebullición del alcohol es 78 °C. Si enfrías vapor de alcohol, ¿a qué temperatura se condensa?",
      o: ["A 78 °C", "A 0 °C", "A 100 °C", "A −78 °C"], a: 0,
      e: "El punto de condensación coincide con el punto de ebullición: 78 °C." },
    { t: "mc", q: "En el laboratorio calientas dos líquidos desconocidos. La temperatura del líquido 1 se estabiliza en 78 °C y la del líquido 2 en 100 °C. Puntos de ebullición: agua 100 °C, alcohol 78 °C. ¿Qué son?",
      o: ["El 1 es alcohol y el 2 es agua", "El 1 es agua y el 2 es alcohol", "Los dos son agua, pero hay más cantidad del 2", "No se puede saber con el punto de ebullición"], a: 0,
      e: "La temperatura a la que se estabiliza cada líquido al hervir es su punto de ebullición: 78 °C es alcohol y 100 °C es agua." },
    { t: "num", q: "Calientas un líquido y mides su temperatura cada 2 minutos: 22, 36, 50, 64, 78, 78, 78 y 78 °C. ¿Cuál es su punto de ebullición, en °C?", a: 78, tol: 0, u: "°C",
      e: "La temperatura deja de subir y se queda en 78 °C: el líquido está hirviendo. Ese valor es el punto de ebullición." },

    // --- State at a given temperature ---
    { t: "mc", q: "El benceno funde a 5,5 °C y hierve a 80,2 °C. ¿En qué estado está en un día de invierno a 0 °C?",
      o: ["Sólido", "Líquido", "Gas", "Sólido y líquido a la vez"], a: 0,
      e: "0 °C está por debajo de su punto de fusión (5,5 °C), así que es sólido." },
    { t: "mc", q: "El sodio es un metal que funde a 98 °C y hierve a 883 °C. ¿En qué estado está a 150 °C?",
      o: ["Líquido", "Sólido, porque es un metal", "Gas", "Depende de la cantidad de sodio"], a: 0,
      e: "150 °C está entre el punto de fusión (98 °C) y el de ebullición (883 °C): líquido." },
    { t: "sort", q: "¿En qué estado está cada sustancia a −50 °C? Datos (fusión / ebullición): mercurio −39 / 357 °C; alcohol −114 / 78 °C; amoniaco −78 / −34 °C; oxígeno −219 / −183 °C; helio −272 / −260 °C.",
      buckets: ["Sólido", "Líquido", "Gas"],
      items: [["Mercurio", 0], ["Alcohol", 1], ["Amoniaco", 1], ["Oxígeno", 2], ["Helio", 2]],
      e: "−50 °C está por debajo del punto de fusión del mercurio (sólido), entre los dos puntos del alcohol y del amoniaco (líquidos) y por encima del punto de ebullición del oxígeno y del helio (gases)." },
    { t: "order", q: "Ordena estas sustancias de menor a mayor punto de fusión: helio (−272 °C), oxígeno (−219 °C), alcohol (−114 °C), mercurio (−39 °C).",
      items: ["Helio", "Oxígeno", "Alcohol", "Mercurio"],
      e: "Con temperaturas negativas, la más baja es la que tiene el número mayor detrás del signo menos: −272 < −219 < −114 < −39." },

    // --- Reading heating curves ---
    { t: "match", q: "Calientas hielo desde −10 °C hasta pasar de 100 °C. Une cada tramo de la curva con lo que hay en el recipiente.",
      pairs: [["La temperatura sube de −10 °C a 0 °C", "Solo sólido"], ["La temperatura se mantiene en 0 °C", "Sólido y líquido"], ["La temperatura sube de 0 °C a 100 °C", "Solo líquido"], ["La temperatura se mantiene en 100 °C", "Líquido y gas"], ["La temperatura sube por encima de 100 °C", "Solo gas"]],
      e: "En los tramos inclinados hay un solo estado. En los horizontales conviven dos: es un cambio de estado (fusión a 0 °C, ebullición a 100 °C)." },
    { t: "order", q: "Calientas un trozo de hielo a −20 °C hasta 120 °C. Ordena lo que va ocurriendo.",
      items: ["El hielo se calienta hasta 0 °C", "El hielo funde a 0 °C", "El agua líquida se calienta hasta 100 °C", "El agua hierve a 100 °C", "El vapor se calienta por encima de 100 °C"],
      e: "Sólido que se calienta, fusión, líquido que se calienta, ebullición y gas que se calienta: tres tramos inclinados y dos horizontales." },
    { t: "num", q: "Calientas un sólido y anotas: min 0, −15 °C; min 3, 5 °C; min 8, 5 °C; min 14, 65 °C; min 20, 65 °C; min 24, 95 °C. ¿Cuál es su punto de fusión, en °C?", a: 5, tol: 0, u: "°C",
      e: "El primer tramo de temperatura constante (del minuto 3 al 8) está a 5 °C: ahí funde." },
    { t: "num", q: "Curva de calentamiento de un sólido: de 0 a 4 min sube de −30 °C a 10 °C; de 4 a 9 min se mantiene en 10 °C; de 9 a 17 min sube de 10 °C a 90 °C; de 17 a 23 min se mantiene en 90 °C; de 23 a 26 min sube hasta 120 °C. ¿Cuál es su punto de ebullición, en °C?", a: 90, tol: 0, u: "°C",
      e: "El segundo tramo horizontal (del minuto 17 al 23) está a 90 °C: es la ebullición. El primero, a 10 °C, es la fusión." },
    { t: "num", q: "Curva de calentamiento de un sólido: de 0 a 4 min sube de −30 °C a 10 °C; de 4 a 9 min se mantiene en 10 °C; de 9 a 17 min sube de 10 °C a 90 °C; de 17 a 23 min se mantiene en 90 °C; de 23 a 26 min sube hasta 120 °C. ¿Durante cuántos minutos está toda la sustancia en estado líquido (sin fundirse ni hervir)?", a: 8, tol: 0, u: "min",
      e: "Solo líquido es el tramo inclinado entre los dos horizontales: del minuto 9 al 17. 17 − 9 = 8 min." },
    { t: "sort", q: "Curva de calentamiento de un sólido: de 0 a 4 min sube de −30 °C a 10 °C; de 4 a 9 min se mantiene en 10 °C; de 9 a 17 min sube hasta 90 °C; de 17 a 23 min se mantiene en 90 °C; de 23 a 26 min sube hasta 120 °C. ¿Cuántos estados hay en el recipiente en cada momento?",
      buckets: ["Un solo estado", "Dos estados a la vez"],
      items: [["Minuto 2", 0], ["Minuto 6", 1], ["Minuto 12", 0], ["Minuto 20", 1], ["Minuto 25", 0]],
      e: "En los minutos 6 y 20 la temperatura no cambia: hay un cambio de estado y conviven dos estados. En los minutos 2, 12 y 25 la temperatura sube: un solo estado (sólido, líquido y gas)." },
    { t: "num", q: "Calientas un sólido y anotas: min 0, −20 °C; min 6, 15 °C; min 13, 15 °C; min 21, 75 °C; min 25, 75 °C; min 30, 100 °C. ¿Cuántos minutos dura la fusión?", a: 7, tol: 0, u: "min",
      e: "La fusión es el primer tramo de temperatura constante (15 °C), del minuto 6 al 13: 13 − 6 = 7 min." },
    { t: "num", q: "Calientas un sólido: de 0 a 10 min sube de −40 °C a 30 °C; de 10 a 18 min se mantiene en 30 °C; a partir del minuto 18 vuelve a subir. Contando desde el principio, ¿cuántos minutos tarda en estar totalmente en estado líquido?", a: 18, tol: 0, u: "min",
      e: "La fusión empieza en el minuto 10 y termina en el 18. Hasta el minuto 18 no se ha fundido todo el sólido." },
    { t: "mc", q: "Calientas agua líquida en una olla destapada. Llega a 100 °C y sigues calentando 5 minutos más; todavía queda agua. ¿Qué marca el termómetro y qué hay en la olla?",
      o: ["100 °C; agua líquida y vapor a la vez", "Más de 100 °C; solo agua líquida muy caliente", "100 °C; solo vapor", "Más de 100 °C; agua líquida y vapor"], a: 0,
      e: "Durante la ebullición la temperatura se queda en 100 °C mientras quede líquido, y conviven líquido y gas." },
    { t: "mc", q: "¿Por qué la temperatura no sube mientras un sólido se está fundiendo, aunque se siga calentando?",
      o: ["Porque la energía que absorbe se usa en cambiar de estado, no en subir la temperatura", "Porque durante la fusión la sustancia deja de absorber calor", "Porque el termómetro no mide bien las mezclas de sólido y líquido", "Porque el calor se pierde por completo en el aire"], a: 0,
      e: "La energía se emplea en que las partículas venzan las fuerzas que las mantienen fijas y cambien de posición. Hasta que todo ha fundido, la temperatura no cambia." },
    { t: "tf", q: "Mientras el hielo se funde, su temperatura sigue subiendo poco a poco.", a: false,
      e: "Durante todo el cambio de estado la temperatura es constante: el hielo que se funde está a 0 °C hasta que desaparece." },
    { t: "mc", q: "En una curva de calentamiento, ¿cuál es la variable independiente?",
      o: ["El tiempo", "La temperatura", "El estado de la sustancia", "El punto de fusión"], a: 0,
      e: "El tiempo es la variable independiente (eje horizontal) y la temperatura la dependiente (eje vertical)." },

    // --- Reading cooling curves ---
    { t: "mc", q: "De un experimento tienes estos datos: min 0, 90 °C; min 5, 44 °C; min 12, 44 °C; min 20, 10 °C. ¿Qué tipo de gráfica sale?",
      o: ["De enfriamiento, porque la temperatura baja al pasar el tiempo", "De calentamiento, porque tiene un tramo horizontal", "De calentamiento, porque empieza a temperatura alta", "No se puede saber sin conocer la sustancia"], a: 0,
      e: "La sustancia empieza a 90 °C y termina a 10 °C: la temperatura baja con el tiempo, así que es una gráfica de enfriamiento." },
    { t: "mc", q: "Un líquido a 200 °C se deja enfriar: de 0 a 12 min baja hasta 115 °C; de 12 a 20 min se mantiene en 115 °C; de 20 a 35 min baja hasta 30 °C. ¿Qué cambio de estado ocurre entre los minutos 12 y 20?",
      o: ["Solidificación", "Fusión", "Condensación", "Vaporización"], a: 0,
      e: "Es un líquido que se enfría: en el tramo horizontal pasa a sólido. Es la solidificación, un cambio regresivo." },
    { t: "mc", q: "Un líquido a 110 °C se enfría. La temperatura baja hasta 60 °C, se mantiene un rato en 60 °C y después sigue bajando hasta 20 °C. ¿En qué estado está la sustancia a 85 °C?",
      o: ["Líquido", "Sólido", "Sólido y líquido a la vez", "Gas"], a: 0,
      e: "Su punto de solidificación es 60 °C. A 85 °C todavía no ha llegado a él: sigue siendo líquido. Por debajo de 60 °C es sólido." },
    { t: "mc", q: "Un metal fundido se enfría: de 0 a 20 min baja de 450 °C a 232 °C; de 20 a 35 min se mantiene en 232 °C; de 35 a 60 min baja hasta 40 °C. Puntos de fusión: estaño 232 °C, plomo 327 °C, zinc 420 °C. ¿Qué metal es?",
      o: ["Estaño", "Plomo", "Zinc", "No se puede saber con una gráfica de enfriamiento"], a: 0,
      e: "El tramo horizontal marca el punto de solidificación, que coincide con el de fusión: 232 °C es el estaño." },
    { t: "num", q: "Un gas se enfría y anotas: min 0, 150 °C; min 6, 80 °C; min 14, 80 °C; min 20, 20 °C; min 25, 20 °C; min 30, −5 °C. ¿Cuántos minutos dura la condensación?", a: 8, tol: 0, u: "min",
      e: "Al enfriar un gas, el primer tramo horizontal (80 °C) es la condensación: del minuto 6 al 14, 14 − 6 = 8 min." },
    { t: "num", q: "Un gas a 130 °C se enfría: de 0 a 5 min baja hasta 95 °C; de 5 a 9 min se mantiene en 95 °C; de 9 a 18 min baja hasta 12 °C; de 18 a 24 min se mantiene en 12 °C; de 24 a 28 min baja hasta −10 °C. ¿Cuál es su punto de solidificación, en °C?", a: 12, tol: 0, u: "°C",
      e: "El gas primero se condensa (95 °C) y después el líquido se solidifica en el segundo tramo horizontal: 12 °C." },
    { t: "order", q: "Un gas a 120 °C se enfría hasta convertirse en un sólido a −10 °C. Ordena lo que va ocurriendo.",
      items: ["El gas se enfría", "Condensación (temperatura constante)", "El líquido se enfría", "Solidificación (temperatura constante)", "El sólido se enfría"],
      e: "Es la curva de calentamiento recorrida al revés: primero la condensación y después la solidificación, las dos a temperatura constante." },
    { t: "tf", q: "En la curva de enfriamiento de un gas que acaba siendo sólido, el primer tramo horizontal corresponde a la condensación.", a: true,
      e: "Al enfriarse, el gas llega primero a su punto de condensación (gas → líquido). La solidificación ocurre después, a una temperatura más baja." },

    // --- Practicals ---
    { t: "mc", q: "Práctica del hielo y la sal: dos vasos con 100 g de hielo y 20 mL de agua; solo al vaso B se le añaden 30 g de sal. ¿Cuál es la variable independiente?",
      o: ["Si se añade sal o no", "La temperatura de cada vaso", "La cantidad de hielo", "El tiempo que se remueve"], a: 0,
      e: "La variable independiente es lo que cambias: la sal. La temperatura es la dependiente (lo que mides) y la cantidad de hielo se mantiene igual (controlada)." },
    { t: "num", q: "En la práctica del hielo y la sal, el vaso A solo tiene hielo picado y un poco de agua. ¿A qué temperatura, en °C, se mantiene mientras queda hielo?", a: 0, tol: 0, u: "°C",
      e: "Mientras el hielo se funde, la temperatura se queda en el punto de fusión del agua: 0 °C." },
    { t: "mc", q: "¿Por qué se echa sal en las carreteras cuando hiela?",
      o: ["Porque con sal el hielo funde a una temperatura más baja que 0 °C", "Porque la sal calienta el asfalto", "Porque la sal sube el punto de fusión del hielo", "Porque la sal absorbe el agua de la carretera"], a: 0,
      e: "La sal hace que el hielo funda (y el agua se congele) por debajo de 0 °C, así que a unos pocos grados bajo cero no se forma hielo." },
    { t: "order", q: "Práctica de la curva de calentamiento de un líquido. Ordena los pasos.",
      items: ["Poner 80 mL del líquido en un vaso de precipitados", "Introducir el termómetro sin que toque el fondo", "Encender el fuego y poner en marcha el cronómetro", "Anotar la temperatura cada 2 minutos hasta que se estabilice", "Dibujar la gráfica temperatura-tiempo con los datos"],
      e: "Primero se prepara el montaje, después se calienta midiendo a intervalos iguales y al final se representan los datos para leer el punto de ebullición." }
  ]
});
