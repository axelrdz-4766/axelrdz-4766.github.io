---
title: "La IA no era la tonta. El tonto era yo."
description: Un cliente, una aplicación «fea» y hora y media de UX me hicieron cuestionar cómo le explico a la IA lo que quiero.
slug: la-ia-no-era-la-tonta
section: writing
author: Axel Rodriguez
publishedAt: "2026-12-22"
language: es
type: technical-article
draft: false
translationId: ai-and-human-judgment
tags: [inteligencia artificial, experiencia de usuario, comunicación]
---

Mi cliente me dijo que la aplicación estaba fea. Así que abrí el chat con mi agente de IA y le pedí que la hiciera más bonita.

Te juro que en ese momento me pareció una buena instrucción.

Yo venía muy orgulloso del backend. Era una belleza. Podía explicar cómo funcionaba la aplicación por dentro, por qué había tomado ciertas decisiones y qué implicaría cambiarlas. Pero al cliente le bastó con ver la pantalla para encontrar la parte de mi trabajo que yo menos sabía defender.

Y ahí estaba yo, frente al chat, haciendo gala de mis habilidades como ingeniero de software.

«Haz que se vea bien».

«Mejórala».

¿Mejor en qué aspecto? ¿Bonita para quién?

Si mi cliente me hubiera preguntado qué pensaba cambiar, habría tenido que contestarle lo mismo que tanto me gustaría escuchar de una inteligencia artificial cuando le pregunto algo que desconoce.

**«No sé. Déjame investigarlo».**

## Sí, fácil. ¿Para cuándo lo quieres?

Me da risa lo mucho que nos molesta que una IA conteste con toda la seguridad del mundo cuando le falta información. En desarrollo de software somos capaces de dar una fecha de entrega antes de abrir el repositorio.

Y a veces hasta nos la creemos.

