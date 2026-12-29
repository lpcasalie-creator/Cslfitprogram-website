# Genera programacion-pretemporada.html (programación 4 semanas + escalas + ficha de evaluación)
import html
W=[
("Semana 1 · 11 al 16 de enero","Evaluación y técnica","Cada clase incluye un test distinto. El alumno hace los que coincidan con los días que viene y los anota en su ficha. Si el trineo aún no llegó, se reemplaza por farmers carry pesado.",[
("Lun 11 · 18:30","Engine","Postura de carrera, cadencia y ritmo de 1 km.","<b>Test: 1 km de carrera</b> (registrar).<br>6' de trote suave.<br>4 × 400 m a ritmo del test + 10 s/km, descanso 1'.","Inicial: 1 km trote/caminata sin objetivo de tiempo, 3 × 400 m."),
("Mar 12 · 13:15","Estaciones","SkiErg (bisagra y brazos) y wall ball (sentadilla profunda, objetivo de altura).","<b>Test: 1.000 m SkiErg</b> (registrar).<br>8' de descanso activo.<br>3 rondas a calidad: 20 wall balls + 20 sandbag lunges + 250 m SkiErg.","Balón más liviano; lunges sin bolsa."),
("Mié 13 · 18:30","Carrera comprometida","Remo: secuencia piernas, tronco, brazos; damper 5–6.","<b>Test: 1.000 m remo</b> (registrar).<br>8' de descanso activo.<br>3 rondas: 400 m carrera + 15 burpee broad jumps + 400 m carrera.","Burpee con paso atrás y salto corto."),
("Vie 15 · 13:15","Fuerza híbrida","Bisagra de cadera y farmers carry (agarre, postura, paso corto).","A. Peso muerto 5 × 5 a RPE 7.<br>B. <b>Test: 100 wall balls por tiempo</b> (límite 8').","60 wall balls o balón liviano."),
("Sáb 16 · 12:00","Simulación en pareja","Sled push y pull: postura, brazos, cuerda mano sobre mano.","<b>Test individual: 12 m de sled push</b> con tiempo.<br>Mini Hybrid en pareja (límite 30'): 4 × (400 m de carrera juntos + estación repartida): 500 m SkiErg / 40 m sled push / 500 m remo / 40 wall balls.","Carga Inicial en el trineo; tramos de carrera a la sombra."),
]),
("Semana 2 · 18 al 23 de enero","Base aeróbica","Volumen moderado, intensidad controlada (RPE 6–7). El objetivo es aprender a sostener el ritmo.",[
("Lun 18 · 18:30","Engine","Ritmo constante: cada repetición al mismo tiempo.","6 × 600 m a ritmo del test de 1 km + 15 s/km, descanso 1:30.<br>1.000 m SkiErg suave.","4 × 600 m."),
("Mar 19 · 13:15","Estaciones","Transición entre estaciones sin pausa larga.","EMOM 24' (4 vueltas de 6 minutos):<br>1) 12 wall balls · 2) 15 m sled push · 3) 12 sandbag lunges · 4) 12 cal SkiErg · 5) 8 burpee broad jumps · 6) descanso.","Bajar repeticiones para terminar cada minuto con 15'' de descanso."),
("Mié 20 · 18:30","Carrera comprometida","Salir del remo y correr al mismo ritmo.","4 rondas, descanso 2':<br>500 m carrera + 500 m remo + 20 wall balls.","3 rondas."),
("Vie 22 · 13:15","Fuerza híbrida","Front squat: codos altos, tronco vertical.","A. Front squat 5 × 5 a RPE 7.<br>B. 3 rondas cada 4': 40 m farmers carry + 20 m sandbag lunges + 10 peso muerto liviano.","Kettlebells más livianas; lunges sin bolsa."),
("Sáb 23 · 12:00","Simulación en pareja","Relevos: entregar el turno sin perder tiempo.","Relevo en pareja (8 vueltas): A corre 400 m mientras B hace la estación; luego cambian.<br>Estaciones en rotación: SkiErg, wall balls, sandbag lunges, remo.","Tramos de 200 m."),
]),
("Semana 3 · 25 al 30 de enero","Volumen","La semana más exigente del bloque. Se introduce el ritmo de carrera objetivo y la transición (roxzone).",[
("Lun 25 · 18:30","Engine","Ritmo de carrera objetivo (el que el alumno quiere sostener en la prueba).","5 × 1 km a ritmo de carrera objetivo, descanso 2'.","4 × 800 m."),
("Mar 26 · 13:15","Estaciones","Sled pull: cuerda mano sobre mano y empuje de piernas.","AMRAP 20':<br>250 m SkiErg + 2 × 12 m sled pull + 15 wall balls + 10 burpee broad jumps.","Carga Inicial; 10 wall balls."),
("Mié 27 · 18:30","Carrera comprometida","Roxzone: entrar y salir de la estación de forma ordenada.","4 rondas (límite 40'):<br>1 km carrera + estación: 1) 500 m SkiErg · 2) 2 × 12 m sled push · 3) 500 m remo · 4) 40 wall balls.","600 m de carrera; estaciones a la mitad."),
("Vie 29 · 13:15","Fuerza híbrida","Peso muerto con carga más alta, técnica intacta.","A. Peso muerto 4 × 6 a RPE 7–8.<br>B. 4 rondas cada 5': 50 m farmers carry + 20 sandbag lunges + 10 burpee broad jumps.","3 rondas."),
("Sáb 30 · 12:00","Simulación en pareja","Repartir el trabajo según las fortalezas de cada uno.","Half Sim en pareja (límite 45'): 8 × 500 m de carrera juntos, cada uno seguido de una estación repartida:<br>500 m SkiErg · 25 m sled push · 25 m sled pull · 40 m burpee broad jumps · 500 m remo · 100 m farmers carry · 50 m sandbag lunges · 50 wall balls.","Carrera de 300 m; cargas Inicial."),
]),
("Semana 4 · 1 al 6 de febrero","Descarga y control","Bajar el volumen cerca de un 30 % y medir sensaciones. Cierra con un Sim Day abierto, ideal para quienes hacen sus clases de prueba.",[
("Lun 1 · 18:30","Engine","Comparar el ritmo con el test de la semana 1.","3 × 1 km a ritmo del test, descanso 3'. Anotar tiempos y sensación (RPE).","2 × 1 km."),
("Mar 2 · 13:15","Estaciones","Transiciones y eficiencia en cada estación.","EMOM 16' liviano (4 vueltas): 10 wall balls · 12 m sled push · 10 sandbag lunges · 10 cal SkiErg.","Cargas Inicial."),
("Mié 3 · 18:30","Carrera comprometida","Correr suelto después de la estación.","3 rondas, descanso 2': 800 m carrera + 25 wall balls + 2 × 12 m sled push.","2 rondas, 500 m de carrera."),
("Vie 5 · 13:15","Fuerza híbrida","Calidad de movimiento y movilidad.","A. Front squat 3 × 5 a RPE 7.<br>B. AMRAP 10' liviano: 10 peso muerto + 20 m farmers carry + 10 burpee broad jumps.<br>10' de movilidad guiada.","Cargas livianas."),
("Sáb 6 · 12:00","Sim Day de pretemporada","Explicar el formato y las reglas antes de partir.","Mini carrera individual o en doubles, con tiempo y ranking:<br>4 × (500 m de carrera + estación): 500 m SkiErg · 2 × 12 m sled push · 500 m remo · 30 wall balls.","Abierto a socios en clase de prueba; división Inicial."),
]),
]
ESC=[("Sled push (incluye trineo)","M 90 kg · F 60 kg","M 152 kg · F 102 kg","M 202 kg · F 152 kg"),
("Sled pull (incluye trineo)","M 60 kg · F 45 kg","M 103 kg · F 78 kg","M 153 kg · F 103 kg"),
("Farmers carry","M 2 × 16 kg · F 2 × 12 kg","M 2 × 24 kg · F 2 × 16 kg","M 2 × 32 kg · F 2 × 24 kg"),
("Sandbag lunges","M 10 kg · F 5 kg","M 20 kg · F 10 kg","M 30 kg · F 20 kg"),
("Wall balls","M 4 kg a 3 m · F 3 kg a 2,7 m","M 6 kg a 3 m · F 4 kg a 2,7 m","M 9 kg a 3 m · F 6 kg a 2,7 m")]
PARQ=["¿Algún médico le ha dicho que tiene un problema cardíaco y que solo debe hacer actividad física indicada por un médico?",
"¿Siente dolor en el pecho cuando hace actividad física?","En el último mes, ¿ha tenido dolor en el pecho estando en reposo?",
"¿Pierde el equilibrio por mareos o ha perdido el conocimiento alguna vez?","¿Tiene algún problema en huesos o articulaciones que podría empeorar con la actividad física?",
"¿Toma actualmente medicamentos para la presión arterial o el corazón?","¿Conoce alguna otra razón por la que no debería hacer actividad física?"]
e=lambda t:t
out=['''<!DOCTYPE html><html lang="es"><head><meta charset="utf-8"><title>Hybrid EIM · Pretemporada</title>
<link href="https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Barlow:wght@400;500;600;700&family=Barlow+Condensed:wght@600;700;800&display=swap" rel="stylesheet">
<style>
@page{size:A4;margin:0}*{margin:0;padding:0;box-sizing:border-box}
body{font-family:'Barlow',sans-serif;color:#0B1F4B;font-size:8.6pt;line-height:1.35}
.pg{width:210mm;height:297mm;padding:16mm 13mm 14mm;position:relative;page-break-after:always;overflow:hidden;
background:linear-gradient(#0038B8,#0038B8) 0 6mm/100% 2.2mm no-repeat,linear-gradient(#0038B8,#0038B8) 0 9.6mm/100% 1mm no-repeat,#fff}
.k{font-family:'Barlow Condensed';font-weight:800;letter-spacing:2.5px;text-transform:uppercase;color:#0038B8;font-size:8.5pt}
h1{font-family:'Bebas Neue';font-weight:400;font-size:40pt;line-height:.95;margin:1mm 0 2mm}
h1 span,h2 span{color:#0038B8}
h2{font-family:'Bebas Neue';font-weight:400;font-size:21pt;line-height:1;margin:0 0 1mm}
.lead{color:#4A5878;font-size:9pt;margin-bottom:3mm;max-width:175mm}
table{width:100%;border-collapse:collapse;margin:1.5mm 0 3mm}
th{background:#0038B8;color:#fff;font-family:'Barlow Condensed';font-weight:700;letter-spacing:1px;text-transform:uppercase;font-size:7.6pt;text-align:left;padding:1.6mm 2mm}
td{border-bottom:.3mm solid #D9E1EF;padding:1.7mm 2mm;vertical-align:top}
td.d{font-family:'Barlow Condensed';font-weight:800;font-size:9.2pt;white-space:nowrap;width:24mm}
td.d small{display:block;color:#0038B8;font-weight:700;letter-spacing:.5px;text-transform:uppercase;font-size:7.3pt}
td.t{width:37mm;color:#4A5878}td.s{width:33mm;color:#4A5878;font-size:7.8pt}
.wk{display:flex;justify-content:space-between;align-items:baseline;margin-top:2mm}
.box{border:.5mm solid #0038B8;padding:2.5mm 3mm;margin:2mm 0 3mm}
.foot{position:absolute;left:13mm;right:13mm;bottom:7mm;display:flex;justify-content:space-between;font-family:'Barlow Condensed';font-weight:700;letter-spacing:1.5px;text-transform:uppercase;font-size:7pt;color:#6B7894}
.grid{display:grid;grid-template-columns:repeat(4,1fr);gap:2mm;margin:2mm 0 3mm}
.grid div{background:#EEF3FC;padding:2.2mm}
.grid b{display:block;font-family:'Barlow Condensed';font-weight:800;text-transform:uppercase;font-size:9pt}
.line{border-bottom:.3mm solid #9AA6C0;height:7mm}
.f td{height:8.5mm;vertical-align:middle}
.chk{display:inline-block;width:3.2mm;height:3.2mm;border:.3mm solid #0B1F4B;margin:0 1mm -0.5mm 3mm}
</style></head><body>''']
# Page 1: resumen + semana 1
def week(w):
    t,n,d,ss=w
    r=f'<div class="wk"><h2>{t} · <span>{n}</span></h2></div><div class="lead" style="margin-bottom:1mm">{d}</div><table><tr><th>Clase</th><th>Técnica (10–20\')</th><th>Bloque principal (20–50\')</th><th>Escala</th></tr>'
    for day,typ,tec,main,esc in ss:
        r+=f'<tr><td class="d">{day}<small>{typ}</small></td><td class="t">{tec}</td><td>{main}</td><td class="s">{esc}</td></tr>'
    return r+'</table>'
