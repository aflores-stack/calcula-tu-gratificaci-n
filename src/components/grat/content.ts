import { LEGAL_CONFIG } from "@/lib/gratificacion/config";
const rmv = LEGAL_CONFIG.rmv.toLocaleString("es-PE");
const minBono = (LEGAL_CONFIG.rmv * 0.09).toFixed(2);
const minTotal = (LEGAL_CONFIG.rmv * 1.09).toLocaleString("es-PE", { minimumFractionDigits: 2 });

export const FAQS: [string, string][] = [
  ["¿Cuánto es la gratificación por un sueldo mínimo?", `Con la RMV de S/ ${rmv} y semestre completo en el régimen general, la gratificación es S/ ${rmv} más S/ ${minBono} de bonificación extraordinaria (EsSalud 9%): S/ ${minTotal} en total.`],
  ["¿La gratificación equivale a un sueldo completo?", "Sí, en el régimen general equivale a una remuneración computable completa si laboraste los seis meses del semestre. Si trabajaste menos, recibes la parte proporcional; en la pequeña empresa es media remuneración."],
  ["¿La gratificación está afecta a descuentos?", "La gratificación de julio y diciembre no está afecta a aportes de AFP, ONP ni EsSalud (Ley 30334). Sí está afecta al impuesto a la renta de quinta categoría y a embargos o descuentos judiciales, como alimentos."],
  ["¿Se descuenta AFP u ONP de la gratificación?", "No. Las gratificaciones de julio y diciembre están inafectas a aportes previsionales, por lo que no se descuenta AFP ni ONP."],
  ["¿La gratificación paga impuesto a la renta?", "Sí. Forma parte de tu renta de quinta categoría anual; si tus ingresos superan 7 UIT al año, tu empleador puede retener impuesto. La bonificación extraordinaria también está afecta."],
  ["¿La gratificación incluye asignación familiar?", "Sí. La asignación familiar (10% de la RMV) es remuneración computable y se suma a tu sueldo para calcular la gratificación."],
  ["¿La gratificación incluye comisiones?", "Sí, si son regulares: las recibiste en al menos tres meses del semestre. En ese caso se suman y se dividen entre seis para obtener el promedio."],
  ["¿Cuándo se deposita la gratificación de julio?", "Tu empleador debe pagarla a más tardar el 15 de julio. Puede adelantarla, pero no pagarla después."],
  ["¿Cuándo se deposita la gratificación de diciembre?", "A más tardar el 15 de diciembre. Corresponde al semestre de julio a diciembre."],
  ["¿Qué pasa si mi empleador no me paga la gratificación?", "Es una infracción laboral. Puedes reclamar a tu empleador por escrito y, si no paga, presentar una denuncia ante SUNAFIL o demandar el pago con intereses legales."],
  ["¿Cómo calculo mi gratificación si ingresé a trabajar en marzo?", "Si ingresaste el 1 de marzo, computas 4 meses (marzo a junio): sueldo ÷ 6 × 4. Si ingresaste después del día 1, marzo no cuenta y serían 3 meses."],
  ["¿Me corresponde gratificación si trabajo medio tiempo?", "Sí. Los trabajadores a tiempo parcial tienen derecho a gratificación, calculada sobre la remuneración que perciben."],
  ["¿Los trabajadores de una microempresa reciben gratificación?", "No, si la microempresa está inscrita en REMYPE y fuiste contratado después de su inscripción. Si trabajabas antes de la inscripción, conservas tus beneficios del régimen general."],
  ["¿Los trabajadores de una pequeña empresa reciben gratificación?", "Sí, equivalente a media remuneración por cada semestre completo, más la bonificación extraordinaria."],
  ["¿Cómo se calcula la gratificación trunca?", "Si cesas antes del pago y tienes al menos un mes completo en el semestre: remuneración computable ÷ 6 × meses completos. Se paga en tu liquidación con su bonificación extraordinaria."],
  ["¿La gratificación se calcula sobre el sueldo bruto o neto?", "Sobre la remuneración bruta computable, es decir, antes de cualquier descuento."],
  ["¿Qué pasa si tengo sueldo variable?", "Si los conceptos variables fueron regulares (al menos tres meses del semestre), se promedian (suma ÷ 6) y se suman a tu remuneración computable."],
  ["¿Qué es la bonificación extraordinaria?", "Es un monto adicional equivalente al aporte que el empleador haría a la salud por tu gratificación: 9% si estás en EsSalud o 6.75% si tienes EPS (Ley 30334)."],
];

export const CASOS: [string, string][] = [
  ["¿Qué pasa si empecé a trabajar a mitad de semestre?", "Recibes una gratificación proporcional a los meses calendario completos laborados. El mes de ingreso solo cuenta si empezaste el día 1."],
  ["¿Qué pasa si renuncio antes de julio o diciembre?", "Te corresponde gratificación trunca por los meses completos del semestre, siempre que tengas al menos uno. Se paga en tu liquidación de beneficios sociales."],
  ["¿Qué pasa si me despiden antes del pago?", "Igual que en la renuncia: recibes la gratificación trunca proporcional, sin importar el motivo del cese, junto con tu liquidación."],
  ["¿Me corresponde gratificación si estoy con descanso médico?", "Sí. Los días de descanso médico o en los que percibes subsidio de EsSalud se consideran tiempo efectivamente laborado para la gratificación."],
  ["¿Me corresponde gratificación si estoy de licencia por maternidad?", "Sí. El descanso pre y postnatal es subsidiado y se computa como tiempo laborado: tu gratificación no se reduce."],
  ["¿Me corresponde gratificación si trabajo a tiempo parcial?", "Sí. La Ley 27735 no exige una jornada mínima; se calcula sobre tu remuneración a tiempo parcial."],
  ["¿Me corresponde gratificación si estoy contratado a plazo fijo?", "Sí. Los contratos sujetos a modalidad tienen los mismos derechos que los indeterminados, incluida la gratificación."],
  ["¿Me corresponde gratificación si estoy en periodo de prueba?", "Sí. El periodo de prueba forma parte de tu relación laboral y se computa normalmente."],
  ["¿Me corresponde gratificación si estoy en suspensión perfecta?", "Los días de suspensión perfecta (sin labor ni pago, como licencias sin goce) no se computan y reducen proporcionalmente tu gratificación."],
  ["¿Me corresponde gratificación si trabajo por recibos por honorarios?", "No. La gratificación es un derecho de trabajadores en planilla. Si en la práctica cumples horario, recibes órdenes y un pago fijo, podrías reclamar el reconocimiento de tu vínculo laboral."],
  ["¿Me corresponde gratificación si estoy en planilla de una microempresa?", "Si la empresa está en REMYPE como microempresa y entraste luego de su inscripción, no tienes derecho legal a gratificación. Si ingresaste antes, sí."],
  ["¿Me corresponde gratificación si trabajo en una pequeña empresa?", "Sí: media remuneración por semestre completo (o la parte proporcional), más la bonificación extraordinaria."],
];
