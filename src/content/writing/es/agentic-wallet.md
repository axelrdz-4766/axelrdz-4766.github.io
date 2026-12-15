---
title: Agentic Wallet y el problema de comprar desde una conversación
description: Una tienda que permite descubrir productos, comparar alternativas y hacer pedidos desde tu agente de inteligencia artificial.
slug: agentic-wallet
section: projects
projectTitle: Agentic Wallet
author: Axel Rodriguez
publishedAt: "2026-12-15"
language: es
type: case-study
draft: false
translationId: agentic-wallet
tags: [MCP, CoDi, inteligencia artificial]
relatedRepository: https://github.com/axelrdz-4766/agentic-wallet
---

«Compra el segundo».

De todas las instrucciones que podía recibir el sistema, esta fue una de las que más me interesó mientras desarrollaba Agentic Wallet.

Para quien acaba de ver tres productos en la pantalla, la instrucción es bastante precisa. Para la tienda, el segundo producto depende de qué le enseñó el agente a esa persona, en qué orden y en qué momento de la conversación. Si vuelvo a consultar el catálogo unos segundos después, el precio pudo haber cambiado o el producto pudo haberse agotado.

¿Cómo conservo exactamente aquello que la persona decidió comprar?

Agentic Wallet nació durante el Hackatón México 2026, cuando empecé a explorar la posibilidad de construir una tienda cuya interfaz fuera el propio agente de inteligencia artificial del comprador.

Quería que una persona pudiera utilizar la misma conversación para descubrir qué necesita, comparar productos, hacer un pedido y consultar su estado. Una vez conectada la tienda, solo tendría que salir del chat para autorizar el pago en su aplicación bancaria.

## Construir una tienda sin interfaz propia

Habitualmente, cuando desarrollo un sistema, pienso en qué información necesita mostrar la interfaz y qué operaciones debe permitir el backend. Esta vez la interfaz podía cambiar dependiendo del agente que utilizara cada persona.

Conservé las responsabilidades habituales de una tienda. El servidor administra el catálogo, las existencias, los precios, los pedidos y los pagos. Utilicé Model Context Protocol (MCP) para que distintos agentes pudieran consultar esa información y realizar operaciones sobre ella.

En una de las primeras pruebas pedí que me recomendaran un mouse inalámbrico. En aquel momento, el catálogo completo tenía tres mouses. El agente me enseñó los tres y me explicó que solo uno cumplía lo que le había pedido.

<figure class="article-image">
  <a href="/images/agentic-wallet/claude.png"><img src="/images/agentic-wallet/claude.png" width="863" height="748" loading="lazy" decoding="async" alt="Claude muestra tres mouses y recomienda el Logitech G305, el único inalámbrico del catálogo inicial."></a>
  <figcaption>Primera versión del catálogo en Claude. La compra estaba en modo de simulación.</figcaption>
</figure>

## Lo que significa elegir

En esa captura, «el segundo» es el Razer. Si después le digo al agente que prefiero el más ligero, tiene motivos para poner al HyperX en primer lugar. Ahora imagina que le digo «mejor compra el segundo de los que me enseñaste al principio».

Para resolverlo, cada alternativa conserva un identificador de oferta y el importe que vio el comprador. El agente recupera la oferta de aquella respuesta y la tienda vuelve a comprobar el precio, las existencias y el presupuesto. Si el precio cambió, la tienda devuelve la nueva cotización para que la persona decida.

Hay un límite importante. Si el agente pierde el hilo de la conversación, el servidor puede comprobar que una oferta sigue vigente, pero no puede adivinar a cuál de las dos listas me refería. En ese caso prefiero que el agente me pregunte.

## Hasta dónde puede decidir un agente

Mientras construía el proyecto apareció otra pregunta. ¿Cuánta autonomía debería tener un agente sobre nuestro dinero?

Podía permitirle buscar, comparar, recomendar y preparar una compra. También podía establecer un presupuesto y limitar cuánto podía solicitar en cada operación. Decidí conservar la autorización financiera en un lugar que el comprador ya conocía. Su banco.

Cuando el agente solicita una compra, la tienda reserva el importe en el presupuesto de prueba y genera una solicitud CoDi. El comprador recibe una notificación en su celular, revisa la operación y decide si quiere autorizarla. El dinero permanece en su cuenta hasta que él decide pagar.

Al volver al chat basta con preguntar «¿Quedó?». El agente consulta el folio original. La tienda confirma el pedido cuando ha comprobado que el aviso de pago es auténtico y que la operación y el importe coinciden.

## Lo que aprendí construyéndolo

Una de las mayores diferencias entre las pruebas apareció antes de elegir el primer producto. En Claude pude agregar la dirección del servidor, autorizar la conexión y consultar el catálogo. En otra prueba, con una cuenta gratuita de ChatGPT, el conector aparecía activo y la conversación seguía sin tener acceso a las herramientas de la tienda.

Había dedicado bastante tiempo a conseguir que alguien pudiera comprar diciendo tres palabras. Para esa persona, el problema era llegar al punto en el que pudiera decirlas.

Eso me hizo pensar en cuánto de la experiencia de una aplicación depende del software que construimos y cuánto del entorno desde el que decidimos utilizarlo. También me dejó una pregunta que va más allá de este proyecto. Si podemos construir una tienda que funciona sin que el comprador tenga que visitarla, ¿para quién diseñaremos las tiendas del futuro?

[Ver el recorrido de una compra en 59 segundos](https://youtu.be/HsCpH1Hl_gs) · [Leer «¿Y si la próxima generación de tiendas no tuviera página web?»](/es/articulos/el-futuro-del-comercio/)
