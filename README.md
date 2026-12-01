# Calcula Tu Gratificación

Quiero que diseñes y desarrolles una landing page para Prestamype, enfocada en informar a los trabajadores peruanos sobre la gratificación laboral y ofrecer un simulador interactivo que les permita calcular cuánto dinero recibirán por concepto de gratificación en julio o diciembre.

El principal objetivo del proyecto es posicionar esta landing en los resultados orgánicos de Google para búsquedas relacionadas con la gratificación en Perú, captando tráfico informativo de personas que buscan conocer qué es la gratificación, cuándo se paga, cómo se calcula, quiénes tienen derecho a recibirla y cuánto les corresponde.

La landing debe combinar tres elementos:

- Contenido educativo completo y optimizado para SEO.
- Un simulador de gratificación funcional que contemple las diferentes variables laborales y legales del Perú.
- Una propuesta de conversión que permita conectar al usuario con el producto de inversión factoring: https://www.prestamype.com/invertir-factoring (simular su gratificación para saber cuanto ganarian) (puedes reeplicar el mismo flujo del simulador actual.

1. IDENTIDAD VISUAL Y DISEÑO

La landing debe respetar la identidad visual de Prestamype y su estructura.

Marca: Prestamype.

Estilo: moderno, financiero, cercano, profesional y fácil de entender.

Diseño: limpio, intuitivo, visualmente atractivo y orientado a la experiencia del usuario.

Utilizar la paleta de colores corporativa de Prestamype. Tomar como referencia su landing de inversión factoring: https://www.prestamype.com/invertir-factoring

Utilizar las mismas tipografías, colores y recursos.

Evitar bloques de texto demasiado extensos.

Priorizar una experiencia mobile-first, considerando que una parte importante del tráfico orgánico llegará desde dispositivos móviles.

Mantener una navegación sencilla y una jerarquía visual clara.

La página debe transmitir confianza, claridad y utilidad. No debe parecer una página publicitaria, sino una herramienta informativa que resuelva las principales dudas de los trabajadores peruanos.

2. ESTRUCTURA DE LA LANDING PAGE

SECCIÓN 1: HERO PRINCIPAL

Crear una primera sección que responda inmediatamente a la intención de búsqueda del usuario.

Propuesta de H1:

"Gratificación en Perú: calcula cuánto te corresponde recibir"

Texto de apoyo:

"Conoce cuándo se paga la gratificación, cómo se calcula y cuánto dinero recibirás en julio o diciembre. Utiliza nuestro simulador gratuito y descubre cuánto te corresponde según tu sueldo y régimen laboral."

Incluir:

Un elemento visual relacionado con la gratificación (que tengas la misma forma de la landing actual)

Un botón principal: "Calcular mi gratificación".

Un botón secundario: "Conocer más".

Una referencia visual a las fechas de pago: julio y diciembre.

El botón principal debe llevar directamente al simulador.

SECCIÓN 2: SIMULADOR DE GRATIFICACIÓN

Esta debe ser la sección más importante de toda la landing.

Desarrollar un simulador interactivo, intuitivo y funcional que permita calcular la gratificación legal que recibiría un trabajador en Perú.

El simulador debe contemplar las diferentes variables que pueden modificar el resultado, evitando asumir que todos los trabajadores reciben el mismo monto.

Título:

"¿Cuánto recibirás de gratificación?"

Descripción:

"Ingresa tus datos laborales y calcula cuánto te corresponde recibir de gratificación. Nuestro simulador considera tu sueldo, tiempo trabajado, asignación familiar, régimen laboral y otros factores."

A. Variables de entrada del simulador

Organizar el formulario en pasos o bloques para que sea sencillo de completar.

1. Periodo de gratificación

Gratificación de julio.

Gratificación de diciembre.

El sistema debe identificar automáticamente el semestre correspondiente:

Julio: enero a junio.

Diciembre: julio a diciembre.

