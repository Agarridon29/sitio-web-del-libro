/* ---------- Datos y texto de los capítulos ---------- */
const capitulos = [
    {
        titulo: "Introduction.",
        imagen: "imagenes/intro.png",
        texto: `Welcome to “Exploring Morphology”, a space dedicated to the fascinating study of how words are formed across the world’s languages. Based on the first six chapters of Introducing Morphology by Rochelle Lieber, this site offers a clear and accessible introduction to the foundations of morphology—an essential branch of linguistics.

Throughout this journey, we’ll explore key questions such as: What is a word? How are its parts built and broken down? What’s the difference between creating new words and modifying existing ones? And why are some morphological processes more productive than others?.

This site is designed for students, educators, and anyone interested in understanding how words work and why morphology is a crucial part of studying human language.

We invite you to explore, learn, and discover the internal construction of the vocabulary we use every day!`
    },
    {
        titulo: "Chapter 1: What Is Morphology?",
        imagen: "imagenes/cap1.jpeg",
        texto: `Morphology is the study of the internal structure of words. This opening chapter introduces the key questions that morphologists ask:

What exactly is a word?

What are its parts?

How are new words formed?

What patterns do we see across languages?

Lieber begins by explaining that words are not always indivisible blocks. Many are made up of morphemes, the smallest units of meaning. For example, in cats, we find two morphemes: cat (the root) and -s (a suffix indicating plural).

The chapter also explores the difference between:

Simple words (like book)

Complex words (like unhappiness), which contain multiple morphemes.

Morphology is shown as essential not only for understanding how words are built, but also for how it connects with other areas of language, such as syntax (sentence structure) and phonology (the study of sounds).

Some common misconceptions are addressed as well—forinstance, that every word has only one meaning, or that only long words are morphologically complex.

📘 Why does it matter?
Studying morphology helps us see language as an organized, creative, and systematic system. Understanding how words work on the inside is key to learning new languages, analyzing texts, and teaching grammar more effectively.`
    },
    {
        titulo: "📚 Chapter 2: Words, Dictionaries, and the Mental Lexicon.",
        imagen: "imagenes/cap2.jpeg",
        texto: `This chapter lays the foundation for understanding what words are from a linguistic and cognitive perspective. Rochelle Lieber explains that words are not just arbitrary collections of sounds or letters; they are rich mental constructs stored in our brains in what linguists call the mental lexicon—an internal "dictionary" that contains all the knowledge we have about words.

Key ideas include:

Words as mental representations: Each word includes information about its pronunciation, meaning, grammatical category (noun, verb, adjective, etc.), and how it interacts with other words.

The mental lexicon is more dynamic and complex than a physical dictionary. It organizes words not only by their form and meaning but also by frequency, relatedness, and morphological structure.

Lieber discusses how dictionaries provide an external reference but cannot fully capture the fluid, interconnected nature of the mental lexicon.

The chapter introduces lexical entries, which store different types of information about words, such as phonological (sound), syntactic (grammatical), semantic (meaning), and morphological (structure) features.

The organization of the mental lexicon is also highlighted: words are stored in networks based on similarity, usage, and morphological relationships (e.g., happy, unhappy, happiness are linked).

Lieber touches on how new words enter the lexicon through processes such as borrowing, derivation, and compounding, and how speakers mentally process these new entries.

Why it matters: Understanding the mental lexicon helps us grasp how we recognize, produce, and learn words so efficiently. It is a crucial step toward understanding the deeper structure of language and how morphology fits into the bigger picture of linguistics and cognition.`
    },
    {
        titulo: "🛠 Chapter 3: Lexeme Formation: The Familiar.",
        imagen: "imagenes/cap3.jpeg",
        texto: `In this chapter, Lieber introduces two of the most common and familiar processes for forming new lexemes: derivation and compounding.

Derivation:

Derivation involves attaching affixes (prefixes, suffixes, infixes) to base words to create new words. For example: 

happy → unhappy (prefix un- changes meaning)

teach → teacher (suffix -er changes a verb into a noun)

Derivational affixes often change the lexical category (part of speech) of the base word, creating new words with new grammatical and semantic properties.

Lieber discusses the rules and constraints that govern derivation, such as which affixes attach to which bases and the order in which multiple affixes can appear.

Compounding:

Compounding combines two or more free-standing words to form a new word with a specific meaning. Examples include: 

toothbrush, blackboard, mother-in-law.

The meaning of compounds can be compositional (derived straightforwardly from the parts) or idiomatic (having a meaning that is not predictable from the individual words).

Lieber explores the syntactic and semantic relations within compounds and how speakers process and understand them.

The chapter also discusses:

The productivity of derivation and compounding—how speakers actively create new words using these processes.

Differences in how these processes contribute to vocabulary expansion and lexical creativity.

Challenges in defining what exactly counts as a "word" when dealing with compounds or derived forms.

Why it matters:

Derivation and compounding are central to how languages grow and change over time. Understanding these processes reveals the creativity and flexibility of human language.`
    },
    {
        titulo: "🔄 Chapter 4: Productivity and Creativity.",
        imagen: "imagenes/cap4.jpeg",
        texto: `This chapter explores how morphological processes vary in their productivity, or the degree to which they are actively used to create new words.

Productivity:

Some affixes, like the English suffix -ness (e.g., happiness, kindness), are highly productive—they can attach to many adjectives to form nouns.

Other affixes are less productive or even fossilized, meaning they no longer generate new words.

Lieber explains that productivity is not a simple yes/no property but a gradient that depends on several factors.

Creativity:

Language users often show great creativity in coining new words on the spot, especially in informal contexts or literature.

Morphological creativity allows speakers to generate words that may not yet be recorded in dictionaries but are understood by others (e.g., Googleable, unfriend).

Factors affecting productivity:

Semantic transparency: New words are more accepted if their meaning is clear from the parts.

Phonological well-formedness: Some affixes prefer bases with certain sounds.

Frequency and usage: More frequently used affixes tend to be more productive.

Blocking: Sometimes existing words prevent the formation of new ones (e.g., stealer vs. thief).

Methods for studying productivity:

Lieber discusses both intuitive judgments by speakers and corpus studies that analyze real language use.

Why it matters:

Understanding productivity helps explain how languages remain flexible and adapt to new communicative needs. It also sheds light on the rules and limits of word formation.`
    },
    {
        titulo: "🧬 Chapter 5: Lexeme Formation: Further Afield.",
        imagen: "imagenes/cap5.jpeg",
        texto: `Here, Lieber expands on less common but equally important processes of lexeme formation that go beyond simple derivation and compounding.

Conversion (Zero-Derivation):

Changing the part of speech without adding an affix.

For example, email (noun) → to email (verb).

This process is very common in English and challenges traditional morphological boundaries.

Back-formation:

Creating a new word by removing an affix from an existing word.

For example, edit was formed by back-formation from editor.

This process shows how speakers sometimes reinterpret word structure creatively.

Blending:

Combining parts of two words to form a new one.

Examples: smog (smoke + fog), brunch (breakfast + lunch).

Blends often arise in informal language and advertising.

Acronym formation:

Creating new words from the initial letters of phrases.

Examples: NASA, laser.

Acronyms can become fully integrated into the lexicon.

Lieber discusses:

How these processes expand vocabulary.

The challenges they pose to morphological theory.

The creativity and flexibility they reveal about language users.

Why it matters:

These processes illustrate the diversity of mechanisms by which languages evolve and speakers innovate in word formation.`
    },
    {
        titulo: "🔧 Chapter 6: Inflection.",
        imagen: "imagenes/cap6.jpeg",
        texto: `Chapter 6 shifts focus to inflection, the morphological process that modifies words to express grammatical functions without changing their core meaning or lexical category.

→Key points:

Inflectional morphemes express features such as tense, number, person, gender, case, mood, and aspect.

→ Examples in English: 

Plural -s: cat → cats

Past tense -ed: walk → walked

Comparative -er: fast → faster

Lieber contrasts inflection with derivation, emphasizing that inflection produces different forms of the same lexeme rather than new lexemes.

The chapter explores inflectional paradigms, systematic sets of inflected forms that words can take, often organized by grammatical categories.

Cross-linguistic differences are highlighted, including: 

Fusional languages, where a single affix may encode multiple grammatical meanings.

Agglutinative languages, where affixes tend to express one grammatical meaning each.

Lieber also discusses how inflection plays a vital role in sentence structure and grammatical agreement.

Why it matters:

Inflection is fundamental to understanding how languages encode grammar within words and how speakers comprehend and produce grammatically accurate sentences.`
    }
];

