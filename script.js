// =========================================================================
// CONFIGURACIÓN Y PERSONALIZACIÓN DE REGALOS
// =========================================================================

// MODO PRUEBA:
// Cambia a `true` si quieres probar todos los días ahora mismo (antes de diciembre).
// IMPORTANTE: Cámbialo a `false` antes de mandarle el link a tu novia.
const MODO_PRUEBA = false;

// Personaliza aquí los 24 días:
// - type: "image" (para fotos .jpg, .png, .webp) o "video" (para videos .mp4)
// - src: ruta de tu archivo dentro de la carpeta assets
const regalos = [
    {
        day: 1,
        title: "Toro mecánico",
        type: "video",
        src: "assets/dia1.mp4",
        story: "Esa fue la primera vez que me subí a un toro mecánico. Siempre les tuve miedo.\n\nEra el 2024 y era una temporada muy difícil para mí. Estaba desempleado y ninguna entrevista se concretaba.\n\nEsa vez le habían hecho una fiesta sorpresa a mi amigo Gerardo y Miguel me convenció de ir para levantarme el ánimo.\n\nNo sabíamos que habría un toro mecánico.\n\n¿Quieres saber el resto de la historia?"
    },
    {
        day: 2,
        title: "Onboarding de Ford",
        type: "image",
        src: "assets/dia2.jpeg",
        story: "Cuando fue la transición a Ford, a todos nos dieron una semana de onboarding, donde nos enseñaban sobre la historia de la compañía, las prestaciones, etc.\n\nUno de esos días, consistió en una visita a la planta de Cuautitlán (CSAP), donde se produce y ensabla el Mustang Mach-E."
    },
    {
        day: 3,
        title: "Ganador del HSAP Challenge",
        type: "image",
        src: "assets/dia3.jpeg",
        story: "Ahí estoy en el Starbucks de Massarik con mis tíos. Solo habíamos salido a dar una vuelta.\n\nEsa semana nos acababan de informar que nuestra idea de la Bronco Sport había sido finalista y estábamos en el Top 3, pero aún faltaba hacer una presentación."
    },
    {
        day: 4,
        title: "Yo con lentes",
        type: "image",
        src: "assets/dia4.jpg",
        story: "Es la primera vez que usé lentes.\n\nEra pandemia y con las clases en línea me dolía la cabeza al final del día, notaba que ya no veía bien de lejos y llegué a la conclusión que necesitaba lentes. \n\nMe costó mucho acostumbrarme."
    },
    {
        day: 5,
        title: "Caja navideña",
        type: "video",
        src: "assets/dia5.mp4",
        story: "Seguramente haz visto esa caja/juguete navideño las veces que me has visitado.\n\nEsa caja me la compró mi mamá de una forma super random durante la pandemia.\n\nMientras yo estaba tomando clases en línea, mi mami llegó del super y cuando bajé a ayudarle con las compras me dijo que me había traído ese camión porque era alemán.\n\nHoy en día lo uso para guardar cosas especiales."
    },
    {
        day: 6,
        title: "Foto de graduación",
        type: "image",
        src: "assets/dia6.jpeg",
        story: "Nunca he sido fotogénico.\n\nEse día hacía un calor horrible y no paraba de sudar. Además, me terminé despeinando al quitarme el traje de graduado y el gorro.\n\nNo es de mis fotos favoritas, pero se la mando a la mujer de mis sueños, a quien amo con todo mi ser y siempre será mi persona favorita.\n\nTe amo, Sharon."
    },
    {
        day: 7,
        title: "Foto de perfil de LinkedIn",
        type: "image",
        src: "assets/dia7.jpeg",
        story: "Era el 2023 y mi papá acababa de renunciar a su trabajo en San Luis Potosí, yo acababa de salir de vaciones y quería conseguir un trabajo para ayudarle a mi papá con la inscripción del semestre.\n\nAl hacer mi perfil en LinkedIn, noté que no tenía una foto mía actualizada y profesional, por lo que le pedí a mi mamá que me tomara una foto en la terraza.\n\nRepito: nunca fui para nada fotogénico."
    },
    {
        day: 8,
        title: "Primera vez viendo la luna",
        type: "image",
        src: "assets/dia8.jpg",
        story: "Esa fue la primera vez que miré la luna con mi telescopio.\n\nJamás olvidaré lo que sentí al lograr ver los cráters de su superficie, darme cuenta de como se mueve y verlo con los distintos lentes fue algo hermoso.\n\nPor mucho tiempo dije que fue lo más hermoso que había visto en mi vida, hasta el 27 de Noviembre del 2024, cuando me encontré con la mujer más perfecta, bonita y hermosa que existe.\n\nEres el amor de mi vida, y siempre serás lo más bonito que jamás haya visto."
    },
    {
        day: 9,
        title: "NGC 1317",
        type: "image",
        src: "assets/dia9.jpg",
        story: "Esta es una imágen que tomó el telescopio Hubble. Se trata de la galaxia espiral NC 1317, la cuál está a más de 50 millones de años luz de nosotros. \n\nAunque es impresionante esa distancia, es muchísimo más grande mi amor por ti y cada día aumenta más y más.\n\nTe amo muchísimo, amor de mi vida. Y yo recorrería millones de años luz para darte aunque sea un besito.\n\n¿Y sabes qué es lo más interesante?\n\nQue se tomó un 2 de junio, osea en un cumpleaños tuyo."
    },
    {
        day: 10,
        title: "Aburridos en pandemia",
        type: "image",
        src: "assets/dia10.jpg",
        story: "Los primeros días de la pandemia me sirvieron mucho para descansar y los disfruté, afortunadamente estábamos bien y nunca nos hizo falta nada.\n\nDespués de unos meses, el aburrimiento nos llegó a mi mamá, mi hermana y a mí.\n\nUn día, nos acostamos ne la cama de mi mamá y no sé porqué teníamos un plumón a la mano. A mí se me hizo gracioso ponerle un lunar a Ale, pero ella tomó venganza conmigo y así sucesivamente hasta que entre ella y mi mamá me pintaaron mi cara.\n\nFue muy gracioso."
    },
    {
        day: 11,
        title: "Pues rola tu número",
        type: "video",
        src: "assets/dia11.mp4",
        story: "Hoy excactamente hace un año ya estaba completamente enamorado de ti.\n\nDespués de hablar 2 semanas contigo, todo se sentía tan bonito, tranquilo y me sentía muy seguro. Algo que jamás había experimentado algo así.\n\nEste video lo tomé exactamente un día antes de un momento canónico para nostros. Y lo hice para hoy ver el departamento en retrospectiva porque en ese entonces me estresaba el departamento.\n\nAl día siguiente iban a hacer la instalación de Telmex, iban a llegar mi cama y el refri, era un relajo.\n\nEstaba super estresado ese día, lo único que podía pensar es que solo quería estar hablando contigo.\n\nEsa tarde me estabas platicando que te decían la licenciada de los mil stickers y yo te respondí que me encantaría ponerlo a prueba, así que te respondí una frase icónica:\n\nPues rola tu número."
    },
    {
        day: 12,
        title: "Fitness Kombat",
        type: "image",
        src: "assets/dia12.jpg",
        story: "¿Sabes cuántos deportes he practicado?\n\nMuchos, pero ninguno me ha gustado tanto como el Ninjutsu.\n\n¿Haz escuchado el termino sempai?\n\nSignifica o hace referencia a alguien con más experiencia y mi sensei me otorgó ese rango por mi lealtad, tiempo y dedicación.\n\nFitness Kombat era mi lugar favorito y me encantaba estar ahí, pero todo terminó cuando entre a Voca 3 y me tocó el turno de la tarde.\n\n¿Tú tienes alguna historia similar?"
    },
    {
        day: 13,
        title: "Mis hermanos",
        type: "video",
        src: "assets/dia13.mp4",
        story: "¿Te acuerdas cuando teníamos que hacer un video para la clase de Rossana?\n\nPues fue la primera vez que hice equipo con mis amigos y sin saberlo, eso nos uniría para siempre.\n\nAfortunadamente ese video nunca salió a la luz, pero yo me quedé con algunas tomas."
    },
    {
        day: 14,
        title: "Hamburguesa de Casa Altero",
        type: "image",
        src: "assets/dia14.jpg",
        story: "Amor, de verdad extraño muchísimo esa hamburguesa, no he encontrado y temo no encontrar ninguna igual en la vida.\n\nEs mi segunda hamburguesa favorita, porque la No.1 es la que como contigo.\n\n¿Cuándo podemos comer una hamburguesa juntos?"
    },
    {
        day: 15,
        title: "Manejando un Mustang",
        type: "video",
        src: "assets/dia15.mp4",
        story: "Esta no es una gran historia, simplemente soy yo manejando un Mustang.\n\nFue la primera vez que me tocó testear un Mustang y todo el mundo se pelea los Mustangs.\n\nJiji, te amo.\n\n¿Me cuentas una historia tuya?"
    },
    {
        day: 16,
        title: "Press de pecho en banco",
        type: "image",
        src: "assets/dia16.jpg",
        story: "Chin, casi todas historias fueron en pandemia.\n\nAl estar clausurados los gimnasios, mi papá y yo empezamos a comprar aparatos para hacer ejercicios en casa y así fue como compramos un banco para hacer press de pecho, junto con una barra y discos.\n\nAl intentar hacer un press de pecho en banca, sin ningún instructor ni nadie que me ayudara, se me cayó la barra en la cabeza.\n\nTodos nos asustamos y me salió una bola en la cabeza."
    },
    {
        day: 17,
        title: "Bella",
        type: "image",
        src: "assets/dia17.jpg",
        story: "¿Te puedo compartir algo muy especial para mí?\n\nElla es Bella y quería compartir lo especial que es para mí.\n\nNunca la vi como una mascota, la veía más como parte de mi familia y siempre la recuerdo con mucho amor.\n\nLo es todo para mí, y estas son épocas difíciles porque siento que me hace mucha falta."
    },
    {
        day: 18,
        title: "Feliz día de la independencia",
        type: "image",
        src: "assets/dia18.jpg",
        story: "En pandemia tenía una clase de comunicación y para tener punetos extra nos pidieron subir una selfie.\n\nDefinitivamente nunca he sido fotogénico, pero se hizo el intento y obtuve los puntos extra del día de la independencia."
    },
    {
        day: 19,
        title: "Nebulosa del Fantasma Pequeño",
        type: "image",
        src: "assets/dia19.jpg",
        story: "Esta es una imágen que tomó el telescopio Hubble.\n\nEsta nebulosa está entre 2000 y 5000 años luz de la Tierra y es el resultado final de una estrella similar a nuestro sol cuando está al final de su vida.\n\nEs una nova y aunque es de los eventos más bonitos y únicos en el universo, tu eres muchísimo más hermosa.\n\nTe amo, Sharon.\n\nPor cierto. ¿Puedes creer que esta imágen fue tomada por el telescopio Hubble un 27 de febrero?"
    },
    {
        day: 20,
        title: "Capoeira",
        type: "image",
        src: "assets/dia20.jpg",
        story: "No digo que fue mi deporte favorito, pero me encantaba.\n\nTenía como 11 años y ya me había aburrido de los deportes tradicionales como fútbol y básquetbol.\n\nMi mamá empezó a buscar y encontró clases de Capoeira, fui a la primera clase y quedé fascinado.\n\nNo es por nada, pero era muy bueno, incluso mi maestro me subió dos niveles en mi primer examen porque mostraba habilidades y un nivel más avanzado que el resto.\n\nMe encantaba, aunque todo el mundo se reía y decían que no era un arte marcial de verdad, a mí no me importaba. Incluso creo que hoy en día podría hacerlo."
    },
    {
        day: 21,
        title: "Rompí mi teléfono",
        type: "image",
        src: "assets/dia21.jpg",
        story: "¿Sabes cuál ha sido el teléfono que más me ha gustado? Fue mi Huawei Mate 20 Pro.\n\nMe costó muchísimo obtener ese teléfono, tenía ahorrados como $5,000 y mi papá me dijo que el me daría el resto, así que lo pedí por ebay desde el Reino Unido. \n\nAl llegar me cobraron una tarifa de importación.\n\n Fui super feliz con ese teléfono, me encantaba y un día mientras yo iba de regreso a mi casa en camión, hubo un frenón muy repentino que hizo que el teléfono saliera volando de mi mano, casi lloro.\n\nEse teléfono solo me duró bien como dos semanas antes de estrellar su pantalla."
    },
    {
        day: 22,
        title: "Sorprendido",
        type: "image",
        src: "assets/dia22.jpg",
        story: "Una vez tenía una tarea para la clase de comunicación donde tenía que mostrar expresiones de forma no verbal.\n\nSegún yo, estoy mostrando sorpresa ahí."
    },
    {
        day: 23,
        title: "¡Feliz casi navidad!",
        type: "image",
        src: "assets/dia23.jpeg",
        story: "Guardé esta foto solo para este momento, amor.\n\n¿Te das cuenta que estamos cada vez más cerca de tener nuestras navidades juntas?\n\nTe amo.\n\n¿Me cuentas algo tú?"
    },
    {
        day: 24,
        title: "¡Feliz navidad, amor de mi vida!",
        type: "image",
        src: "assets/dia24.jpg",
        story: "Amor, no puedo creer que haya llegado el día. No puedo creer que haya llegado la primera navidad en la que tengo novia, es hermosa, maravillosa, increíble y cada día me siento más enamorado de ti.\n\nSorry, aquí va la historia:\n\nOdié ese disfraz porque me hicieron usar mallas. "
    },
    
    // 👉 AGREGA AQUÍ DEL DÍA 4 AL DÍA 24 SIGUIENDO EL MISMO FORMATO
];