2. Régimen laboral de la empresa

Incluir las siguientes opciones:

Régimen laboral general.

Microempresa inscrita en REMYPE.

Pequeña empresa inscrita en REMYPE.

Régimen agrario.

Otro régimen laboral especial.

Al seleccionar cada régimen, el simulador debe aplicar las reglas correspondientes. No se debe asumir que todos los trabajadores tienen derecho al mismo porcentaje de gratificación.

En los regímenes especiales, mostrar las advertencias y condiciones correspondientes.

3. Fecha de ingreso a la empresa

Permitir seleccionar la fecha de ingreso mediante un calendario.

Esta variable permitirá identificar cuántos meses completos ha trabajado el usuario durante el semestre.

4. Fecha de cese (opcional)

Permitir ingresar una fecha de cese para contemplar casos de liquidación de beneficios sociales y gratificación trunca.

Si el trabajador continúa laborando, dejar esta opción vacía.

5. Sueldo mensual bruto

Campo numérico para ingresar la remuneración mensual bruta en soles.

6. ¿Recibes asignación familiar?

Opciones:

Sí.

No.

Si selecciona "Sí", considerar la asignación familiar dentro de la remuneración computable, siempre que corresponda legalmente.

7. ¿Tu empresa está afiliada a EsSalud o EPS?

Opciones:

EsSalud.

EPS.

Esta variable es fundamental para calcular la bonificación extraordinaria:

EsSalud: 9%.

EPS: 6.75%.

El porcentaje debe aplicarse sobre la gratificación que corresponda.

8. ¿Recibes otros conceptos remunerativos?

Permitir seleccionar e ingresar otros conceptos que formen parte de la remuneración computable, según su naturaleza y regularidad.

Por ejemplo:

Comisiones.

Horas extras regulares.

Bonificaciones remunerativas.

Otros conceptos remunerativos.

Incluir una explicación breve para que el usuario entienda qué conceptos se deben considerar.

9. ¿Has tenido periodos de inasistencia o suspensión durante el semestre?

Opciones:

No.

Sí.

Si selecciona "Sí", habilitar campos adicionales para indicar los días o periodos correspondientes.

El simulador deberá distinguir entre ausencias justificadas, injustificadas y periodos de suspensión que legalmente afecten el cálculo.

10. Remuneración variable

Si el usuario recibe comisiones u otros conceptos variables, permitir ingresar los importes percibidos durante los últimos seis meses del periodo de referencia.

El sistema deberá aplicar el criterio legal de regularidad y promedio correspondiente, evitando sumar automáticamente todos los conceptos.

B. Lógica de cálculo

El simulador debe utilizar las reglas laborales peruanas vigentes y contemplar, como mínimo, los siguientes criterios:

La gratificación ordinaria equivale a una remuneración computable por semestre completo en el régimen general.

Si el trabajador no completa el semestre, calcular el beneficio proporcional según los meses calendario completos computables.

Considerar la remuneración computable correspondiente al periodo de referencia legal.

Incorporar la asignación familiar cuando corresponda.

Considerar el promedio de conceptos variables cuando cumplan los requisitos legales.

Aplicar las reglas específicas de los regímenes MYPE y demás regímenes especiales.

Calcular la bonificación extraordinaria del 9% para afiliados a EsSalud o del 6.75% para afiliados a EPS.

Contemplar la gratificación trunca cuando corresponda.

Considerar los periodos no computables y las excepciones establecidas en la normativa.

Importante: no utilizar una fórmula única para todos los trabajadores. El resultado debe depender de las condiciones ingresadas.

Antes de implementar la lógica definitiva, validar las reglas con la Ley 27735, su reglamento, la normativa MYPE y las disposiciones aplicables a cada régimen laboral. No inventar excepciones ni asumir que los regímenes especiales funcionan igual que el régimen general.

C. Resultados del simulador

Al hacer clic en "Calcular mi gratificación", mostrar una pantalla de resultados visualmente atractiva.