foot=lambda n:f'<div class="foot"><span>Hybrid EIM · Pretemporada de verano 2027 · Luis Casali · Coach HYROX Level 1</span><span>{n}</span></div>'
out.append('<section class="pg"><div class="k">Hybrid EIM · Programación</div><h1>Pretemporada <span>de verano</span></h1>')
out.append('<div class="lead">Del 11 de enero al 6 de febrero de 2027 · 5 clases por semana · 20 sesiones. Enero tiene asistencia irregular por vacaciones, así que cada clase funciona sola y no depende de la anterior. Desde el 2 de marzo parte el primer ciclo formal de 8 semanas.</div>')
out.append('''<div class="grid"><div><b>0–10' · Entrada en calor</b>Trote suave, movilidad y activación de los patrones del día.</div><div><b>10–20' · Técnica</b>Una estación o habilidad por clase.</div><div><b>20–50' · Principal</b>El estímulo del día, con tres niveles de escala.</div><div><b>50–60' · Cierre</b>Vuelta a la calma, movilidad y registro de resultados.</div></div>''')
out.append('<table><tr><th>Día</th><th>Tipo de clase</th><th>Estímulo</th></tr><tr><td class="d">Lun 18:30</td><td><b>Engine</b></td><td>Carrera y ergómetros a ritmo umbral.</td></tr><tr><td class="d">Mar 13:15</td><td><b>Estaciones</b></td><td>Fuerza-resistencia y técnica de estaciones. Bajo techo por el calor de mediodía.</td></tr><tr><td class="d">Mié 18:30</td><td><b>Carrera comprometida</b></td><td>Correr cansado: carrera combinada con estaciones.</td></tr><tr><td class="d">Vie 13:15</td><td><b>Fuerza híbrida</b></td><td>Fuerza base (peso muerto, front squat, carries) y metcon corto.</td></tr><tr><td class="d">Sáb 12:00</td><td><b>Simulación en pareja</b></td><td>Doubles, relevos y simulaciones parciales. Clase social, ideal para clases de prueba.</td></tr></table>')
out.append('<div class="box" style="font-size:8.3pt">Quien va al bloque <b>lunes y miércoles</b> trabaja motor y carrera; quien va a <b>martes y viernes</b>, estaciones y fuerza. El <b>sábado</b> junta todo. Calor: en las clases de 13:15 y 12:00 los tramos de carrera van por la sombra, más cortos y con hidratación entre rondas.</div>')
out.append(week(W[0])+foot(1)+'</section>')
out.append('<section class="pg">'+week(W[1])+week(W[2])+foot(2)+'</section>')
out.append('<section class="pg">'+week(W[3]))
out.append('<h2 style="margin-top:4mm">Niveles de <span>escala</span></h2><div class="lead" style="margin-bottom:1mm">Open y Pro según las cargas oficiales HYROX. Confirmar con el rulebook de la temporada vigente antes de imprimir para el box.</div><table><tr><th>Estación</th><th>Inicial</th><th>Open</th><th>Pro</th></tr>'+''.join(f'<tr><td><b>{a}</b></td><td>{b}</td><td>{c}</td><td>{d}</td></tr>' for a,b,c,d in ESC)+'</table>')
out.append('<div class="box" style="font-size:8.3pt"><b>Clases de prueba:</b> cada interesado tiene 3 clases gratis. En la primera completa la ficha de evaluación y el PAR-Q, y hace el test del día. En la tercera, el coach le recomienda un plan (Hybrid, plan conjunto o suma Hybrid) y lo registra en la planilla de seguimiento.</div>'+foot(3)+'</section>')
# Ficha
out.append('<section class="pg"><div class="k">Hybrid EIM · Ficha de evaluación de entrada</div><h1 style="font-size:32pt">Ficha <span>del atleta</span></h1>')
out.append('<table class="f"><tr><th colspan="4">Datos</th></tr><tr><td style="width:25%">Nombre</td><td colspan="3"></td></tr><tr><td>N° de socio</td><td style="width:25%"></td><td style="width:20%">Edad</td><td></td></tr><tr><td>WhatsApp</td><td></td><td>Fecha de ingreso</td><td></td></tr><tr><td>Experiencia</td><td colspan="3">Ninguna<span class="chk"></span> &nbsp; CrossTrain/CrossFit<span class="chk"></span> &nbsp; Running<span class="chk"></span> &nbsp; Ya corrió HYROX<span class="chk"></span></td></tr><tr><td>Objetivo</td><td colspan="3"></td></tr><tr><td>Carrera objetivo y fecha</td><td colspan="3"></td></tr><tr><td>Lesiones o molestias</td><td colspan="3"></td></tr></table>')
out.append('<table><tr><th>PAR-Q · Responda sí o no</th><th style="width:12mm;text-align:center">Sí</th><th style="width:12mm;text-align:center">No</th></tr>'+''.join(f'<tr><td>{i+1}. {q}</td><td style="text-align:center"><span class="chk" style="margin:0"></span></td><td style="text-align:center"><span class="chk" style="margin:0"></span></td></tr>' for i,q in enumerate(PARQ))+'</table><div class="lead" style="font-size:7.8pt">Si responde "sí" a alguna pregunta, debe consultar a su médico antes de comenzar o de aumentar su actividad física.</div>')
out.append('<table class="f"><tr><th>Benchmark</th><th style="width:28%">Entrada (semana 1)</th><th style="width:28%">Control (fin de febrero)</th></tr>'+''.join(f'<tr><td><b>{b}</b></td><td></td><td></td></tr>' for b in ["1 km de carrera","1.000 m SkiErg","1.000 m remo","100 wall balls (límite 8')","12 m de sled push","Nivel asignado (Inicial / Open / Pro)"])+'</table>')
out.append('<table class="f" style="margin-top:3mm"><tr><td style="width:50%">Firma del atleta</td><td>Firma del coach</td></tr></table>'+foot(4)+'</section></body></html>')
open('/home/user/Cslfitprogram-website/hyrox-eim/programacion/programacion-pretemporada.html','w').write(''.join(out))