// Si aún no rellenas los 24 días, este bloque genera placeholders automáticos para que no falle
for (let i = regalos.length + 1; i <= 24; i++) {
    regalos.push({
        day: i,
        title: `Sorpresa del ${i} de Diciembre`,
        type: "image",
        src: "https://images.unsplash.com/photo-1512389142860-9c449e58a543?auto=format&fit=crop&w=800&q=80",
        story: `Aquí va el storytime o dedicatoria especial para el día ${i} de diciembre. ¡Te amo muchísimo!`
    });
}

// =========================================================================
// LÓGICA DE LA APLICACIÓN (NO NECESITAS MODIFICAR DE AQUÍ EN ADELANTE)
// =========================================================================

const welcomeScreen = document.getElementById('welcome-screen');
const calendarScreen = document.getElementById('calendar-screen');
const giftScreen = document.getElementById('gift-screen');

const acceptBtn = document.getElementById('accept-btn');
const backBtn = document.getElementById('back-btn');
const calendarGrid = document.getElementById('calendar-grid');

const bgMusic = document.getElementById('bg-music');
const musicToggle = document.getElementById('music-toggle');
const musicIcon = document.getElementById('music-icon');
const toast = document.getElementById('toast');

let isMusicPlaying = false;
bgMusic.volume = 0.35; // Volumen suave para no aturdir