Presentar los resultados desglosados:

Remuneración básica.

Asignación familiar.

Promedio de remuneraciones variables, si corresponde.

Remuneración computable.

Meses completos computables.

Gratificación calculada.

Bonificación extraordinaria (EsSalud o EPS).

Total estimado a recibir.

Ejemplo de presentación:

¡Esta sería tu gratificación!

Mostrar el monto total en grande y destacar visualmente el resultado.

Debajo, incorporar una tarjeta de desglose:

Concepto

Importe

Gratificación

S/ X,XXX

Bonificación extraordinaria

S/ XXX

Total estimado

S/ X,XXX

Agregar una explicación sencilla de cómo se obtuvo el resultado.

Incluir:

Botón "Volver a modificar mis datos".

Botón "Compartir resultado".

Botón "Calcular nuevamente".

Incorporar una nota legal indicando que el resultado es referencial y que el cálculo definitivo depende de la información laboral y de las condiciones particulares de cada trabajador.

3. CONTENIDO EDUCATIVO SEO

Después del simulador, desarrollar una guía completa que responda las principales preguntas que los usuarios realizan en Google sobre la gratificación.

La información debe estar organizada mediante encabezados H2 y H3, párrafos concisos, listas, tablas y preguntas frecuentes.

El contenido debe ser original, útil, completo y redactado en español peruano.

SECCIÓN 3: ¿QUÉ ES LA GRATIFICACIÓN?

H2: ¿Qué es la gratificación y por qué se paga en Perú?

Explicar:

Qué es la gratificación.

Cuál es su finalidad.

Quiénes tienen derecho a recibirla.

Qué normativa regula este beneficio.

Diferencias entre gratificación y sueldo.

Diferencias entre gratificación y CTS.

SECCIÓN 4: ¿CUÁNDO SE PAGA LA GRATIFICACIÓN?

H2: ¿Cuándo se paga la gratificación en Perú?

Explicar las dos fechas de pago:

Gratificación de julio: hasta el 15 de julio.

Gratificación de diciembre: hasta el 15 de diciembre.

Incluir una línea de tiempo visual que muestre ambas fechas.

Agregar información sobre:

Qué sucede si la empresa no paga a tiempo.

Qué pasa si el día 15 es feriado o día no laborable.

Qué sucede cuando el trabajador deja de laborar antes de la fecha de pago.

SECCIÓN 5: ¿CÓMO SE CALCULA LA GRATIFICACIÓN?

H2: ¿Cómo calcular la gratificación en Perú?

Explicar la fórmula general:

Gratificación = Remuneración computable × Meses completos trabajados / 6.

Explicar qué se entiende por remuneración computable y qué conceptos deben incluirse.

Desarrollar ejemplos prácticos:

Trabajador que gana S/ 1,500 y trabajó el semestre completo.

Trabajador que gana S/ 2,500 y tiene asignación familiar.

Trabajador que gana S/ 3,000 y solo trabajó tres meses completos.

Trabajador que recibe sueldo fijo más comisiones.

Trabajador afiliado a EPS.

Mostrar los cálculos paso a paso, diferenciando la gratificación de la bonificación extraordinaria.

Aclarar que la fórmula general no sustituye las reglas particulares de cada régimen laboral.

SECCIÓN 6: ¿QUÉ CONCEPTOS SE INCLUYEN EN LA GRATIFICACIÓN?

H2: ¿Qué conceptos se consideran para calcular la gratificación?

Desarrollar una tabla que permita identificar los conceptos computables y no computables.

Incluir:

Sueldo básico.

Asignación familiar.

Comisiones.

Horas extras.

Bonificaciones remunerativas.

Movilidad supeditada a la asistencia.

Alimentación.

Bonificaciones extraordinarias.

Otros conceptos.

Explicar que la inclusión depende de la naturaleza remunerativa, regularidad y condiciones legales de cada concepto.