/* ---------- Ruta de los PDF de tarea por capítulo ---------- */
/* Nota: mantuve los nombres con acentos/spacios como en tu zip:
   documentos/capítulo 1.pdf ... documentos/capítulo 6.pdf
   Si cambias nombre/ruta, actualiza aquí. */
const pdfs = [
    null, // 0 = intro
    'documentos/capítulo 1.pdf',
    'documentos/capítulo 2.pdf',
    'documentos/capítulo 3.pdf',
    'documentos/capítulo 4.pdf',
    'documentos/capítulo 5.pdf',
    'documentos/capítulo 6.pdf'
];

/* ---------- Funciones para mostrar capítulos ---------- */
function mostrarCapitulo(indice) {
    const contenido = document.getElementById('contenido');
    const cap = capitulos[indice];
    const parrafos = cap.texto.trim().split(/\n\s*\n/).map(p => `<p>${p.trim()}</p>`).join('');
    const tituloParaImpresion = cap.titulo.replace(/"/g, '&quot;');

    contenido.innerHTML = `
        <h2>${cap.titulo}</h2>
        <div class="capitulo-imagen"><img src="${cap.imagen}" alt="${cap.titulo}"></div>
        ${parrafos}
        <div style="text-align:center; margin-top:20px;">
            <button class="btn-imprimir" onclick="imprimirCapituloActual('${tituloParaImpresion}')">🖨 Print Chapter</button>
            ${pdfs[indice] ? `<button class="btn-imprimir" onclick="imprimirTarea('${encodeURI(pdfs[indice])}')">📄 Print Homework</button>` : ''}
        </div>
    `;
    actualizarActivos(indice);
    contenido.focus();
}

function mostrarIntro() {
    mostrarCapitulo(0);
}

function actualizarActivos(indiceActivo) {
    document.querySelectorAll('aside .nav-aside').forEach((btn, i) => {
        btn.classList.toggle('activo', i === indiceActivo);
    });
}

/* ---------- Imprimir contenido del capítulo (manteniendo estilos) ---------- */
function imprimirCapituloActual(titulo) {
    // tomamos el innerHTML actual (contenido del main)
    const contenido = document.getElementById('contenido').innerHTML;
    // tomamos la etiqueta head completa para arrastrar estilos
    const estilos = document.querySelector('head').innerHTML;

    const ventana = window.open('', '_blank', 'width=900,height=700');

    ventana.document.write(`
        <html>
        <head>
            ${estilos}
            <style>
                @media print {
                    @page {
                        margin: 20mm;
                    }
                    body {
                        margin: 0;
                        padding: 0;
                        background: white !important;
                        color: black !important;
                        font-family: Arial, sans-serif;
                    }
                    header {
                        font-size: 18px;
                        font-weight: bold;
                        margin-bottom: 10mm;
                        border-bottom: 1px solid #000;
                        padding-bottom: 5mm;
                    }
                    img { max-width: 80% !important; height: auto !important; display: block; margin: auto; }
                }
                /* estilos para la vista previa en ventana nueva */
                body { padding: 24px; background: white; color: black; }
                header { text-align: center; margin-bottom: 10px; font-weight: bold; }
            </style>
        </head>
        <body>
            <header>${titulo}</header>
            ${contenido}
        </body>
        </html>
    `);

    ventana.document.close();
    ventana.focus();

    ventana.onload = function () {
        // algunos navegadores llaman print antes de cargar estilos; por eso onload
        ventana.print();
        // no forzamos cerrar la ventana automáticamente (algunos navegadores bloquean)
        // ventana.close();
    };
}

/* ---------- Imprimir / abrir PDF de la tarea correspondiente ---------- */
function imprimirTarea(ruta) {
    // ruta ya viene encodeURI en el llamado desde mostrarCapitulo
    // Abrimos en nueva pestaña y mandamos a imprimir cuando cargue
    const nuevaVentana = window.open(ruta, '_blank');

    if (nuevaVentana) {
        nuevaVentana.onload = function () {
            try {
                nuevaVentana.print();
            } catch (e) {
                // algunos navegadores/visores PDF no permiten print automático
                console.warn('Impresión automática no permitida por el navegador/visor PDF.');
            }
        };
    } else {
        alert('El navegador bloqueó la apertura de la ventana. Permite ventanas emergentes para este sitio.');
    }
}

/* ---------- Tema (modo claro/oscuro) ---------- */
const themeButton = document.getElementById('btn-toggle-theme');
const body = document.body;
const THEME_KEY = 'libro-theme';

function setTheme(themeName) {
    body.classList.toggle('dark', themeName === 'dark');
    localStorage.setItem(THEME_KEY, themeName);
}

function updateThemeIcon() {
    const sun = document.getElementById('icon-sun'), moon = document.getElementById('icon-moon');
    if (sun && moon) {
        sun.style.display = body.classList.contains('dark') ? 'inline' : 'none';
        moon.style.display = body.classList.contains('dark') ? 'none' : 'inline';
    }
}

(function initTheme() {
    const saved = localStorage.getItem(THEME_KEY);
    setTheme(saved || (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'));
    updateThemeIcon();
})();

if (themeButton) {
    themeButton.addEventListener('click', () => {
        setTheme(body.classList.contains('dark') ? 'light' : 'dark');
        updateThemeIcon();
    });
}

/* ---------- Mostrar intro al cargar ---------- */
document.addEventListener('DOMContentLoaded', () => {
    mostrarIntro();
});