// 1. Control de Música
function toggleMusic(forcePlay = null) {
    if (forcePlay === true) {
        bgMusic.play().then(() => {
            isMusicPlaying = true;
            musicIcon.textContent = '🔊';
        }).catch(() => {
            // El navegador bloqueó el autoplay hasta que interactúe con el botón
            isMusicPlaying = false;
            musicIcon.textContent = '🔇';
        });
        return;
    }

    if (isMusicPlaying) {
        bgMusic.pause();
        isMusicPlaying = false;
        musicIcon.textContent = '🔇';
    } else {
        bgMusic.play();
        isMusicPlaying = true;
        musicIcon.textContent = '🔊';
    }
}

musicToggle.addEventListener('click', () => toggleMusic());

// 2. Navegación entre pantallas
function showScreen(screenToShow) {
    document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
    screenToShow.classList.add('active');
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Botón "Aceptar" de la pantalla inicial
acceptBtn.addEventListener('click', () => {
    toggleMusic(true); // Inicia la música navideña automáticamente al aceptar
    showScreen(calendarScreen);
});

// Botón "Volver al calendario"
backBtn.addEventListener('click', () => {
    // Pausar video si se estaba reproduciendo uno
    const activeVideo = document.querySelector('#gift-media-container video');
    if (activeVideo) activeVideo.pause();
    
    showScreen(calendarScreen);
});

// 3. Validación de Fecha (Diciembre)
function getUnlockedDayLimit() {
    if (MODO_PRUEBA) return 24;

    const now = new Date();
    const month = now.getMonth(); // En JS, Enero = 0 ... Diciembre = 11
    const date = now.getDate();

    if (month === 11) {
        return date; // Si es 5 de diciembre, desbloquea hasta el día 5
    }
    return 0; // Si aún no es diciembre (ej. noviembre), todo está cerrado
}

// 4. Renderizar el Calendario
function renderCalendar() {
    calendarGrid.innerHTML = '';
    const maxUnlockedDay = getUnlockedDayLimit();

    regalos.forEach(item => {
        const isUnlocked = item.day <= maxUnlockedDay;
        const isToday = item.day === maxUnlockedDay && maxUnlockedDay <= 24;

        const dayBox = document.createElement('div');
        dayBox.classList.add('day-box');
        dayBox.classList.add(isUnlocked ? 'unlocked' : 'locked');
        if (isToday) dayBox.classList.add('today');

        dayBox.innerHTML = `
            <span class="day-number">${item.day}</span>
            <span class="day-status">${isUnlocked ? (isToday ? '🎁 ¡Hoy!' : '💌') : '🔒'}</span>
        `;

        dayBox.addEventListener('click', () => {
            if (isUnlocked) {
                openGift(item);
            } else {
                showToast(`🤫 Paciencia amor, este regalo se abre el ${item.day} de diciembre 🎄`);
            }
        });

        calendarGrid.appendChild(dayBox);
    });
}

// 5. Abrir la pantalla del Regalo / Storytime
function openGift(item) {
    document.getElementById('gift-day-badge').textContent = `Día ${item.day} de Diciembre`;
    document.getElementById('gift-title').textContent = item.title;
    document.getElementById('gift-story').textContent = item.story;

    const mediaContainer = document.getElementById('gift-media-container');
    mediaContainer.innerHTML = '';

    if (item.type === 'video') {
        const video = document.createElement('video');
        video.src = item.src;
        video.controls = true;
        video.playsInline = true;
        // Si reproduce el video con sonido, bajamos o pausamos la música de fondo
        video.addEventListener('play', () => {
            if (isMusicPlaying) bgMusic.pause();
        });
        video.addEventListener('pause', () => {
            if (isMusicPlaying) bgMusic.play();
        });
        mediaContainer.appendChild(video);
    } else {
        const img = document.createElement('img');
        img.src = item.src;
        img.alt = item.title;
        mediaContainer.appendChild(img);
    }

    showScreen(giftScreen);
}

// 6. Mensaje flotante (Toast)
let toastTimeout;
function showToast(message) {
    toast.textContent = message;
    toast.classList.add('show');
    clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}

// 7. Generador de nieve suave
function createSnowflakes() {
    const snowContainer = document.getElementById('snow-container');
    const snowflakesCount = 35;

    for (let i = 0; i < snowflakesCount; i++) {
        const flake = document.createElement('div');
        flake.classList.add('snowflake');
        flake.textContent = '❄';
        flake.style.left = Math.random() * 100 + 'vw';
        flake.style.fontSize = (Math.random() * 12 + 10) + 'px';
        flake.style.opacity = Math.random() * 0.7 + 0.3;
        
        const duration = Math.random() * 6 + 6;
        flake.style.animationDuration = duration + 's';
        flake.style.animationDelay = Math.random() * 5 + 's';

        snowContainer.appendChild(flake);

        // Reiniciar copo al terminar
        flake.addEventListener('animationend', () => {
            flake.style.left = Math.random() * 100 + 'vw';
            flake.style.animation = 'none';
            flake.offsetHeight; // trigger reflow
            flake.style.animation = `fall ${duration}s linear forwards`;
        });
    }
}

// Inicializar todo al cargar la página
renderCalendar();
createSnowflakes();