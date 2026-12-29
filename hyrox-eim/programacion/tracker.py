from openpyxl import Workbook
from openpyxl.styles import Font,PatternFill,Alignment,Border,Side
from openpyxl.worksheet.datavalidation import DataValidation
from openpyxl.formatting.rule import FormulaRule
wb=Workbook();ws=wb.active;ws.title='Seguimiento'
B='0038B8';N='0B1F4B'
hdr=['Nombre','N° socio','WhatsApp','¿Cómo llegó?','Clase 1','Clase 2','Clase 3','Ficha y PAR-Q','Nivel','¿Se inscribió?','Plan','Fecha inscripción','Observaciones']
w=[26,11,15,16,12,12,12,13,11,13,16,15,34]
ws['A1']='Hybrid EIM · Seguimiento de clases de prueba (3 gratis por persona)';ws['A1'].font=Font(bold=True,size=14,color=N)
ws['A2']='Fechas en formato dd-mm-aaaa. Las columnas con lista desplegable aceptan solo esas opciones.';ws['A2'].font=Font(italic=True,color='6B7894')
th=Side(style='thin',color='D9E1EF')
for i,(h,wd) in enumerate(zip(hdr,w),1):
    c=ws.cell(row=4,column=i,value=h);c.font=Font(bold=True,color='FFFFFF');c.fill=PatternFill('solid',fgColor=B);c.alignment=Alignment(horizontal='center',vertical='center',wrap_text=True)
    ws.column_dimensions[c.column_letter].width=wd
ws.row_dimensions[4].height=30
R=204
for r in range(5,R+1):
    for col in range(1,14):
        c=ws.cell(row=r,column=col);c.border=Border(bottom=th)
        if col in (5,6,7,12): c.number_format='DD-MM-YYYY'
def dv(lst,rng):
    d=DataValidation(type='list',formula1='"'+lst+'"',allow_blank=True);ws.add_data_validation(d);d.add(rng)
dv('Stand sled,Instagram,WhatsApp,Socio CrossTrain,Recomendación,Otro',f'D5:D{R}')
dv('Sí,No',f'H5:H{R}');dv('Inicial,Open,Pro',f'I5:I{R}');dv('Sí,No,Pendiente',f'J5:J{R}')
dv('Hybrid 9 UF,Plan conjunto 20 UF,Suma Hybrid +5 UF',f'K5:K{R}')
ws.conditional_formatting.add(f'A5:M{R}',FormulaRule(formula=['$J5="Sí"'],fill=PatternFill('solid',fgColor='DCE6FA')))
ws.conditional_formatting.add(f'A5:M{R}',FormulaRule(formula=['AND($G5<>"",$J5<>"Sí")'],fill=PatternFill('solid',fgColor='FFF1CC')))
ws.freeze_panes='B5';ws.auto_filter.ref=f'A4:M{R}'
s=wb.create_sheet('Resumen');s.column_dimensions['A'].width=40;s.column_dimensions['B'].width=14
s['A1']='Hybrid EIM · Resumen';s['A1'].font=Font(bold=True,size=14,color=N)
rows=[('Personas registradas',f'=COUNTA(Seguimiento!A5:A{R})',None),
('Hicieron la clase 1',f'=COUNT(Seguimiento!E5:E{R})',None),
('Hicieron la clase 2',f'=COUNT(Seguimiento!F5:F{R})',None),
('Completaron las 3 clases',f'=COUNT(Seguimiento!G5:G{R})',None),
('Inscritos',f'=COUNTIF(Seguimiento!J5:J{R},"Sí")',None),
('Conversión (inscritos / registrados)','=IFERROR(B7/B3,0)','0%'),
('Conversión (inscritos / completaron 3 clases)','=IFERROR(B7/B6,0)','0%'),
('Plan Hybrid 9 UF',f'=COUNTIF(Seguimiento!K5:K{R},"Hybrid 9 UF")',None),
('Plan conjunto 20 UF',f'=COUNTIF(Seguimiento!K5:K{R},"Plan conjunto 20 UF")',None),
('Suma Hybrid +5 UF',f'=COUNTIF(Seguimiento!K5:K{R},"Suma Hybrid +5 UF")',None),
('Ingreso anual para la rama (UF)','=B10*9+B11*5+B12*5','0.0'),
('Meta pago coach $25.000 (UF/año)',144.6,'0.0'),
('Cobertura de la meta','=IFERROR(B13/B14,0)','0%'),
('Pendientes de seguimiento (3 clases, sin inscribirse)',f'=COUNTIFS(Seguimiento!G5:G{R},"<>",Seguimiento!J5:J{R},"<>Sí")',None)]
for i,(a,f,fmt) in enumerate(rows,3):
    s.cell(row=i,column=1,value=a);c=s.cell(row=i,column=2,value=f);c.font=Font(bold=True,color=B)
    if fmt:c.number_format=fmt
s['A18']='Plan conjunto y suma Hybrid aportan 5 UF a la rama: los otros 15 UF son de CrossTrain. Meta: 240 clases al año × $25.000 a UF $41.500.'
s['A18'].font=Font(italic=True,color='6B7894')
wb.save('Seguimiento-Clases-Prueba-Hybrid-EIM.xlsx')
