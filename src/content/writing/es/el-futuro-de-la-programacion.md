---
title: "¿Y si el futuro de la programación se parece a sus inicios?"
description: "Sobre la inteligencia artificial, el pensamiento sistémico y una herramienta que quizá dejamos demasiado pronto en los libros de introducción a la programación."
slug: el-futuro-de-la-programacion
section: writing
author: Axel Rodriguez
publishedAt: "2026-12-28"
language: es
type: technical-article
draft: false
translationId: filum-programming-origins
tags: [inteligencia artificial, pensamiento sistémico, programación]
---

En 1947, cuando la mayoría de los lenguajes de programación que conocemos hoy todavía no existían, Herman Goldstine y John von Neumann publicaron un [trabajo sobre la planificación y codificación de problemas para computadoras electrónicas](https://www.ias.edu/sites/default/files/library/pdfs/ecp/planningcodingof0103inst.pdf#page=7). En él empleaban diagramas de flujo para representar la lógica de los procesos computacionales.

Casi ochenta años después, me pregunto si hemos llegado a un punto en el que necesitamos volver a dibujarlos.

Durante los últimos años hemos dedicado una cantidad impresionante de recursos a conseguir que las máquinas comprendan mejor nuestros lenguajes de programación.

Hoy tenemos agentes capaces de escribir código, recorrer repositorios, ejecutar pruebas, identificar errores y construir aplicaciones enteras bajo determinadas condiciones.

Estamos avanzando a una velocidad extraordinaria.

Pero hay una pregunta que lleva tiempo dando vueltas en mi cabeza.

**Si las máquinas son cada vez mejores comprendiendo los lenguajes de programación, ¿qué deberíamos aprender nosotros?**

Y, quizá todavía más importante, ¿cómo deberíamos comunicarnos con ellas para construir software?

## Lo primero que aprendimos

Si alguna vez tomaste una clase de introducción a la programación, probablemente recuerdes algo parecido a esto.

![El algoritmo recibe un número y pregunta si es par. Si la respuesta es sí, indica que es par. Si es no, indica que es impar. Ambas ramas terminan.](/images/filum/par.svg)

Un algoritmo sencillo.

Una entrada, una condición, dos posibles resultados.

Quizá después aprendiste pseudocódigo. Luego variables, estructuras de control, funciones, estructuras de datos y, finalmente, algún lenguaje de programación.

En algún momento dejamos de dibujar aquellos diagramas y comenzamos a escribir código directamente.

Era una transición natural. El código era aquello que la computadora podía ejecutar y, conforme adquiríamos experiencia, también se convertía en nuestra manera de expresar ideas.

Sin embargo, hay algo interesante en aquel primer ejercicio.

Podemos comprenderlo sin saber Python, JavaScript, Rust, Java o C++.

Incluso podemos identificar errores en su lógica, modificar sus condiciones y discutir posibles alternativas sin haber aprendido todavía la sintaxis de ninguno de esos lenguajes.

Estamos razonando sobre el comportamiento de un sistema.

Y eso me parece extraordinariamente relevante en el momento que estamos viviendo.

## Hemos conseguido que escribir código sea más fácil

Construir software sigue siendo difícil.

Imagina que estás desarrollando una plataforma de reservas para un cine.

Le pides a un agente de inteligencia artificial algo aparentemente sencillo.

> Permite que los usuarios puedan reservar un asiento.

El agente puede construir la interfaz, implementar un servicio, preparar las consultas a la base de datos y escribir algunas pruebas.

Ahora aparecen las preguntas interesantes.

- ¿Qué sucede si dos personas intentan reservar el último asiento al mismo tiempo?
- ¿Cuánto tiempo permanece reservado mientras alguien realiza el pago?
- ¿Qué ocurre si el pago se completa, pero la conexión se interrumpe?
- ¿Qué sucede si el usuario vuelve a intentarlo?
- ¿Cómo evitamos cobrar dos veces?
- ¿Qué debería ver la persona cuando algo falla?

Podemos implementar este sistema en prácticamente cualquier lenguaje moderno.

Cambiar de lenguaje no responde ninguna de estas preguntas.

Y pedirle a un modelo más potente que escriba el código tampoco garantiza que tome las decisiones que nosotros queríamos tomar.

Porque muchas de esas decisiones todavía no las hemos pensado.

**La facilidad para producir una implementación puede superar nuestra capacidad para comprender sus consecuencias.**

Creo que ese es uno de los problemas más interesantes del desarrollo de software asistido por inteligencia artificial.

## Tenemos un problema de representación

Actualmente, una de las interfaces más comunes para desarrollar software con inteligencia artificial es una conversación.

Escribimos una petición.

El agente interpreta lo que queremos, investiga, modifica archivos y nos devuelve una explicación.

Después hacemos otra petición.

Y otra.

Y otra.

Las conversaciones son maravillosas para explorar ideas. Sin embargo, el comportamiento de un sistema rara vez tiene la estructura lineal de una conversación.

Un sistema tiene ramificaciones, dependencias, estados, ciclos, excepciones, procesos concurrentes y efectos secundarios.

Una conversación tiene mensajes ordenados en el tiempo.

Ahí existe una diferencia fundamental.

Imagina que después de varias semanas desarrollando aquella plataforma de cine quieres cambiar únicamente lo que ocurre cuando una reserva expira.

¿Dónde está esa decisión?

¿En qué conversación la tomaste?

¿Qué otros comportamientos dependen de ella?

¿Por qué se implementó de esa manera?

¿Qué podría romperse si la modificas?

El código contiene una parte importante de las respuestas. La documentación, el historial de Git y las conversaciones pueden contener otras.

Reconstruir esa comprensión requiere trabajo, tanto para una persona como para un agente.

Entonces comencé a pensar en otra posibilidad.

**¿Qué pasaría si el humano y la inteligencia artificial pudieran observar el mismo sistema desde representaciones diferentes, conectadas entre sí?**

## Dos inteligencias, dos perspectivas

Imaginemos nuevamente nuestro sistema de reservas.

Una persona podría observar algo así.

![Al solicitar un asiento, si la sala está llena se informa al usuario. Si hay lugar, se reserva y se procesa el pago. Un pago confirmado mantiene la reserva. En caso contrario, se libera el asiento.](/images/filum/cine.svg)

La persona entiende qué sucede, identifica las decisiones y puede cuestionar el comportamiento.

Ahora selecciona el bloque **Liberar asiento**.

Para ella, es una acción.

Para el agente, esa misma selección podría representar algo mucho más específico.

- La función responsable de liberar la reserva.
- Las condiciones bajo las que se ejecuta.
- Los servicios que dependen de ella.
- Los archivos y símbolos involucrados.
- Las pruebas que acreditan su comportamiento.
- Las decisiones anteriores que deben conservarse.

Ambos están hablando exactamente de la misma parte del sistema.

Cada uno recibe una representación adecuada para la tarea que necesita realizar.

La persona puede preguntar:

> ¿Y si esperamos cinco minutos antes de liberar el asiento?

El agente puede investigar las implicaciones técnicas, identificar las dependencias afectadas y presentar una propuesta concreta.

La conversación continúa existiendo, pero ahora tiene una referencia compartida.

Podemos señalar aquello de lo que estamos hablando.

## Pensar en sistemas

Hay una disciplina que considero especialmente valiosa para el futuro del desarrollo de software: el pensamiento sistémico.

Comprender cómo interactúan las partes de un sistema, cómo se propagan los cambios y cómo determinadas decisiones producen consecuencias que quizá no sean visibles inmediatamente.

Volvamos al ejemplo anterior.

Esperar cinco minutos antes de liberar un asiento podría mejorar la experiencia de una persona que tuvo problemas con su pago.

También podría reducir temporalmente la disponibilidad que observan otros usuarios.

Eso podría aumentar los intentos de reserva, generar nuevas consultas y modificar el comportamiento general de la plataforma.

Una decisión aparentemente pequeña puede alterar el sistema completo.

Y aquí es donde encuentro una oportunidad educativa enorme.

¿Qué sucedería si una persona pudiera aprender a construir software comenzando por estas preguntas?

¿Qué sucedería si pudiera experimentar visualmente con condiciones, ciclos, dependencias y estados mientras un agente le ayuda a traducir esas decisiones a una implementación?

¿Qué sucedería si pudiéramos enseñar lógica algorítmica mediante sistemas que realmente funcionan?

Quizá una de las habilidades más valiosas de los próximos años sea la capacidad de imaginar un sistema, comprenderlo, cuestionarlo y verificarlo.

## Así nació Filum

Estas preguntas me llevaron a construir una herramienta llamada **Filum**.

Filum es una pizarra local donde una persona y un agente de inteligencia artificial pueden explorar cómo funciona un software, diseñar cambios y comprobar sus resultados.

![El lápiz de Codex dibuja sobre la pizarra de Filum las dos salidas de una reserva de cine.](/images/filum/Filum-drawing.gif)

Puedes comenzar con una idea y construir un flujo desde cero.

También puedes abrir un repositorio existente y pedirle a un agente que reconstruya sus acciones y conexiones.

Desde ahí puedes explorar el sistema a distintas profundidades.

Empezar por una acción como **Guardar un documento**, entrar en sus decisiones internas, descubrir qué sucede cuando algo falla y consultar el código que respalda cada paso.

[![Filum muestra el código que determina qué mensaje se ve cuando la sala Norte está llena. Abrir la captura a tamaño completo.](/images/filum/03-source.png)](/images/filum/03-source.png)

Cuando encuentras algo que quieres modificar, puedes señalarlo y explicar tu intención.

Filum permite convertir esa intención en un acuerdo de trabajo que registra qué debe cambiar, qué debe conservarse y cómo podremos comprobar el resultado.

El agente recibe ese contexto mediante una conexión con la herramienta.

Y el resultado puede volver al mismo lugar donde comenzó la discusión.

La pizarra.

## Una consecuencia inesperada de construirlo

Durante el desarrollo de Filum dediqué bastante tiempo a investigar cómo conseguir que los agentes de inteligencia artificial produjeran software de mayor calidad.

Estudié metodologías de desarrollo basado en especificaciones, sistemas de recuperación de contexto, técnicas de evaluación y distintas formas de proporcionar instrucciones especializadas a los agentes.

Encontré ideas extraordinarias.

También encontré una limitación.

Podemos escribir instrucciones excelentes para un modelo y aun así existe la posibilidad de que las interprete incorrectamente, las omita o pierda parte del contexto necesario para seguirlas.

Aquello me llevó a tomar una decisión importante durante el desarrollo de Filum.

Siempre que una regla pudiera comprobarse de manera determinista, intentaría trasladarla al propio motor del software.

Por ejemplo, comprobar si una revisión fue aprobada, si una fuente ha cambiado desde que se analizó o si una evidencia corresponde a la versión que realmente se sometió a prueba.

El agente sigue teniendo espacio para razonar, investigar y tomar decisiones de implementación.

El motor se ocupa de comprobar las relaciones que podemos representar mediante código.

Esta separación tiene límites. Un agente con acceso independiente al sistema de archivos puede actuar fuera de Filum. Una prueba puede pasar y dejar sin cubrir un error importante. Un mapa puede contener una interpretación incompleta.

Precisamente por eso considero fundamental conservar las fuentes y distinguir aquello que observamos de aquello que simplemente inferimos.

La confianza en un sistema necesita evidencia.

## Una herramienta también puede equivocarse

Durante las primeras pruebas de Filum ocurrió algo que cambió considerablemente su diseño.

Conseguimos generar mapas de software muy detallados.

Técnicamente eran interesantes. Podíamos identificar decisiones internas, condiciones específicas, referencias al código y diferentes resultados de ejecución.

Entonces intenté utilizarlos como una persona que simplemente quería comprender un proceso.

Y me perdí.

Habíamos conseguido representar tanta información que resultaba difícil identificar lo importante.

En una de las pruebas me propuse encontrar, dentro de un proyecto de conversión de HTML a Markdown, cómo se determinaba el número de un elemento de una lista.

Tenía tres minutos para encontrar la respuesta.

No lo conseguí.

En otra prueba quería localizar cómo modificar el comportamiento de las viñetas de una lista.

Tampoco conseguí encontrarlo por mi cuenta.

Sin embargo, cuando el agente me llevó directamente a la parte correspondiente del flujo, pude continuar prácticamente de inmediato.

Aquella experiencia fue mucho más útil que una demostración perfecta.

Me hizo comprender que estábamos intentando optimizar una misma representación para dos necesidades diferentes.

Un agente puede beneficiarse de una enorme cantidad de detalles técnicos.

Una persona necesita orientarse, comprender las consecuencias de una decisión y acceder a más profundidad cuando lo considere necesario.

Esa experiencia nos llevó a replantear cómo Filum presenta la información.

Y todavía estamos aprendiendo a encontrar ese equilibrio.

## ¿Necesitaremos seguir aprendiendo a programar?

Sí.

Personalmente, creo que comprender cómo funcionan las computadoras, las estructuras de datos, los algoritmos, las redes, las bases de datos y los sistemas distribuidos seguirá teniendo un valor enorme.

La inteligencia artificial tampoco elimina nuestra responsabilidad sobre la seguridad, la privacidad o las consecuencias de aquello que construimos.

Pero me pregunto si la puerta de entrada a la programación podría cambiar.

Quizá alguien pueda comenzar diseñando el comportamiento de un sistema y descubrir después los conceptos técnicos necesarios para comprenderlo mejor.

Quizá un desarrollador experimentado pueda trabajar sobre una arquitectura desconocida utilizando sus acciones como punto de orientación.

Quizá una persona que conoce profundamente un problema de su industria pueda participar mucho más directamente en la construcción del software que necesita.

Y quizá podamos dedicar una mayor parte de nuestra atención a decidir qué merece existir, cómo debería funcionar y qué evidencias necesitamos para confiar en ello.

## Un experimento abierto

Hoy, 28 de diciembre de 2026, publico la primera beta de Filum.

Todavía hay muchas preguntas que quiero responder.

¿Hasta qué punto puede una representación visual ayudar a comprender un repositorio desconocido?

¿Puede un agente producir mejores cambios cuando recibe una referencia explícita a una acción y sus dependencias?

¿Puede una persona con poca experiencia técnica identificar errores de comportamiento que serían difíciles de encontrar leyendo código?

¿Dónde comienza a resultar contraproducente la abstracción?

Tengo algunas observaciones preliminares, experimentos y muchas ganas de seguir investigándolo.

También tengo errores por descubrir.

Por eso quiero poner Filum en manos de otras personas.

Si eres desarrollador, me gustaría que intentaras utilizarlo sobre un proyecto que conozcas bien y encontraras aquello que representa incorrectamente.

Si estás aprendiendo, me interesa saber qué consigues comprender y en qué momento te pierdes.

Y si nunca has programado, tengo una curiosidad todavía mayor por saber qué serías capaz de construir.

Puedes probar el tutorial directamente desde tu navegador.

- [Explorar Filum](https://filum-web.pages.dev/es/)
- [Probar el tutorial interactivo](https://filum-web.pages.dev/es/tutorial/)
- [Descargar la beta](https://filum-web.pages.dev/es/download/)
- [Explorar el código en GitHub](https://github.com/axelrdz-4766/Filum)
- [Compartir tus observaciones](https://github.com/axelrdz-4766/Filum/discussions)

---

Hace casi ochenta años utilizábamos diagramas para explicarles a las máquinas lo que queríamos que hicieran.

Hoy tenemos máquinas capaces de escribir sus propias instrucciones a partir de nuestras explicaciones.

Y quizá, en medio de toda esta revolución tecnológica, encontremos una nueva utilidad para aquel viejo ejercicio con el que muchos aprendimos a programar.

Un rectángulo.

Un rombo.

Una flecha.

Y una pregunta.

**¿Qué debería ocurrir después?**

---

*Filum.*

**Piensa en sistemas. Construye con IA.**
