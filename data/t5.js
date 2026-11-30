window.STUDY.topics.push({
  id: "mezclas",
  sym: "Mz", num: 5,
  title: "Sustancias puras y mezclas",
  unit: "Unidad 2 · Descubriendo los secretos de la materia",
  color: "#b9a4f5",
  intro: "Clasifica la materia en sustancias puras y mezclas y elige la técnica adecuada para separar cada mezcla.",
  gens: [], labs: [],

  lessons: [
    {
      title: "El mapa de la materia",
      body:
        "<p>La <b>materia</b> es todo lo que ocupa un lugar en el espacio y tiene masa. Toda la materia se reparte en dos grandes grupos:</p>" +
        "<ul>" +
        "<li><b>Sustancias puras</b>: formadas por un único tipo de sustancia. Pueden ser <b>elementos</b> o <b>compuestos</b>.</li>" +
        "<li><b>Mezclas</b>: combinación física de dos o más sustancias puras. Pueden ser <b>heterogéneas</b> u <b>homogéneas</b> (disoluciones).</li>" +
        "</ul>" +
        "<p>Ojo: «homogéneo» y «heterogéneo» hablan del <i>aspecto</i>. Algo es homogéneo si no distingues componentes en él, y heterogéneo si los distingues.</p>" +
        "<p>Todas las sustancias puras tienen aspecto homogéneo. Las mezclas, en cambio, pueden tener aspecto homogéneo (agua con sal) o heterogéneo (granito).</p>" +
        "<div class=\"warn\">Que algo se vea uniforme no significa que sea puro. El agua con sal, el aire y el acero se ven uniformes y son mezclas.</div>" +
        "<p>Casi todo lo que te rodea son mezclas. Conseguir agua pura es costoso: casi toda el agua de tu entorno lleva otras sustancias.</p>",
    },
    {
      title: "Elementos y compuestos",
      body:
        "<p>Las sustancias puras son de dos tipos:</p>" +
        "<ul>" +
        "<li><b>Elemento</b>: <b>no puede descomponerse</b> en otras sustancias. Está formado por un único tipo de átomos. Ejemplos: oro (Au), hierro (Fe), cobre (Cu), oxígeno (O).</li>" +
        "<li><b>Compuesto</b>: <b>sí puede descomponerse</b> en otras sustancias. Está formado por más de un tipo de átomo. Ejemplos: agua (H<sub>2</sub>O, se descompone en hidrógeno y oxígeno), sal de cocina (NaCl), azúcar.</li>" +
        "</ul>" +
        "<p>No confundas compuesto con mezcla:</p>" +
        "<table>" +
        "<tr><th></th><th>Mezcla</th><th>Compuesto</th></tr>" +
        "<tr><td>Proporción</td><td>Variable</td><td>Siempre la misma</td></tr>" +
        "<tr><td>Componentes</td><td>Cada uno mantiene sus propiedades</td><td>No se identifican: es el producto de un cambio químico</td></tr>" +
        "<tr><td>Separación</td><td>Métodos físicos (filtrar, imantar, evaporar...)</td><td>Solo con reacciones químicas</td></tr>" +
        "<tr><td>Ejemplo</td><td>Agua con sal, aire</td><td>Agua, sal de cocina</td></tr>" +
        "</table>" +
        "<div class=\"warn\">El agua es una sustancia pura, pero no es un elemento: es un compuesto.</div>",
    },
    {
      title: "Propiedades específicas",
      body:
        "<p>Cada sustancia pura tiene unas propiedades físicas propias, como su densidad o las temperaturas a las que cambia de estado. Ninguna otra sustancia las comparte: son sus <b>propiedades específicas</b>.</p>" +
        "<p>Agua pura: densidad 1000 kg/m³, congela a 0 °C y hierve a 100 °C. Siempre.</p>" +
        "<p>Las propiedades de una mezcla <b>no son específicas</b>: dependen de la proporción de sus componentes. El agua con sal hierve por encima de 100 °C, por ejemplo a 101 °C con una cucharada de sal y a 102 °C con dos.</p>" +
        "<p>Las sustancias puras que forman una mezcla se llaman <b>componentes</b>. Dentro de la mezcla, cada componente <b>conserva</b> sus propiedades específicas.</p>" +
        "<div class=\"tip\">Idea clave del tema: las propiedades específicas sirven para identificar los componentes de una mezcla y para separarlos. Cada técnica de separación aprovecha una propiedad distinta.</div>",
    },
    {
      title: "Mezclas heterogéneas y homogéneas",
      body:
        "<p>En una <b>mezcla heterogénea</b> los componentes se diferencian visualmente y están repartidos de forma irregular. Por eso, partes distintas de la mezcla tienen propiedades distintas. Ejemplos: granito, ensalada, agua y aceite, sopa.</p>" +
        "<p>Sus componentes pueden estar en el mismo estado o en estados distintos: solo sólidos (arena con hierro), solo líquidos (vinagreta), líquido y sólido (sopa), líquido y gas (champán).</p>" +
        "<p>Una <b>suspensión</b> es una mezcla heterogénea con pequeñas partículas sólidas suspendidas en un líquido. Con el tiempo van al fondo o a la superficie, según su densidad. Ejemplo: agua y café molido.</p>" +
        "<p>En una <b>mezcla homogénea</b> o <b>disolución</b> no se distinguen los componentes, ni siquiera con un microscopio. Se reparten de forma uniforme, así que todas sus partes tienen las mismas propiedades. Ejemplos: agua con sal, aire, vinagre, acero.</p>" +
        "<div class=\"warn\">La sal disuelta no desaparece. Sus partículas son tan pequeñas que atraviesan un filtro de papel. Si evaporas el agua, la sal vuelve a aparecer.</div>",
    },
    {
      title: "Disoluciones: soluto y disolvente",
      body:
        "<p>En una disolución hay dos tipos de componentes:</p>" +
        "<ul><li><b>Disolvente</b>: el componente <b>mayoritario</b>.</li><li><b>Soluto</b>: el componente (o componentes) que está en <b>menor cantidad</b>.</li></ul>" +
        "<p>Según el estado del disolvente, la disolución es:</p>" +
        "<table>" +
        "<tr><th>Tipo</th><th>Disolvente</th><th>Ejemplo</th></tr>" +
        "<tr><td>Sólida</td><td>Un sólido</td><td>Acero: carbono en hierro</td></tr>" +
        "<tr><td>Líquida</td><td>Un líquido</td><td>Agua mineral: sales en agua</td></tr>" +
        "<tr><td>Gaseosa</td><td>Un gas</td><td>Aire: oxígeno en nitrógeno</td></tr>" +
        "</table>" +
        "<p>Las disoluciones <b>acuosas</b> (el disolvente es agua) son las más habituales. Las disoluciones sólidas de metales se llaman <b>aleaciones</b>.</p>" +
        "<p>La masa de la disolución es la suma de las masas de soluto y disolvente. Para saber cuánto soluto hay, se usa el porcentaje en masa:</p>" +
        "<span class=\"formula\">% en masa = (masa de soluto / masa de disolución) · 100</span>" +
        "<div class=\"tip\">20 g de sal en 180 g de agua: masa total 20 + 180 = 200 g. Porcentaje de sal: (20 / 200) · 100 = 10 %.</div>",
    },
    {
      title: "Mezclas casi homogéneas: los coloides",
      body:
        "<p>Algunas mezclas heterogéneas engañan: a simple vista parecen homogéneas, pero con un microscopio se distinguen sus componentes. Es el caso de los <b>coloides</b>.</p>" +
        "<p>En un coloide, un componente minoritario (<b>fase dispersa</b>) está repartido en fragmentos minúsculos dentro de otro mayoritario (<b>medio de dispersión</b>). Son mezclas estables.</p>" +
        "<table>" +
        "<tr><th>Coloide</th><th>Qué hay disperso y dónde</th><th>Ejemplo</th></tr>" +
        "<tr><td>Aerosol</td><td>Sólido o líquido en un gas</td><td>Nubes</td></tr>" +
        "<tr><td>Gel</td><td>Líquido en un sólido</td><td>Gelatina</td></tr>" +
        "<tr><td>Sol</td><td>Sólido en un líquido</td><td>Pintura</td></tr>" +
        "<tr><td>Emulsión</td><td>Un líquido en otro inmiscible</td><td>Leche</td></tr>" +
        "<tr><td>Espuma</td><td>Gas en un líquido o sólido</td><td>Espuma del mar</td></tr>" +
        "</table>" +
        "<p>Dos líquidos son <b>miscibles</b> si al mezclarse forman una disolución (agua y vinagre) e <b>inmiscibles</b> si no (agua y aceite).</p>" +
        "<div class=\"warn\">La leche no es una mezcla homogénea: es un coloide. Sus gotas de grasa son tan pequeñas que tampoco quedan retenidas en un filtro de papel.</div>",
    },
    {
      title: "Separar por tamaño, magnetismo y solubilidad",
      body:
        "<p>Para separar mezclas <b>heterogéneas</b> se usan métodos mecánicos. Cada uno tiene su «secreto»:</p>" +
        "<ul>" +
        "<li><b>Tamizado</b> (tamaño): separa sólidos de distintos tamaños. Las partículas pequeñas pasan por los huecos del tamiz y las grandes se quedan. Ejemplo: arena y piedras, harina y grumos.</li>" +
        "<li><b>Filtrado</b>: separa un sólido <b>no disuelto</b> de un líquido. El papel de filtro retiene los fragmentos mayores que sus poros. Material: papel de filtro, embudo y vaso de precipitados. Ejemplo: agua con arena o con café molido.</li>" +
        "<li><b>Imantación</b> (propiedades magnéticas): un imán atrae los componentes metálicos ferrosos. Ejemplo: clavos o limaduras de hierro mezclados con arena.</li>" +
        "<li><b>Lixiviación</b> (solubilidad): un líquido disuelve un componente de una mezcla sólida y deja el otro intacto. Ejemplo: sal y azúcar con alcohol. El azúcar se disuelve y la sal se queda en el fondo.</li>" +
        "</ul>" +
        "<div class=\"warn\">Tamizado: sólido con sólido. Filtrado: sólido con líquido. Y el filtrado nunca separa lo que está disuelto.</div>",
    },
    {
      title: "Separar por densidad",
      body:
        "<p>Tres técnicas aprovechan que los componentes tienen <b>densidades distintas</b>:</p>" +
        "<ul>" +
        "<li><b>Decantación</b>: para líquidos que no se mezclan. En el embudo de decantación, el líquido más denso queda abajo y se saca abriendo una llave. Ejemplo: agua y aceite (el agua sale primero). También sirve para una suspensión: se deja reposar hasta que el sólido sedimenta y se vierte el líquido con cuidado.</li>" +
        "<li><b>Flotación</b>: separa sólidos según si su densidad es mayor o menor que la del líquido usado. Ejemplo: corcho (flota) y arena (se hunde) en agua.</li>" +
        "<li><b>Centrifugación</b>: es una decantación acelerada. La mezcla gira muy rápido y lo más denso se va al <b>fondo</b> del tubo. Ejemplo: separar los componentes de la sangre.</li>" +
        "</ul>" +
        "<svg viewBox=\"0 0 220 150\" width=\"220\" height=\"150\">" +
        "<path d=\"M70 15 L150 15 L150 60 L118 105 L118 135 L102 135 L102 105 L70 60 Z\" fill=\"none\" stroke=\"#1b2440\" stroke-width=\"2\"/>" +
        "<path d=\"M71 30 L149 30 L149 55 L71 55 Z\" fill=\"#f3d36b\" stroke=\"none\"/>" +
        "<path d=\"M71 55 L149 55 L149 60 L118 104 L102 104 L71 60 Z\" fill=\"#9cc9f0\" stroke=\"none\"/>" +
        "<line x1=\"92\" y1=\"118\" x2=\"128\" y2=\"118\" stroke=\"#1b2440\" stroke-width=\"4\"/>" +
        "<text x=\"158\" y=\"46\" font-size=\"12\" fill=\"#1b2440\">Aceite</text>" +
        "<text x=\"158\" y=\"80\" font-size=\"12\" fill=\"#1b2440\">Agua</text>" +
        "<text x=\"134\" y=\"122\" font-size=\"12\" fill=\"#1b2440\">Llave</text>" +
        "</svg>" +
        "<div class=\"warn\">Decantación: líquido con líquido (o líquido con sedimento). Flotación: sólido con sólido, usando un líquido.</div>",
    },
    {
      title: "Separar disoluciones",
      body:
        "<p>En una mezcla <b>homogénea</b> no sirve filtrar ni decantar. Se usan métodos físicos:</p>" +
        "<ul>" +
        "<li><b>Vaporización</b> (punto de ebullición): se calienta la disolución, el líquido se convierte en vapor y el sólido queda en el fondo. Ejemplo: obtener sal del agua salada.</li>" +
        "<li><b>Cristalización</b>: parecida, pero <b>sin aplicar calor</b>. El líquido se evapora muy despacio a temperatura ambiente y el sólido forma cristales. Material: vaso ancho, hilo y disolución saturada.</li>" +
        "<li><b>Destilación</b> (distinto punto de ebullición): separa líquidos mezclados. El de menor punto de ebullición se evapora primero, se enfría en el tubo refrigerante, condensa y se recoge aparte. Ejemplo: agua y alcohol.</li>" +
        "<li><b>Cromatografía</b> (velocidad): los pigmentos avanzan a distinta velocidad por un papel absorbente, arrastrados por un líquido. Ejemplo: los colores de la tinta de un rotulador.</li>" +
        "</ul>" +
        "<div class=\"tip\">¿Quieres el sólido disuelto? Vaporización o cristalización. ¿Quieres recuperar también el líquido, o separar dos líquidos? Destilación.</div>",
    },
    {
      title: "Ejemplo resuelto: sal, arena y limaduras de hierro",
      body:
        "<p><b>Problema:</b> tienes una mezcla sólida de sal, arena y limaduras de hierro. Diseña cómo separar los tres componentes.</p>" +
        "<p><b>Piensa en una propiedad que tenga un componente y los demás no:</b></p>" +
        "<ol>" +
        "<li><b>Imantación.</b> Solo el hierro es atraído por un imán. Lo pasas por la mezcla y retiras las limaduras.</li>" +
        "<li><b>Añadir agua y remover.</b> La sal se disuelve en el agua; la arena no.</li>" +
        "<li><b>Dejar sedimentar.</b> La arena, más densa, se va al fondo.</li>" +
        "<li><b>Decantar sobre un filtro.</b> La arena queda retenida en el papel y pasa el agua salada.</li>" +
        "<li><b>Evaporar el agua.</b> El agua se va y queda la sal.</li>" +
        "</ol>" +
        "<div class=\"tip\">En el examen, justifica siempre con la propiedad: «uso imantación porque el hierro tiene propiedades magnéticas y la arena no».</div>" +
        "<div class=\"warn\">Errores típicos: filtrar una disolución esperando retener la sal, decir que el agua es un elemento, llamar sustancia pura a todo lo que se ve uniforme y confundir vaporización (queda el sólido) con destilación (se recoge el líquido).</div>",
    },
  ],

  cards: [
    ["Materia", "Todo aquello que ocupa un lugar en el espacio y tiene masa."],
    ["Sustancia pura", "Material formado por un único tipo de sustancia. Tiene propiedades específicas que la identifican."],
    ["Mezcla", "Combinación física de dos o más sustancias puras. Sus propiedades varían según los componentes y su proporción."],
    ["Elemento", "Sustancia pura que no puede descomponerse en otras. Un único tipo de átomos: oro, hierro, cobre, oxígeno."],
    ["Compuesto", "Sustancia pura que sí puede descomponerse en otras. Más de un tipo de átomo: agua, sal de cocina, azúcar."],
    ["¿Qué diferencia hay entre un compuesto y una mezcla?", "Compuesto: proporción fija, solo se separa con reacciones químicas. Mezcla: proporción variable, se separa por métodos físicos."],
    ["Propiedades específicas", "Propiedades físicas propias de cada sustancia pura (densidad, temperaturas de cambio de estado). Ninguna otra las comparte."],
    ["Propiedades específicas del agua pura", "Densidad 1000 kg/m³, congela a 0 °C y hierve a 100 °C."],
    ["Mezcla heterogénea", "Sus componentes se diferencian visualmente y están repartidos de forma irregular. Ejemplo: granito."],
    ["Mezcla homogénea o disolución", "No se distinguen los componentes ni con microscopio. Todas sus partes tienen las mismas propiedades. Ejemplo: agua con sal."],
    ["Suspensión", "Mezcla heterogénea de partículas sólidas en un líquido, que acaban en el fondo o en la superficie. Ejemplo: agua y café molido."],
    ["Soluto y disolvente", "Disolvente: el componente mayoritario. Soluto: el que está en menor cantidad."],
    ["Porcentaje en masa", "% en masa = (masa de soluto / masa de disolución) · 100. La masa de disolución es soluto + disolvente."],
    ["Tipos de disolución según el disolvente", "Sólida (acero), líquida (agua mineral) y gaseosa (aire)."],
    ["Coloide", "Mezcla que parece homogénea a simple vista, pero con microscopio se distinguen sus componentes. Ejemplo: la leche."],
    ["Tamizado", "Separa sólidos de distintos tamaños con un tamiz. Propiedad: el tamaño. Ejemplo: arena y piedras."],
    ["Filtrado", "Separa un sólido no disuelto de un líquido con papel de filtro y embudo. Ejemplo: agua con arena."],
    ["Decantación", "Separa líquidos que no se mezclan con un embudo de decantación. Propiedad: la densidad. Ejemplo: agua y aceite."],
    ["Imantación", "Separa metales ferrosos con un imán. Propiedad: las propiedades magnéticas. Ejemplo: clavos y arena."],
    ["Lixiviación", "Un líquido disuelve un componente de una mezcla sólida y deja el otro. Propiedad: la solubilidad. Ejemplo: sal y azúcar con alcohol."],
    ["Flotación", "Separa sólidos según si flotan o se hunden en un líquido. Propiedad: la densidad. Ejemplo: corcho y arena."],
    ["¿Qué diferencia hay entre vaporización y cristalización?", "Vaporización: se aplica calor y es rápida. Cristalización: sin calor, evaporación muy lenta que forma cristales."],
    ["Destilación", "Separa líquidos con distinto punto de ebullición evaporando y condensando. Ejemplo: agua y alcohol."],
    ["Cromatografía y centrifugación", "Cromatografía: pigmentos según su velocidad por el papel. Centrifugación: decantación acelerada girando, lo más denso va al fondo."],
  ],

  questions: [
    // ---------- mc (16) ----------
    {
      t: "mc",
      q: "Tienes una mezcla de serrín y arena. ¿Qué técnica usarías para separarlos y por qué?",
      o: [
        "Flotación: al añadir agua el serrín flota y la arena se hunde",
        "Imantación: el imán atrae el serrín",
        "Destilación: el serrín hierve antes que la arena",
        "Decantación con embudo: son dos líquidos que no se mezclan",
      ],
      a: 0,
      e: "El serrín es menos denso que el agua y flota; la arena es más densa y se hunde. La flotación separa sólidos por su densidad respecto al líquido.",
    },
    {
      t: "mc",
      q: "En el mar se ha vertido petróleo, que no se mezcla con el agua y queda encima. En el laboratorio, ¿con qué técnica separarías una muestra de petróleo y agua?",
      o: ["Decantación", "Filtrado", "Tamizado", "Cromatografía"],
      a: 0,
      e: "Son dos líquidos que no se mezclan y tienen distinta densidad: en el embudo de decantación forman dos capas y se saca primero el de abajo.",
    },
    {
      t: "mc",
      q: "Has disuelto azúcar en agua y quieres recuperar el azúcar. ¿Qué haces?",
      o: [
        "Vaporización: caliento hasta que el agua se convierte en vapor y el azúcar queda en el fondo",
        "Filtrado: el papel de filtro retiene el azúcar",
        "Decantación: espero a que el azúcar se vaya al fondo",
        "Tamizado: el azúcar no pasa por los huecos del tamiz",
      ],
      a: 0,
      e: "Es una disolución: el azúcar disuelto atraviesa filtros y no sedimenta. Hay que eliminar el agua evaporándola para que quede el sólido.",
    },
    {
      t: "mc",
      q: "Quieres separar una mezcla de agua y alcohol, dos líquidos que forman una disolución. ¿Qué técnica eliges y en qué propiedad se basa?",
      o: [
        "Destilación, en el distinto punto de ebullición",
        "Decantación, en la distinta densidad",
        "Filtrado, en el tamaño de las partículas",
        "Imantación, en las propiedades magnéticas",
      ],
      a: 0,
      e: "Agua y alcohol son miscibles, así que no forman capas. La destilación los separa porque hierven a temperaturas distintas.",
    },
    {
      t: "mc",
      q: "Se te ha mezclado harina con sal. Añades agua, remueves y la sal se disuelve, pero la harina no. ¿Cómo se llama este método?",
      o: ["Lixiviación", "Flotación", "Cristalización", "Centrifugación"],
      a: 0,
      e: "La lixiviación usa un líquido que disuelve solo uno de los componentes de una mezcla sólida. Se basa en la solubilidad.",
    },
    {
      t: "mc",
      q: "Un detective quiere saber qué pigmentos forman la tinta negra de un rotulador. ¿Qué técnica le sirve?",
      o: ["Cromatografía", "Destilación", "Flotación", "Tamizado"],
      a: 0,
      e: "En la cromatografía, cada pigmento avanza a distinta velocidad por el papel absorbente arrastrado por un líquido, y los colores se separan.",
    },
    {
      t: "mc",
      q: "Pasas agua con sal disuelta por un filtro de papel y no queda nada en el papel. ¿Por qué?",
      o: [
        "Porque las partículas de sal disuelta son tan pequeñas que atraviesan los poros del filtro",
        "Porque la sal ha desaparecido al disolverse",
        "Porque la sal se ha convertido en agua",
        "Porque el filtro solo retiene líquidos",
      ],
      a: 0,
      e: "La sal sigue ahí, dividida en partículas pequeñísimas que pasan por los poros. El filtrado solo retiene sólidos no disueltos.",
    },
    {
      t: "mc",
      q: "En el laboratorio hierves el líquido de una botella rotulada «agua» y el termómetro, que funciona bien, marca 103 °C. ¿Qué conclusión es la más razonable?",
      o: [
        "No es agua pura: lleva otras sustancias mezcladas",
        "El agua cambia sus propiedades específicas si pasa mucho tiempo guardada",
        "Has descubierto el verdadero punto de ebullición del agua",
      ],
      a: 0,
      e: "El agua pura hierve siempre a 100 °C. Si hierve a otra temperatura, es una mezcla: sus propiedades dependen de la proporción de los componentes.",
    },
    {
      t: "mc",
      q: "¿Cuál de estas afirmaciones describe a un compuesto y no a una mezcla?",
      o: [
        "Sus componentes están siempre en la misma proporción y solo se separan con reacciones químicas",
        "Sus componentes están en proporciones variables",
        "Cada componente mantiene sus propiedades y se puede separar filtrando o evaporando",
        "Se pueden distinguir sus componentes a simple vista",
      ],
      a: 0,
      e: "Un compuesto es una sustancia pura: proporción fija y separación solo química. En una mezcla la proporción varía y se separa por métodos físicos.",
    },
    {
      t: "mc",
      q: "El aire es una disolución de oxígeno y otros gases en nitrógeno. ¿Cuál es el disolvente?",
      o: ["El nitrógeno", "El oxígeno", "El agua", "No tiene: los gases no forman disoluciones"],
      a: 0,
      e: "El disolvente es el componente mayoritario, y en el aire es el nitrógeno. El aire es una disolución gaseosa.",
    },
    {
      t: "mc",
      q: "En las salinas, el agua del mar se deja en charcas muy amplias y de poca profundidad. ¿Para qué?",
      o: [
        "Para que el agua se evapore con más facilidad y quede la sal",
        "Para que la sal flote y se pueda recoger de la superficie",
        "Para que el agua se filtre por el suelo y la sal se quede arriba",
        "Para que la sal se descomponga en sus elementos",
      ],
      a: 0,
      e: "Con mucha superficie y poca profundidad, el sol evapora antes el agua. El agua se evapora con más facilidad que la sal, que queda en la charca.",
    },
    {
      t: "mc",
      q: "¿Qué diferencia hay entre la vaporización y la destilación?",
      o: [
        "En la vaporización el vapor se pierde y queda el sólido; en la destilación el vapor se enfría, condensa y se recoge",
        "La vaporización separa dos líquidos y la destilación separa dos sólidos",
        "La vaporización no necesita calor y la destilación sí",
        "Son dos nombres para la misma técnica",
      ],
      a: 0,
      e: "La vaporización recupera el sólido disuelto. La destilación separa líquidos de distinto punto de ebullición y recoge el que se evapora tras condensarlo.",
    },
    {
      t: "mc",
      q: "Tienes un tubo con agua y tierra muy fina que tarda mucho en sedimentar. ¿Qué técnica acelera la separación?",
      o: ["Centrifugación", "Cromatografía", "Lixiviación", "Cristalización"],
      a: 0,
      e: "La centrifugación es una decantación acelerada: al girar muy rápido, lo más denso (la tierra) se va al fondo del tubo.",
    },
    {
      t: "mc",
      q: "Separas sal y azúcar por lixiviación añadiendo alcohol y removiendo. ¿Qué queda sin disolver en el fondo del vaso?",
      o: ["La sal", "El azúcar", "Las dos", "Ninguna de las dos"],
      a: 0,
      e: "El azúcar se disuelve en el alcohol, pero la sal no puede hacerlo y se queda en el fondo.",
    },
    {
      t: "mc",
      q: "Destilas una mezcla de alcohol (hierve a 78,4 °C) y agua (hierve a 100 °C). ¿Qué líquido predomina en lo primero que gotea en el vaso colector?",
      o: [
        "El alcohol, porque tiene menor punto de ebullición",
        "El agua, porque tiene mayor punto de ebullición",
        "El agua, porque es más densa",
        "La mezcla sale exactamente con la misma proporción que al principio",
      ],
      a: 0,
      e: "Al calentar, se vaporiza antes el líquido de menor punto de ebullición. Por eso el líquido recogido tiene más porcentaje de alcohol que la mezcla inicial.",
    },
    {
      t: "mc",
      q: "Viertes agua y aceite en un embudo de decantación y esperas. Al abrir la llave, ¿qué líquido sale primero?",
      o: [
        "El agua, porque es más densa y queda abajo",
        "El aceite, porque es más denso y queda abajo",
        "El aceite, porque flota y empuja al agua",
        "Los dos a la vez, mezclados",
      ],
      a: 0,
      e: "El líquido más denso cae al fondo. El agua es más densa que el aceite, así que forma la capa inferior y sale primero por la llave.",
    },

    // ---------- tf (7) ----------
    { t: "tf", q: "El agua destilada es un elemento porque es una sustancia pura.", a: false, e: "Es una sustancia pura, pero es un compuesto: se puede descomponer en hidrógeno y oxígeno." },
    { t: "tf", q: "Todas las sustancias puras tienen aspecto homogéneo.", a: true, e: "Una sustancia pura está formada por una única sustancia, así que no se distinguen componentes en ella. Pero no todo lo homogéneo es puro." },
    { t: "tf", q: "Dentro de una mezcla, cada componente conserva sus propiedades específicas.", a: true, e: "Por eso se pueden separar: el hierro sigue siendo atraído por el imán y el agua sigue evaporándose antes que la sal." },
    { t: "tf", q: "La leche es una mezcla homogénea.", a: false, e: "Es un coloide: parece homogénea a simple vista, pero con el microscopio se ven gotas de grasa dispersas en un medio acuoso." },
    { t: "tf", q: "Para separar un sólido por cristalización hay que calentar la disolución hasta que hierva.", a: false, e: "La cristalización no aplica calor: el líquido se evapora muy lento a temperatura ambiente y se forman cristales. Calentar es propio de la vaporización." },
    { t: "tf", q: "En un tubo centrifugado, la parte más densa de la mezcla queda en el fondo.", a: true, e: "La centrifugación es una decantación acelerada: al girar, lo más denso se va al fondo del tubo." },
    { t: "tf", q: "Repartes una disolución de agua y azúcar bien mezclada en un vaso grande y otro pequeño. El vaso grande tiene mayor porcentaje de azúcar.", a: false, e: "En una mezcla homogénea todas las partes tienen la misma composición. El vaso grande tiene más gramos de azúcar, pero el mismo porcentaje." },

    // ---------- num (7) ----------
    {
      t: "num",
      q: "Disuelves 35 g de sal en 465 g de agua. ¿Cuál es la masa de la disolución, en gramos?",
      a: 500, tol: 0.01, u: "g",
      e: "Masa de disolución = masa de soluto + masa de disolvente = 35 g + 465 g = 500 g.",
    },
    {
      t: "num",
      q: "Preparas una disolución con 12 g de azúcar y 138 g de agua. ¿Qué porcentaje de la masa de la mezcla corresponde al azúcar? Responde en %.",
      a: 8, tol: 0.01, u: "%",
      e: "Masa total = 12 + 138 = 150 g. Porcentaje = (12 / 150) · 100 = 8 %.",
    },
    {
      t: "num",
      q: "Mezclas 40 g de alcohol con 160 g de agua. ¿Qué porcentaje en masa de la mezcla es alcohol? Responde en %.",
      a: 20, tol: 0.01, u: "%",
      e: "Masa total = 40 + 160 = 200 g. Porcentaje = (40 / 200) · 100 = 20 %.",
    },
    {
      t: "num",
      q: "Tienes 500 g de una disolución bien mezclada que contiene 25 g de azúcar. Viertes 300 g en un vaso. ¿Cuántos gramos de azúcar hay en ese vaso?",
      a: 15, tol: 0.01, u: "g",
      e: "El porcentaje es (25 / 500) · 100 = 5 % en cualquier parte de la disolución. El 5 % de 300 g es 15 g.",
    },
    {
      t: "num",
      q: "Una disolución de 250 g tiene un 8 % en masa de sal. ¿Cuántos gramos de sal contiene?",
      a: 20, tol: 0.01, u: "g",
      e: "Masa de soluto = 8 % de 250 g = (8 / 100) · 250 = 20 g.",
    },
    {
      t: "num",
      q: "Una disolución de 400 g tiene un 15 % en masa de sal. ¿Cuántos gramos de agua (disolvente) contiene?",
      a: 340, tol: 0.01, u: "g",
      e: "Sal = 15 % de 400 g = 60 g. Agua = 400 g − 60 g = 340 g.",
    },
    {
      t: "num",
      q: "Una cuchara de acero inoxidable tiene una masa de 31,2 g y un volumen de 4 cm³. Calcula su densidad en g/cm³.",
      a: 7.8, tol: 0.01, u: "g/cm³",
      e: "d = m / V = 31,2 g / 4 cm³ = 7,8 g/cm³.",
    },

    // ---------- mc extra (aplicación con datos) ----------
    {
      t: "mc",
      q: "Mides la densidad de dos cubiertos de acero inoxidable de cuberterías distintas: 7,5 g/cm³ y 8 g/cm³. ¿Qué indica esto sobre el acero inoxidable?",
      o: [
        "Que es una mezcla: sus propiedades cambian con la proporción de sus componentes",
        "Que es una sustancia pura: cada cubierto tiene su propia densidad",
        "Que es un elemento que cambia de densidad con la forma",
        "Que la densidad no sirve para distinguir sustancias puras de mezclas",
      ],
      a: 0,
      e: "Una sustancia pura tendría siempre la misma densidad. El acero inoxidable es una aleación (mezcla), y su densidad depende de la proporción de sus componentes.",
    },

    // ---------- fill (4) ----------
    { t: "fill", q: "En una disolución, el componente mayoritario se llama ___.", a: ["disolvente", "el disolvente"], e: "El disolvente es el componente que está en mayor cantidad; el soluto, el que está en menor cantidad." },
    { t: "fill", q: "Las mezclas homogéneas también se llaman ___.", a: ["disoluciones", "disolución", "soluciones", "solución"], e: "Mezcla homogénea, disolución y solución son tres nombres para lo mismo." },
    { t: "fill", q: "La técnica que separa los clavos de hierro de la arena usando un imán se llama ___.", a: ["imantación", "la imantación"], e: "La imantación aprovecha las propiedades magnéticas: el imán atrae los metales ferrosos y deja el resto." },
    { t: "fill", q: "La centrifugación es una ___ acelerada: al girar, lo más denso se va al fondo.", a: ["decantación"], e: "Las dos se basan en la densidad. La centrífuga consigue en poco tiempo lo que en reposo tardaría mucho." },

    // ---------- order (4) ----------
    {
      t: "order",
      q: "Ordena los pasos para separar los componentes de una mezcla de sal, limaduras de hierro y arena.",
      items: [
        "Separar las limaduras de hierro con un imán",
        "Añadir agua a la mezcla y remover",
        "Dejar que la arena sedimente",
        "Decantar la mezcla sobre un filtro",
        "Dejar evaporar el agua para obtener la sal",
      ],
      e: "Primero el imán (en seco). Después el agua disuelve la sal, la arena sedimenta y se retiene en el filtro, y al evaporar el agua queda la sal.",
    },
    {
      t: "order",
      q: "Ordena lo que ocurre en una destilación de agua y alcohol.",
      items: [
        "Se calienta la mezcla en el matraz",
        "El líquido de menor punto de ebullición se convierte en vapor",
        "El vapor pasa por el tubo refrigerante y se enfría",
        "El vapor condensa y vuelve a ser líquido",
        "El líquido se recoge en otro recipiente",
      ],
      e: "Destilar es evaporar y después condensar: el líquido que hierve antes se separa del resto y se recoge aparte.",
    },
    {
      t: "order",
      q: "Ordena los pasos para separar agua y aceite por decantación.",
      items: [
        "Verter la mezcla en el embudo de decantación",
        "Dejar reposar hasta que se formen dos capas",
        "Abrir la llave y dejar salir el agua, que está abajo",
        "Cerrar la llave cuando el aceite llega a ella",
      ],
      e: "El agua, más densa, queda abajo y sale primero. Al cerrar la llave a tiempo, el aceite se queda en el embudo.",
    },
    {
      t: "order",
      q: "Ordena estas mezclas de la que tiene los fragmentos más fáciles de ver a la que los tiene más difíciles.",
      items: [
        "Agua con café molido (suspensión): se ven a simple vista",
        "Leche (coloide): solo se ven con microscopio",
        "Agua con sal (disolución): no se ven ni con microscopio",
      ],
      e: "Suspensión, coloide y disolución se diferencian por el tamaño de los fragmentos: cuanto más pequeños, más homogénea parece la mezcla.",
    },

    // ---------- match (4) ----------
    {
      t: "match",
      q: "Relaciona cada técnica con la propiedad en la que se basa.",
      pairs: [
        ["Tamizado", "Tamaño de las partículas"],
        ["Decantación", "Densidad"],
        ["Imantación", "Propiedades magnéticas"],
        ["Lixiviación", "Solubilidad"],
        ["Destilación", "Punto de ebullición"],
        ["Cromatografía", "Velocidad al moverse por el papel"],
      ],
      e: "Cada técnica usa una propiedad diferente de la materia: por eso, antes de elegir, hay que pensar en qué se diferencian los componentes.",
    },
    {
      t: "match",
      q: "Relaciona cada técnica con una mezcla típica que separa.",
      pairs: [
        ["Tamizado", "Arena y piedras"],
        ["Filtrado", "Agua con café molido"],
        ["Decantación", "Agua y aceite"],
        ["Imantación", "Clavos y arena"],
        ["Flotación", "Corcho y arena"],
        ["Centrifugación", "Componentes de la sangre"],
      ],
      e: "Tamaño (tamizado), sólido no disuelto (filtrado), líquidos que no se mezclan (decantación), hierro (imantación), sólidos que flotan o se hunden (flotación) y densidad con giro (centrifugación).",
    },
    {
      t: "match",
      q: "Relaciona cada técnica con su material de laboratorio.",
      pairs: [
        ["Tamizado", "Tamiz o colador"],
        ["Filtrado", "Papel de filtro y embudo"],
        ["Decantación", "Embudo de decantación con llave"],
        ["Vaporización", "Cápsula de porcelana y fuente de calor"],
        ["Destilación", "Matraz de destilación y tubo refrigerante"],
        ["Cristalización", "Vaso ancho, hilo y disolución saturada"],
      ],
      e: "El material te da pistas de la técnica: el refrigerante sirve para condensar el vapor en la destilación y la llave del embudo, para sacar el líquido de abajo.",
    },
    {
      t: "match",
      q: "Relaciona cada tipo de coloide con su ejemplo.",
      pairs: [
        ["Aerosol", "Nubes"],
        ["Gel", "Gelatina"],
        ["Sol", "Pintura"],
        ["Emulsión", "Leche"],
        ["Espuma", "Espuma del mar"],
      ],
      e: "Aerosol: partículas en un gas. Gel: líquido en un sólido. Sol: sólido en un líquido. Emulsión: dos líquidos inmiscibles. Espuma: gas en un líquido o sólido.",
    },

    // ---------- sort (5) ----------
    {
      t: "sort",
      q: "Clasifica cada material.",
      buckets: ["Sustancia pura", "Mezcla homogénea", "Mezcla heterogénea"],
      items: [
        ["Agua destilada", 0],
        ["Oro", 0],
        ["Azúcar", 0],
        ["Agua con sal", 1],
        ["Aire", 1],
        ["Acero", 1],
        ["Granito", 2],
        ["Agua y aceite", 2],
      ],
      e: "Agua destilada, oro y azúcar son una única sustancia. Agua con sal, aire y acero son mezclas en las que no se distinguen los componentes. En el granito y en el agua con aceite sí se distinguen.",
    },
    {
      t: "sort",
      q: "Clasifica estas sustancias puras.",
      buckets: ["Elemento", "Compuesto"],
      items: [
        ["Oro", 0],
        ["Hierro", 0],
        ["Cobre", 0],
        ["Oxígeno", 0],
        ["Agua", 1],
        ["Sal de cocina", 1],
        ["Azúcar", 1],
      ],
      e: "Los elementos no se pueden descomponer (un solo tipo de átomos). Agua, sal y azúcar sí se pueden descomponer en otras sustancias: son compuestos.",
    },
    {
      t: "sort",
      q: "¿Para qué tipo de mezcla sirve cada técnica?",
      buckets: ["Mezclas heterogéneas", "Mezclas homogéneas"],
      items: [
        ["Tamizado", 0],
        ["Filtrado", 0],
        ["Imantación", 0],
        ["Flotación", 0],
        ["Vaporización", 1],
        ["Destilación", 1],
        ["Cristalización", 1],
      ],
      e: "Si distingues los componentes, puedes usar su tamaño, su magnetismo o su densidad. En una disolución no: hay que evaporar o destilar.",
    },
    {
      t: "sort",
      q: "Clasifica cada técnica según la propiedad que aprovecha.",
      buckets: ["Tamaño", "Densidad", "Punto de ebullición"],
      items: [
        ["Tamizado", 0],
        ["Decantación", 1],
        ["Flotación", 1],
        ["Centrifugación", 1],
        ["Vaporización", 2],
        ["Destilación", 2],
      ],
      e: "Tamizado: tamaño de los sólidos. Decantación, flotación y centrifugación: densidad. Vaporización y destilación: punto de ebullición.",
    },
    {
      t: "sort",
      q: "Clasifica estas disoluciones según el estado de su disolvente.",
      buckets: ["Sólida", "Líquida", "Gaseosa"],
      items: [
        ["Acero", 0],
        ["Bronce", 0],
        ["Agua mineral", 1],
        ["Vinagre", 1],
        ["Agua con sal", 1],
        ["Aire", 2],
      ],
      e: "Acero y bronce son aleaciones (disolvente sólido). Agua mineral, vinagre y agua con sal tienen disolvente líquido. En el aire, el disolvente es un gas.",
    },
  ],
});