En 2002, los psicólogos Leonid Rozenblit y Frank Keil [les pidieron a varias personas que calificaran cuánto entendían el funcionamiento de objetos cotidianos](https://cogdevlab.yale.edu/sites/default/files/files/rozenblit%20%26%20keil%20%202002.pdf). Después les pidieron que explicaran cómo funcionaban, paso a paso. Cuando volvieron a calificarse, en promedio se pusieron una nota más baja.

Los investigadores llamaron a ese fenómeno *ilusión de profundidad explicativa*.

Haz la prueba con el cierre de tu pantalón. ¿Qué pasa dentro de la pieza que jalas para que las dos hileras de dientes se unan al subirla y se separen al bajarla?

A mí me pasó algo parecido con las interfaces. Después de usar tantas aplicaciones, podía decir en cuestión de segundos si una me gustaba. Bastó con que intentara explicarle a mi agente cómo conseguir ese resultado para descubrir hasta dónde llegaba lo que sabía.

¿Eso significa que yo también estaba alucinando?

La comparación tiene un límite. Diseñar una interfaz que a alguien le parece fea es distinto de presentar una falsedad como un hecho. Un modelo que se inventa un artículo científico y hasta te da el nombre de la revista sí está alucinando. [Kalai y sus colegas han estudiado](https://openai.com/index/why-language-models-hallucinate/) cómo algunas formas de entrenar y evaluar estos modelos premian el acierto y dejan a quien admite su incertidumbre con la misma puntuación que a quien se equivoca. En esas condiciones, adivinar tiene sus ventajas.

Lo que me interesa de la comparación es lo fácil que resulta confundir una respuesta rápida con un avance. ¿Cuánto me tardaba en escribir «mejórala»? ¿Y cuánto en entender por qué había que mejorarla?

## La barrita de arriba

Decidí dedicar una hora y media a estudiar lo básico de diseño de interfaces y experiencia de usuario. Tomé apuntes sobre las leyes de Hick, Fitts y Jakob. Empecé a fijarme en cuántas decisiones le pedía tomar a una persona de golpe, qué tan fácil era tocar un botón con el pulgar y dónde esperaba encontrar el menú después de usar tantas otras aplicaciones.

De todo lo que leí, hubo un principio que se me quedó grabado. Siempre que puedas, ayuda a la persona a [reconocer lo que necesita en lugar de obligarla a recordarlo](https://www.nngroup.com/articles/ten-usability-heuristics/).

Te pongo un ejemplo de por qué me sirvió aprender ese vocabulario.

Supón que tienes en mente una página que viste hace unos días. Te encantó cómo se alcanzaba a ver el contenido detrás del menú mientras bajabas por la página. Abres el chat y escribes lo siguiente.

> ¿Puedes hacer más bonita la barrita de arriba donde dice las secciones?

Tú todavía estás viendo aquella página en tu cabeza. La IA tiene la frase que acabas de escribir.

Ahora prueba con esto.

> Rediseña la barra de navegación con un estilo minimalista y un efecto de vidrio esmerilado (*glassmorphism*). Quiero que el contenido se vea desenfocado detrás de la barra y que, al pasar el cursor sobre una sección, el cambio de color sea suave.

Hasta ahí, aprender cómo se llama el efecto ya te ahorró un buen rato de intentar describirlo. Pero en mis apuntes hay un caso que me parece bastante más interesante.

En una de las pantallas de la aplicación, el menú desaparecía. La única pista para regresar era un enlace que decía «Ver sitio».

¿Ver sitio? ¿Pues dónde estoy?

Podía ponerle al menú el efecto de cristal más espectacular del mundo. En cuanto entraras a esa pantalla, el menú iba a desaparecer de todos modos.

Ahí fue donde estudiar un poco de UX empezó a cambiar las preguntas que me hacía. ¿Por qué le estoy pidiendo a alguien que recuerde cómo llegó hasta aquí? ¿Qué tendría que ver en la pantalla para saber cómo volver?

La solución fue mantener el menú a la vista y decirle a la persona adónde la llevaba el enlace de regreso.

Fíjate en algo curioso. Para pedir ese cambio no me hizo falta una sola palabra técnica.

## Lo que aprendí en hora y media

Con lo que había estudiado armé un método de trabajo para mi agente. De ahí nació una guía que hoy uso en otros proyectos y que llamé OS-UX.

Volví a trabajar en la aplicación con **el mismo modelo de IA**. Esta vez, al cliente le encantó.

Me habría gustado medir cuánto tardaba una persona en completar la misma tarea antes y después del rediseño. Lo que tengo es la opinión de un cliente y mi experiencia haciendo las dos versiones. Con eso me alcanza para contar qué cambió para mí.

Antes, si el agente me entregaba cinco propuestas de diseño, yo podía escoger la que más me gustara. Después de estudiar un rato, ya podía señalar un problema que compartían las cinco aunque se vieran completamente distintas.

Y eso me dejó pensando.

**¿Hasta qué punto la capacidad de una inteligencia artificial está limitada por la capacidad de quien la dirige para explicar lo que quiere, evaluar lo que recibe y reconocer lo que todavía ignora?**

Claro que los modelos se equivocan incluso cuando les das instrucciones excelentes. También pueden interpretar una petición vaga y sorprenderte con algo que jamás se te habría ocurrido. Cuando busco ideas, esa libertad me viene de maravilla. El problema empieza cuando tengo algo muy específico en mente y espero que la IA adivine qué parte me importa.

Creo que una de las habilidades humanas que más vale la pena practicar hoy es poner en palabras lo que pensamos. Y escribirlo tiene un efecto secundario bastante incómodo. A veces, a mitad de la frase, descubres que ni tú lo tienes claro.

Ahí es donde yo haría una pausa. Incluso puedes quedarte en el mismo chat.

> Sé que algo me molesta de esta pantalla, pero todavía no sé explicarlo. Antes de cambiarla, ayúdame a entender qué tendría que observar. ¿Cómo podría distinguir un problema de apariencia de uno de navegación?

Tal vez con diez minutos de lectura te alcance para volver con una pregunta mejor. Tal vez descubras que necesitas a alguien que lleva años dedicándose a eso. Saber distinguir entre esas dos situaciones ya es una ventaja enorme.

Mi cliente podía darse el lujo de decir «está fea». Para averiguar por qué y qué hacer al respecto me había contratado a mí.

Y mi primera gran aportación al proyecto había sido traducir «está fea» a «hazla más bonita».

**El modelo era el mismo. El que necesitaba entrenamiento era yo.**