SECCIÓN 7: GRATIFICACIÓN SEGÚN EL RÉGIMEN LABORAL

H2: ¿Cuánto me corresponde de gratificación según el régimen de mi empresa?

Crear una sección comparativa con tarjetas o una tabla.

Desarrollar:

Régimen general
Explicar el derecho a una remuneración mensual por semestre completo.

Microempresa
Explicar las condiciones del régimen REMYPE y las diferencias en el acceso a gratificaciones, considerando la fecha de inscripción y las condiciones de contratación.

Pequeña empresa
Explicar el beneficio equivalente al 50% de una remuneración por semestre completo, cuando corresponda.

Régimen agrario
Explicar su tratamiento particular y evitar contabilizar dos veces beneficios que puedan estar comprendidos en una remuneración diaria o mensual.

Otros regímenes especiales
Explicar que pueden existir reglas particulares según la actividad y la normativa aplicable.

SECCIÓN 8: GRATIFICACIÓN Y ASIGNACIÓN FAMILIAR

H2: ¿La asignación familiar se incluye en el cálculo de la gratificación?

Explicar:

Qué es la asignación familiar.

Quiénes tienen derecho a recibirla.

Cuánto representa según la remuneración mínima vital vigente.

Cómo se incorpora a la remuneración computable.

Ejemplos de cálculo con y sin asignación familiar.

SECCIÓN 9: GRATIFICACIÓN CON EPS O ESSALUD

H2: ¿Cuánto recibo de bonificación extraordinaria por mi gratificación?

Explicar la diferencia entre ambos sistemas:

EsSalud: bonificación extraordinaria del 9%.

EPS: bonificación extraordinaria del 6.75%.

Incluir una tabla comparativa y ejemplos numéricos.

Aclarar que esta bonificación extraordinaria se calcula sobre la gratificación correspondiente.

SECCIÓN 10: CASOS PARTICULARES

H2: Casos especiales sobre el pago de la gratificación.

Desarrollar subsecciones:

¿Qué pasa si empecé a trabajar a mitad de semestre?

¿Qué pasa si renuncio antes de julio o diciembre?

¿Qué pasa si me despiden antes del pago?

¿Me corresponde gratificación si estoy con descanso médico?

¿Me corresponde gratificación si estoy de licencia por maternidad?

¿Me corresponde gratificación si trabajo a tiempo parcial?

¿Me corresponde gratificación si estoy contratado a plazo fijo?

¿Me corresponde gratificación si estoy en periodo de prueba?

¿Me corresponde gratificación si estoy en suspensión perfecta?

¿Me corresponde gratificación si trabajo por recibos por honorarios?

¿Me corresponde gratificación si estoy en planilla de una microempresa?

¿Me corresponde gratificación si trabajo en una pequeña empresa?

Cada respuesta debe ser clara, concreta y jurídicamente validada.

SECCIÓN 11: DIFERENCIAS ENTRE GRATIFICACIÓN, CTS Y UTILIDADES

H2: ¿Cuál es la diferencia entre gratificación, CTS y utilidades?

Crear una tabla comparativa que explique:

Qué es cada beneficio.

Cuándo se paga.

Quiénes tienen derecho.

Cómo se calcula.

Cuál es su finalidad.

SECCIÓN 12: PREGUNTAS FRECUENTES (FAQ)

H2: Preguntas frecuentes sobre la gratificación en Perú.

Incluir preguntas como:

¿Cuánto es la gratificación por un sueldo mínimo?

¿La gratificación equivale a un sueldo completo?

¿La gratificación está afecta a descuentos?

¿Se descuenta AFP u ONP de la gratificación?

¿La gratificación paga impuesto a la renta?

¿La gratificación incluye asignación familiar?

¿La gratificación incluye comisiones?

¿Cuándo se deposita la gratificación de julio?

¿Cuándo se deposita la gratificación de diciembre?

¿Qué pasa si mi empleador no me paga la gratificación?

¿Cómo calculo mi gratificación si ingresé a trabajar en marzo?

¿Me corresponde gratificación si trabajo medio tiempo?

¿Los trabajadores de una microempresa reciben gratificación?

¿Los trabajadores de una pequeña empresa reciben gratificación?

¿Cómo se calcula la gratificación trunca?

¿La gratificación se calcula sobre el sueldo bruto o neto?

¿Qué pasa si tengo sueldo variable?

¿Qué es la bonificación extraordinaria?

Las respuestas deben ser breves, directas y completas, orientadas a responder la intención de búsqueda.

4. SECCIÓN DE CONVERSIÓN PARA PRESTAMYPE

Una vez que el usuario haya encontrado respuesta a sus dudas y utilizado el simulador, incorporar una sección comercial que conecte de manera natural con Prestamype.

Propuesta de titular:

"¿Ya sabes cuánto recibirás? Haz que tu dinero siga creciendo."

Texto:

"Tu gratificación puede ser una oportunidad para alcanzar nuevas metas financieras. En Prestamype encontrarás alternativas de inversión para rentabilizar tu dinero."

Incluir un CTA que dirija al simulador de la landing de inversión factoring de Prestamype

5. REQUERIMIENTOS SEO

La landing debe desarrollarse bajo una estrategia SEO orientada a captar tráfico orgánico de búsquedas informativas relacionadas con la gratificación en Perú.

Keyword principal:

gratificación

Keywords secundarias:

qué es la gratificación

cuándo se paga la gratificación

cómo calcular la gratificación

cálculo de gratificación

simulador de gratificación

cuánto me toca de gratificación

gratificación julio

gratificación diciembre

gratificación Perú

gratificación con asignación familiar

gratificación con EPS

gratificación con EsSalud

gratificación trunca

gratificación pequeña empresa

gratificación microempresa

bonificación extraordinaria

Utilizar variaciones semánticas y preguntas de búsqueda de manera natural.

Estructura SEO:

Un único H1.

H2 y H3 organizados jerárquicamente.

6. REQUERIMIENTOS TÉCNICOS Y FUNCIONALES

El simulador debe funcionar realmente, no ser solamente una representación visual.

Todos los campos deben tener validaciones.

Los resultados deben actualizarse según las variables ingresadas.

Utilizar soles peruanos (S/).

Incorporar tooltips o explicaciones en los campos que puedan generar confusión.

Permitir reiniciar el simulador.

Permitir compartir los resultados.

No solicitar datos personales.

No exigir registro para utilizar el simulador.

No inventar datos legales ni fórmulas.

Separar la lógica de cálculo de la interfaz visual para facilitar futuras actualizaciones normativas.

Incorporar una fecha de última actualización del contenido.

Dejar preparada la estructura para actualizar anualmente la información, por ejemplo, la RMV y los porcentajes o condiciones legales que correspondan.

7. EXPERIENCIA DE USUARIO Y DISEÑO FINAL

La experiencia debe ser muy intuitiva.

Quiero que el usuario pueda llegar desde Google, encontrar rápidamente la respuesta que busca, utilizar el simulador y continuar leyendo otros temas relacionados.

Incluir:

Menú de navegación con anclas a las principales secciones.

Botón flotante o acceso rápido al simulador en dispositivos móviles.

Índice de contenidos.

Preguntas frecuentes desplegables.

Tablas comparativas adaptables a móviles.

Tarjetas visuales para explicar conceptos.

Botones CTA visibles, pero sin saturar la página.

IMPORTANTE: No desarrollar una landing genérica de marketing. El resultado debe sentirse como una herramienta financiera y educativa de referencia sobre la gratificación en Perú, con una profundidad de contenido suficiente para responder las dudas de los usuarios y competir por posicionamiento orgánico en Google.

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/5cfc3756-8e1a-4455-8586-e1d57fb15bf2).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
