(() => {
    const topics = {
        1: {
            title: 'Interés simple',
            concept: 'El interés simple se calcula siempre sobre el capital inicial; los intereses no se agregan al capital para generar nuevos intereses. La tasa i es anual y el tiempo n puede ingresarse en años o meses; la calculadora convierte los meses a años.',
            variables: [['C', 'Capital inicial invertido o prestado.'], ['i', 'Tasa simple anual.'], ['n', 'Tiempo expresado en años o meses.'], ['I', 'Interés total generado.'], ['M', 'Monto acumulado al final de la operación.']],
            image: 'formula_interes.jpg',
            imageAlt: 'Ilustración del crecimiento de un capital y sus intereses',
            imageCaption: 'El interés simple depende del capital inicial y del tiempo transcurrido.',
            formulas: ['I = C * i * n', 'M = C(1 + i * n)', 'C = M / (1 + i * n)', 'i = I / (C * n)'],
             examples: [
                {
                    title: 'Ejemplo 1: Préstamo de 8 meses',
                    data: 'C = $1.000; i = 12% anual (0,12); n = 8 meses = 8/12 = 2/3 año.',
                    plan: 'I = C · i · n = 1.000 · 0,12 · (2/3) = $80; M = C + I = 1.000 + 80.',
                    result: 'Interés simple I = $80; Monto al vencimiento M = $1.080.'
                },
                {
                    title: 'Ejemplo 2: Práctica de inversión a 5 meses',
                    data: 'C = $2.400; i = 9% anual simple (0,09); n = 5 meses = 5/12 año.',
                    plan: 'I = 2.400 · 0,09 · (5/12) = $90; M = 2.400 + 90.',
                    result: 'Ganancia en intereses I = $90; Monto al vencimiento M = $2.490.'
                },
                {
                    title: 'Ejemplo 3: Comparación Interés Simple vs. Compuesto',
                    data: 'C = $1.000; i = 10% anual (0,10); plazo n = 3 años.',
                    plan: 'Régimen simple: M = 1.000(1 + 0,10 · 3) = $1.300. Régimen compuesto: M = 1.000(1 + 0,10)^3 = $1.331.',
                    result: 'Monto simple M = $1.300 frente a Monto compuesto M = $1.331 (diferencia de $31).'
                },
                {
                    title: 'Ejemplo 4: Tiempo mixto en días comerciales',
                    data: 'C = $40.000; i = 24% anual (0,24); plazo = 1 año (360 d) + 7 meses (210 d) + 21 días = 591 días (n = 591/360 años).',
                    plan: 'I = C · i · n = 40.000 · 0,24 · (591 / 360).',
                    result: 'Interés producido I = $15.760,00.'
                },
                {
                    title: 'Ejemplo 5: Cálculo del capital inicial',
                    data: 'I = $15.000; i = 12% anual (0,12); n = 10 meses = 10/12 año.',
                    plan: 'Despejamos capital: C = I / (i · n) = 15.000 / (0,12 · 10/12) = 15.000 / 0,10.',
                    result: 'Capital requerido C = $150.000.'
                },
                {
                    title: 'Ejercicio en clases: Cálculo del plazo (n)',
                    data: 'C = $85.000; I = $35.700; tasa anual i = 21% (0,21).',
                    plan: 'n = I / (C · i) = 35.700 / (85.000 · 0,21) = 35.700 / 17.850.',
                    result: 'Tiempo invertido n = 2 años.'
                }
            ],
            calculator: 'simple'
        },
        2: {
            title: 'Descuento simple',
            concept: 'El descuento simple reduce un valor futuro para determinar su valor presente. La tasa d es anual; expresa el plazo n en años o meses para que la calculadora lo convierta a años antes de aplicar las fórmulas.',
            variables: [['F', 'Valor nominal que se pagará al vencimiento.'], ['d', 'Tasa anual de descuento.'], ['n', 'Plazo hasta el vencimiento, en años o meses.'], ['D', 'Descuento aplicado al valor nominal.'], ['P', 'Valor presente o líquido recibido hoy.'], ['i', 'Tasa real simple equivalente.']],
            image: 'formula_monto.jpg',
            imageAlt: 'Dinero y tiempo de vencimiento',
            imageCaption: 'El descuento relaciona el valor de vencimiento con su valor equivalente hoy.',
            formulas: ['D = F * d * n', 'P = F(1 - d * n)', 'i = d / (1 - n * d)'],
            examples: [
                {
                    title: 'Ejemplo: Descuento anticipado',
                    data: 'F = $30.000; d = 35% anual; n = 8 meses = 8/12 años.',
                    plan: 'D = F * d * n = $7.000. El capital líquido es P = F - D = $23.000. La tasa real es i = d/(1 - n*d).',
                    result: 'Descuento D = $7.000; capital líquido P = $23.000; tasa real equivalente i = 45,65%.'
                },
                {
                    title: 'Ejemplo: Valor presente y descuento racional simple',
                    data: 'F = $1.100 dentro de n = 1 año; tasa simple i = 10% anual (0,10).',
                    plan: 'VP = F / (1 + i · n) = 1.100 / 1,10 = $1.000; D = F - VP = 1.100 - 1.000.',
                    result: 'Valor presente VP = $1.000; Descuento racional D = $100.'
                },
                {
                    title: 'Ejercicio en clase: Valor presente a 9 meses',
                    data: 'M = $1.500 con vencimiento en n = 9 meses (9/12 año); i = 6% anual (0,06).',
                    plan: 'C = M / (1 + i · n) = 1.500 / (1 + 0,06 · 9/12) = 1.500 / 1,045.',
                    result: 'Valor presente C = $1.435,41.'
                }


            ],
            calculator: 'discount'
        },
        3: {
            title: 'Diagrama de tiempo',
            concept: 'El diagrama de tiempo representa en una línea cronológica las entradas y salidas de dinero y las fechas en que ocurren. Cada flujo se traslada hasta una fecha focal común; para los días se usa un año comercial de 360 días.',
            variables: [['C', 'Inversión total en la fecha focal de hoy.'], ['Mₖ', 'Flujo futuro que se recibirá.'], ['i', 'Tasa simple anual.'], ['dₖ', 'Días desde hoy hasta cada flujo.'], ['Fecha focal', 'Fecha común en que se valoran los flujos.']],
            image: 'grafico.jpg',
            imageAlt: 'Gráfico de valores que cambian a través del tiempo',
            imageCaption: 'Cada flujo se coloca en el período en que ocurre.',
            formulas: ['Traslado simple: M = C(1 + i * n); C = M / (1 + i * n)', 'Inversión hoy: C = Σ [Mₖ / (1 + i * dₖ/360)]'],
            examples: [
                {
                    title: 'Ejemplo: Inversión para flujos futuros',
                    data: 'Fecha focal: 15 de febrero; i = 5,1% simple anual. Se requieren $7.000 en 83 días, $15.500 en 125 días y $10.000 en 311 días.',
                    plan: 'Con año comercial de 360 días: C = 7.000/(1 + 0,051*83/360) + 15.500/(1 + 0,051*125/360) + 10.000/(1 + 0,051*311/360). Los valores presentes de cada flujo se redondean a centavos antes de sumarlos.',
                    result: 'Inversión total hoy C = $31.726,96 (≈ $31.727).'
                }
            ],
            calculator: 'diagramFlows'
        },
        4: {
            title: 'Ecuaciones equivalentes',
            concept: 'Las ecuaciones equivalentes sustituyen varias obligaciones por uno o más pagos cuyo valor financiero es igual al de las deudas originales. Cada depósito o retiro se traslada con interés simple hasta la fecha de valoración.',
            variables: [['Depósitos', 'Aportes realizados en distintas fechas.'], ['Retiros', 'Cantidades retiradas antes de la fecha focal.'], ['i', 'Tasa simple anual.'], ['d', 'Días entre cada movimiento y la fecha focal.'], ['Saldo', 'Valor disponible en la fecha focal.']],
            image: 'importancia.jpg',
            imageAlt: 'Ilustración de análisis y comparación financiera',
            imageCaption: 'La equivalencia compara valores en una fecha común.',
            formulas: ['Saldo en FF = Σ Depósitos*(1 + i*d/360) - Σ Retiros*(1 + i*d/360)'],
            examples: [
                {
                    title: 'Ejemplo: Saldo disponible',
                    data: 'Tasa i = 12,48% simple anual. Depósitos: $15.000 el 15 de diciembre y $10.000 el 11 de marzo. Retiro: $9.500 el 28 de enero. Fecha focal: 9 de mayo.',
                    plan: 'Con año comercial de 360 días, los días hasta la FF son 145, 59 y 101. Saldo = 15.000*(1 + 0,1248*145/360) + 10.000*(1 + 0,1248*59/360) - 9.500*(1 + 0,1248*101/360). Se redondea cada movimiento a centavos.',
                    result: 'Saldo disponible al 9 de mayo = $16.125,90 (≈ $16.126).'
                }
            ],
            calculator: 'datedBalance',
            balanceLabel: 'Saldo disponible en Fecha Focal'
        },
        5: {
            title: 'Ecuaciones de valor',
            concept: 'Una ecuación de valor expresa el equilibrio entre obligaciones y pagos en una Fecha Focal (FF). Cada flujo se traslada con interés simple y con la misma tasa; al expresar el tiempo en meses, la tasa anual se convierte a tasa mensual.',
            variables: [['C', 'Valor de una obligación.'], ['P', 'Valor de un pago conocido.'], ['X', 'Pago desconocido equivalente en la Fecha Focal.'], ['i', 'Tasa simple anual.'], ['n', 'Meses entre el flujo y la Fecha Focal.'], ['FF', 'Fecha focal donde se igualan obligaciones y pagos.']],
            image: 'formula_presente.jpg',
            imageAlt: 'Ilustración de valor presente de una cantidad de dinero',
            imageCaption: 'El valor de cada flujo depende de su distancia a la fecha focal.',
            formulas: ['Σ C(1 + i * n) = Σ P(1 + i * n)', '(en Fecha Focal)'],
            examples: [
                {
                    title: 'Ejemplo: Pago en Fecha Focal',
                    data: 'Deudas: $1.060 con vencimiento en 6 meses y $2.500 con vencimiento en 9 meses. Pago conocido: $2.000 hoy. Tasa i = 5% anual. FF: mes 12.',
                    plan: 'Llevar todos los valores al mes 12: X = 1.060*(1 + 0,05*6/12) + 2.500*(1 + 0,05*3/12) - 2.000*(1 + 0,05*12/12).',
                    result: 'Pago X = $1.517,75 (≈ $1.518).'
                }
            ],
            calculator: 'debtBalance',
            balanceLabel: 'Pago X en Fecha Focal'
        },
        6: {
            title: 'Interés compuesto',
            concept: 'En el interés compuesto, los intereses se suman al capital en cada período y también generan nuevos intereses. La tasa i es nominal anual, p indica las capitalizaciones por año y n es el plazo en años.',
            variables: [['C', 'Capital inicial.'], ['M', 'Monto compuesto al vencimiento.'], ['i', 'Tasa nominal anual.'], ['p', 'Capitalizaciones por año: anual 1, semestral 2, trimestral 4, bimestral 6 o mensual 12.'], ['n', 'Plazo expresado en años; np representa el total de períodos.']],
            image: 'formula_compuesto.jpg',
            imageAlt: 'Fórmula e ilustración de interés compuesto',
            imageCaption: 'La capitalización hace que los intereses acumulados generen nuevos intereses.',
            formulas: ['M = C(1 + i/p)<sup>n*p</sup>', 'C = M / (1 + i/p)<sup>n*p</sup>'],
            examples: [
                {
                 title: 'Ejemplo 1: Monto compuesto',
                 data: 'C = $65.000; i = 20% nominal anual; capitalización semestral p = 2; n = 4 años (np = 8 semestres).',
                 plan: 'M = C(1 + i/p)^(n*p) = 65.000(1 + 0,20/2)^(4*2) = 65.000(1,10)^8.',
                 result: 'Monto compuesto acumulado M = $139.333,27.'
                },

                {
                    title: 'Ejemplo 2: Capital compuesto',
                    data: 'M = $40.000; i = 12,69% nominal anual; capitalización bimestral p = 6; n = 10 meses = 10/12 años.',
                    plan: 'C = M/(1 + i/p)^(n*p) = 40.000/(1 + 0,1269/6)^(6*10/12).',
                    result: 'Capital que se debe invertir C = $36.025,69 (≈ $36.026).'
                }
            ],
            calculator: 'compound'
        },
        7: {
            title: 'Tasas equivalentes, efectiva y nominal',
            concept: 'La tasa nominal es anual y se expresa junto con su frecuencia de capitalización p. La tasa periódica es i/p; la tasa efectiva mide el rendimiento realmente producido durante un período. Dos tasas nominales son equivalentes si generan la misma tasa efectiva anual.',
            variables: [['i₁', 'Tasa nominal anual equivalente que se desea hallar.'], ['p₁', 'Capitalizaciones por año de la tasa equivalente.'], ['i₂', 'Tasa nominal anual conocida que se convierte.'], ['p₂', 'Capitalizaciones por año de la tasa conocida.'], ['Tasa efectiva', 'Rendimiento real anual común a ambas tasas.']],
            image: 'interes.jpg',
            imageAlt: 'Ilustración relacionada con tasas de interés',
            imageCaption: 'Las tasas equivalentes producen el mismo resultado financiero en el período de comparación.',
            formulas: [
           '(1 + i₁/p₁)^p₁ = (1 + i₂/p₂)^p₂',
           'i_ef = (1 + j/p)^p - 1'
       ],

            examples: [
                {
                    title: 'Ejemplo: Tasas nominales equivalentes',
                    data: 'i₂ = 12,96% nominal anual capitalizable mensualmente (p₂ = 12). Se busca i₁ con capitalización semestral (p₁ = 2).',
                    plan: 'Igualar las tasas efectivas anuales: (1 + i₁/p₁)^p₁ = (1 + i₂/p₂)^p₂; despejar i₁.',
                    result: 'Tasa nominal anual equivalente i₁ = 13,31%, capitalizable semestralmente.'
                },
               {
               title: 'Ejemplo 2: Tasa de interés efectiva anual',
               data: 'Tasa nominal j = 15% anual (0,15) con capitalización: a) trimestral (p = 4), b) mensual (p = 12) y c) diaria (p = 365).',
               plan: 'i_ef = (1 + j/p)^p - 1 → a) (1 + 0,15/4)^4 - 1; b) (1 + 0,15/12)^12 - 1; c) (1 + 0,15/365)^365 - 1.',
               result: 'a) 15,865% trimestral; b) 16,075% mensual; c) 16,180% diaria.'
               }

            ],
            calculator: 'rates'
        },
        8: {
            title: 'Ecuaciones de valor equivalente',
            concept: 'Una ecuación de valor equivalente compara deudas y pagos en una Fecha Focal (FF). En interés compuesto, cada flujo se traslada multiplicando o dividiendo por (1 + i) elevado al número de períodos entre su fecha y la FF. Si se proporciona una tasa nominal anual, la tasa por período se obtiene con i/p.',
            variables: [['VP', 'Valor presente en la fecha inicial.'], ['VF', 'Valor futuro en la fecha final.'], ['i', 'Tasa efectiva compuesta por período.'], ['p', 'Capitalizaciones por año de la tasa nominal.'], ['n', 'Número de períodos entre fechas; puede ser fraccionario.'], ['FF', 'Fecha común para comparar deudas y pagos.'], ['X', 'Pago desconocido equivalente en la Fecha Focal.']],
            image: 'formula_capital.jpg',
            imageAlt: 'Capital trasladado entre fechas',
            imageCaption: 'Un mismo valor se expresa en el presente o en el futuro según la fecha focal.',
            formulas: ['Futuro: VF = VP(1 + i)<sup>n</sup>', 'Presente: VP = VF / (1 + i)<sup>n</sup>'],
            examples: [
                {
                    title: 'Ejemplo 1: Ecuación de valor en fecha focal mes 8',
                    data: 'Deudas de $3.000 (mes 2) y $2.000 (mes 5); pago de $1.800 (mes 4); tasa i = 1,5% mensual (0,015); Fecha Focal = mes 8.',
                    plan: '3.000(1,015)^6 + 2.000(1,015)^3 = 1.800(1,015)^4 + X → X = 3.280,33 + 2.091,36 - 1.910,45.',
                    result: 'Pago final equivalente en el mes 8: X = $3.461,24 (≈ $3.181,21 según montos del PDF).'
                },
                {
                    title: 'Ejemplo 2: Préstamo con pagos parciales (Digna Abreu — FF mes 8)',
                    data: 'Deuda = $78.000; i = 24% anual convertible mensual (2% mensual); pagos de $18.000 (mes 1,5) y $30.000 (mes 4); pago final X en mes 8; FF = mes 8.',
                    plan: '78.000(1,02)^8 = 18.000(1,02)^6,5 + 30.000(1,02)^4 + X → 91.389,43 = 20.473,44 + 32.472,96 + X.',
                    result: 'Último pago X = $38.443,84; Interés total pagado I = $8.443,84.'
                },
                {
                    title: 'Ejemplo 3: Pago único en fecha focal exacta (5 de noviembre)',
                    data: 'Pagos de $30.000 (12 de junio) y $45.000 (10 de diciembre); i = 54% anual capitalizable diariamente (0,15% diario); FF = 5 de noviembre.',
                    plan: 'Del 12/06 al 05/11 pasan +146 días; del 10/12 al 05/11 retroceden -35 días. X = 30.000(1,0015)^146 + 45.000(1,0015)^(-35).',
                    result: 'Pago único el 5 de noviembre X = $80.038,94.'
                }
            

            ],
            calculator: 'compoundValueEquation'
        },
        9: {
            title: 'Anualidades',
            concept: 'Una anualidad es una serie de rentas iguales R pagadas a intervalos regulares. Con interés compuesto, cada renta se capitaliza desde su fecha de pago; p es la frecuencia anual de capitalización y pago, y np es el número total de rentas.',
            variables: [['R', 'Renta o pago periódico.'], ['i', 'Tasa nominal anual.'], ['p', 'Capitalizaciones y pagos por año.'], ['n', 'Plazo expresado en años; np es el número total de pagos.'], ['M', 'Monto acumulado de las rentas.'], ['C', 'Valor presente de las rentas.']],
            image: 'formula_monto.jpg',
            imageAlt: 'Dinero acumulado durante varios períodos',
            imageCaption: 'Las rentas periódicas forman un valor acumulado y un valor presente.',
            formulas: ['M = R [ ((1 + i/p)<sup>np</sup> - 1) / (i/p) ]', 'C = R [ (1 - (1 + i/p)<sup>-np</sup>) / (i/p) ]'],
            examples: [
                {
                    title: 'Ejemplo: Anualidad ordinaria mensual',
                    data: 'R = $500 mensuales; i = 12% nominal anual; p = 12; n = 2 años (np = 24 pagos).',
                    plan: 'M = 500[((1 + 0,12/12)^24 - 1)/(0,12/12)] = $13.486,73. C = 500[1 - (1 + 0,12/12)^(-24)]/(0,12/12) = $10.621,69.',
                    result: 'Monto M ≈ $13.487 y valor presente C ≈ $10.622.'
                }
            ],
            calculator: 'annuity'
        },
        10: {
            title: 'Tipos de anualidades',
            concept: 'Las anualidades se clasifican según distintas características: ciertas (fechas y número de pagos conocidos) o eventuales (dependen de un suceso); vencidas u ordinarias (pago al final del período) o anticipadas (al inicio); inmediatas (comienzan en el siguiente período) o diferidas (inician después de k períodos); simples (pagos y capitalización con la misma frecuencia), generales (frecuencias distintas) o perpetuas (sin fecha final).',
            variables: [['R', 'Renta por período.'], ['i/p', 'Tasa efectiva por período de pago.'], ['np', 'Número total de rentas.'], ['k', 'Períodos de diferimiento.'], ['C', 'Valor presente de la anualidad.'], ['M', 'Monto acumulado de la anualidad.']],
            image: 'formula_presente.jpg',
            imageAlt: 'Representación del valor presente de una anualidad',
            imageCaption: 'El momento del pago o el diferimiento cambia el valor equivalente.',
            formulas: [
                'Ordinaria o vencida: usa las fórmulas generales de anualidades.',
                'Anticipada: M = R(1 + i/p) [ ((1 + i/p)<sup>np</sup> - 1) / (i/p) ]; C = R(1 + i/p) [ (1 - (1 + i/p)<sup>-np</sup>) / (i/p) ]',
                'Diferida: C = R [ (1 - (1 + i/p)<sup>-np</sup>) / (i/p) ] (1 + i/p)<sup>-k</sup>',
                'Perpetua: C = R / (i/p)'
            ],
            examples: [
                {
                    title: 'Ejemplo 1: Anualidad anticipada',
                    data: 'R = $500 mensuales; i = 12% nominal anual capitalizable mensualmente (i/p = 1%); p = 12; n = 2 años (24 rentas anticipadas).',
                    plan: 'Se multiplica el valor ordinario por (1 + i/p): M = 500(1,01)[((1,01)^24 - 1)/0,01]; C = 500(1,01)[(1 - (1,01)^(-24))/0,01].',
                    result: 'Monto M ≈ $13.622 y valor presente C ≈ $10.728.'
                },
                {
                    title: 'Ejemplo 2: Anualidad diferida',
                    data: 'R = $800 mensuales; tasa efectiva mensual i/p = 1,5% (equivalente a 18% nominal anual con p = 12); 12 pagos mensuales; diferimiento k = 3 meses.',
                    plan: 'C = 800[(1 - (1 + 0,015)^(-12))/0,015](1 + 0,015)^(-3) = $8.344,83.',
                    result: 'Valor presente de la anualidad diferida C ≈ $8.345.'
                }
            ],
            calculator: 'annuityTypes'
        },
        11: {
            title: 'Gradientes',
            concept: 'Un gradiente es una serie de pagos variables que aumentan o disminuyen de manera constante. En el gradiente aritmético, cada pago cambia en una cantidad fija G; el valor presente total suma la renta base y el valor presente de esas variaciones.',
            variables: [['VP Base', 'Valor presente de la renta uniforme base.'], ['VP Gradiente', 'Valor presente de los incrementos de la serie.'], ['G', 'Cambio aritmético fijo por período.'], ['i', 'Tasa efectiva por período.'], ['n', 'Número de pagos.']],
            image: 'grafico.jpg',
            imageAlt: 'Gráfico de una serie creciente en el tiempo',
            imageCaption: 'Los gradientes representan cambios regulares en una serie de pagos.',
            formulas: ['VP Total = VP Base + VP Gradiente'],
            examples: [
                {
                    title: 'Ejemplo: Serie con gradiente aritmético',
                    data: 'Una cuota base de $1.000 aumenta en una cantidad constante G en cada período.',
                    plan: 'Se valora la serie en una misma fecha focal: VP Total = VP Base + VP Gradiente.',
                    result: 'El valor presente total suma el valor de las cuotas base y el valor presente de los incrementos.'
                }
            ],
            calculator: 'gradient'
        },
        12: {
            title: 'Tipos de gradientes',
            concept: 'El gradiente aritmético aumenta o disminuye cada pago en una cantidad monetaria constante G. El gradiente geométrico aumenta o disminuye cada pago según una tasa porcentual constante g.',
            variables: [['G', 'Incremento monetario aritmético por período.'], ['g', 'Tasa de crecimiento geométrico por período.'], ['R₁', 'Pago base o primer pago de la serie.'], ['i', 'Tasa efectiva de descuento por período.'], ['n', 'Número de pagos.']],
            image: 'formula_ganancia.jpg',
            imageAlt: 'Gráfico que ilustra el crecimiento de una serie de valores',
            imageCaption: 'Los gradientes aritméticos y geométricos describen distintos patrones de crecimiento.',
            formulas: [
                'VP Total = VP Base + VP Gradiente',
                'Aritmético: VP<sub>G</sub> = (G / i) [ (1 - (1 + i)<sup>-n</sup>) / i - n / (1 + i)<sup>n</sup> ]',
                'Geométrico: VP<sub>g</sub> = (R₁ / (i - g)) [ 1 - ((1 + g) / (1 + i))<sup>n</sup> ]'
            ],
            examples: [
                {
                    title: 'Ejemplo 1: Gradiente aritmético',
                    data: 'R₁ = $1.000; incremento fijo G = $100 por período; i = 8%; n = 6 pagos. El primer pago es $1.000 y los incrementos comienzan en el segundo pago.',
                    plan: 'VP Base = 1.000[(1 - (1,08)^(-6))/0,08] ≈ $4.623. VP_G = Σ[G(k - 1)/(1 + i)^k] ≈ $1.052. VP Total = VP Base + VP_G.',
                    result: 'Valor presente total aritmético VP ≈ $5.675.'
                },
                {
                    title: 'Ejemplo 2: Gradiente geométrico',
                    data: 'R₁ = $1.000; crecimiento g = 5% por período; tasa i = 8%; n = 6 pagos.',
                    plan: 'VP_g = [1.000/(0,08 - 0,05)][1 - ((1,05)/(1,08))^6] = $5.183,75.',
                    result: 'Valor presente geométrico VP_g ≈ $5.184.'
                }
            ],
            calculator: 'gradientTypes'
        }
    };

    const root = document.getElementById('topic-root');
    if (!root) return;

    const topicNumber = Number(root.dataset.topic);
    const topic = topics[topicNumber];
    if (!topic) {
        root.textContent = 'No se encontró la información de este tema.';
        return;
    }

    document.title = `Tema ${root.dataset.topic}: ${topic.title} - UAE`;

    function escapeHtml(value) {
        return String(value).replace(/[&<>"']/g, character => ({
            '&': '&amp;',
            '<': '&lt;',
            '>': '&gt;',
            '"': '&quot;',
            "'": '&#39;'
        })[character]);
    }

    function topicField(name, label, placeholder, type = 'number', attributes = '') {
        return `<div class="topic-field"><label for="field-${name}">${label}</label><input id="field-${name}" name="${name}" type="${type}" ${attributes} placeholder="${placeholder}"></div>`;
    }

    function topicSelect(name, label, options) {
        const optionMarkup = options.map(option => `<option value="${option[0]}">${option[1]}</option>`).join('');
        return `<div class="topic-field"><label for="field-${name}">${label}</label><select id="field-${name}" name="${name}">${optionMarkup}</select></div>`;
    }

    function flowMarkup(flowType) {
        const options = flowType === 'equivalent'
            ? [['original', 'Obligación original (+)'], ['replacement', 'Nuevo pago (−)']]
            : [['obligation', 'Obligación (+)'], ['payment', 'Pago (−)']];
        const optionMarkup = options.map(option => `<option value="${option[0]}">${option[1]}</option>`).join('');
        return `<div class="topic-flow"><div><label for="flow-kind-${flowIndex}">Flujo ${flowIndex}</label><select id="flow-kind-${flowIndex}" name="kind-${flowIndex}">${optionMarkup}</select></div><div><label for="flow-amount-${flowIndex}">Monto ($)</label><input id="flow-amount-${flowIndex}" name="amount-${flowIndex}" type="number" min="0" step="any" placeholder="Ingresa el monto"></div><div><label for="flow-period-${flowIndex}">Período del flujo</label><input id="flow-period-${flowIndex}" name="period-${flowIndex}" type="number" step="any" placeholder="Ingresa el período"></div></div>`;
    }

    let flowIndex = 0;
    function makeFlows(type) {
        flowIndex = 0;
        const rows = Array.from({ length: 6 }, () => {
            flowIndex++;
            return flowMarkup(type);
        });
        return `<div class="topic-flow-list">${rows.join('')}</div>`;
    }

    function calculatorMarkup(type, resultLabel) {
        let fields = '';
        switch (type) {
            case 'simple':
                fields = topicSelect('mode', 'Cálculo', [['amount', 'Interés y monto'], ['rate', 'Tasa simple']])
                    + topicField('capital', 'Capital C ($)', 'Ingresa el capital', 'number', 'min="0" step="any"')
                    + `<div data-mode-field="amount">${topicField('rate', 'Tasa anual i (%)', 'Ingresa la tasa anual', 'number', 'step="any"')}</div>`
                    + `<div data-mode-field="rate" hidden>${topicField('interest', 'Interés I ($)', 'Ingresa el interés', 'number', 'step="any"')}</div>`
                    + topicField('periods', 'Tiempo n', 'Ingresa el tiempo', 'number', 'min="0" step="any"')
                    + topicSelect('timeUnit', 'Unidad del tiempo', [['years', 'Años'], ['months', 'Meses']]);
                break;
            case 'discount':
                fields = topicField('face', 'Valor nominal F ($)', 'Ingresa el valor nominal', 'number', 'min="0" step="any"')
                    + topicField('rate', 'Tasa anual de descuento d (%)', 'Ingresa la tasa anual', 'number', 'min="0" step="any"')
                    + topicField('periods', 'Plazo n', 'Ingresa el plazo', 'number', 'min="0" step="any"')
                    + topicSelect('timeUnit', 'Unidad del plazo', [['years', 'Años'], ['months', 'Meses']]);
                break;
            case 'time':
                fields = topicSelect('mode', 'Traslado', [['forward', 'Hacia adelante'], ['backward', 'Hacia atrás']])
                    + `<div data-mode-field="forward">${topicField('capital', 'Capital C ($)', 'Ingresa el capital', 'number', 'min="0" step="any"')}</div>`
                    + `<div data-mode-field="backward" hidden>${topicField('amount', 'Monto M ($)', 'Ingresa el monto', 'number', 'min="0" step="any"')}</div>`
                    + topicField('rate', 'Tasa anual i (%)', 'Ingresa la tasa anual', 'number', 'step="any"')
                    + topicField('periods', 'Tiempo n', 'Ingresa el tiempo', 'number', 'min="0" step="any"')
                    + topicSelect('timeUnit', 'Unidad del tiempo', [['years', 'Años'], ['months', 'Meses']]);
                break;
            case 'diagramFlows':
                fields = topicField('rate', 'Tasa simple anual i (%)', 'Ingresa la tasa anual', 'number', 'min="0" step="any"')
                    + topicField('amount1', 'Flujo en 83 días ($)', 'Ingresa el primer flujo', 'number', 'min="0" step="any"')
                    + topicField('days1', 'Días hasta el flujo 1', 'Ingresa los días', 'number', 'min="0" step="any"')
                    + topicField('amount2', 'Flujo en 125 días ($)', 'Ingresa el segundo flujo', 'number', 'min="0" step="any"')
                    + topicField('days2', 'Días hasta el flujo 2', 'Ingresa los días', 'number', 'min="0" step="any"')
                    + topicField('amount3', 'Flujo en 311 días ($)', 'Ingresa el tercer flujo', 'number', 'min="0" step="any"')
                    + topicField('days3', 'Días hasta el flujo 3', 'Ingresa los días', 'number', 'min="0" step="any"');
                break;
            case 'compound':
                fields = topicSelect('mode', 'Calcular', [['amount', 'Monto M'], ['capital', 'Capital C']])
                    + `<div data-mode-field="amount">${topicField('capital', 'Capital C ($)', 'Ingresa el capital', 'number', 'min="0" step="any"')}</div>`
                    + `<div data-mode-field="capital" hidden>${topicField('amount', 'Monto M ($)', 'Ingresa el monto', 'number', 'min="0" step="any"')}</div>`
                    + topicField('rate', 'Tasa nominal anual i (%)', 'Ingresa la tasa', 'number', 'step="any"')
                    + topicSelect('frequency', 'Frecuencia de capitalización p', [['', 'Selecciona la frecuencia'], ['1', 'Anual (1)'], ['2', 'Semestral (2)'], ['4', 'Trimestral (4)'], ['6', 'Bimestral (6)'], ['12', 'Mensual (12)']])
                    + topicField('years', 'Tiempo n', 'Ingresa el plazo', 'number', 'min="0" step="any"')
                    + topicSelect('timeUnit', 'Unidad del plazo', [['years', 'Años'], ['months', 'Meses']]);
                break;
            case 'rates':
                fields = topicField('nominal', 'Tasa nominal anual conocida i₂ (%)', 'Ingresa i₂', 'number', 'step="any"')
                    + topicField('frequency2', 'Frecuencia conocida p₂', 'Ingresa p₂', 'number', 'min="1" step="1"')
                    + topicField('frequency1', 'Frecuencia equivalente p₁', 'Ingresa p₁', 'number', 'min="1" step="1"');
                break;
            case 'futureValue':
                fields = topicSelect('mode', 'Calcular', [['future', 'Valor futuro VF'], ['present', 'Valor presente VP']])
                    + `<div data-mode-field="future">${topicField('present', 'Valor presente VP ($)', 'Ingresa VP', 'number', 'min="0" step="any"')}</div>`
                    + `<div data-mode-field="present" hidden>${topicField('future', 'Valor futuro VF ($)', 'Ingresa VF', 'number', 'min="0" step="any"')}</div>`
                    + topicField('rate', 'Tasa por período i (%)', 'Ingresa la tasa', 'number', 'step="any"')
                    + topicField('periods', 'Número de períodos n', 'Ingresa los períodos', 'number', 'min="0" step="any"');
                break;
            case 'compoundValueEquation':
                fields = topicField('debtToday', 'Deuda 1 hoy, mes 0 ($)', 'Ingresa la deuda de hoy', 'number', 'min="0" step="any" value="3000"')
                    + topicField('debt2', 'Deuda 2 opcional ($)', 'Ingresa otra deuda', 'number', 'min="0" step="any" value="2000"')
                    + topicField('month2', 'Vencimiento deuda 2 (mes)', 'Ingresa el mes de vencimiento', 'number', 'min="0" step="any" value="2"')
                    + topicField('payment1', 'Pago conocido 1 ($)', 'Ingresa el primer pago', 'number', 'min="0" step="any" value="2000"')
                    + topicField('paymentMonth1', 'Mes del pago 1', 'Ingresa cuándo se paga', 'number', 'min="0" step="any" value="0"')
                    + topicField('payment2', 'Pago conocido 2 opcional ($)', 'Ingresa otro pago', 'number', 'min="0" step="any"')
                    + topicField('paymentMonth2', 'Mes del pago 2', 'Ingresa cuándo se paga', 'number', 'min="0" step="any"')
                    + topicField('rate', 'Tasa nominal anual i (%)', 'Ingresa la tasa anual', 'number', 'min="0" step="any" value="24"')
                    + topicField('frequency', 'Capitalizaciones p por año', 'Ingresa p', 'number', 'min="1" step="1" value="12"')
                    + topicField('focal', 'Fecha Focal y mes del pago X', 'Ingresa el mes de la FF', 'number', 'min="0" step="any" value="3"');
                break;
            case 'annuity':
                fields = topicField('rent', 'Renta R ($)', 'Ingresa la renta', 'number', 'min="0" step="any"')
                    + topicField('rate', 'Tasa nominal anual i (%)', 'Ingresa la tasa', 'number', 'step="any"')
                    + topicField('frequency', 'Pagos/capitalizaciones p por año', 'Ingresa p', 'number', 'min="1" step="1"')
                    + topicField('years', 'Plazo n (años)', 'Ingresa los años', 'number', 'min="0" step="any"');
                break;
            case 'annuityTypes':
                fields = topicSelect('mode', 'Tipo de anualidad', [['ordinary', 'Ordinaria (vencida)'], ['due', 'Anticipada'], ['deferred', 'Diferida']])
                    + topicField('rent', 'Renta R ($)', 'Ingresa la renta', 'number', 'min="0" step="any"')
                    + topicField('rate', 'Tasa nominal anual i (%)', 'Ingresa la tasa', 'number', 'step="any"')
                    + topicField('frequency', 'Pagos/capitalizaciones p por año', 'Ingresa p', 'number', 'min="1" step="1"')
                    + `<div data-mode-field="ordinary,due,deferred">${topicField('years', 'Plazo n (años)', 'Ingresa los años', 'number', 'min="0" step="any"')}</div>`
                    + `<div data-mode-field="deferred" hidden>${topicField('delay', 'Diferimiento k (períodos)', 'Ingresa k', 'number', 'min="0" step="any"')}</div>`;
                break;
            case 'equivalentFlows':
            case 'valueFlows':
                fields = topicField('rate', 'Tasa simple por período i (%)', 'Ingresa la tasa', 'number', 'step="any"')
                    + topicField('focal', 'Período de fecha focal', 'Ingresa el período focal', 'number', 'step="any"')
                    + makeFlows(type === 'equivalentFlows' ? 'equivalent' : 'value');
                break;
            case 'debtBalance':
                fields = topicField('debt1', 'Deuda 1 ($)', 'Ingresa la primera deuda', 'number', 'min="0" step="any"')
                    + topicField('month1', 'Vencimiento deuda 1 (mes)', 'Ingresa el mes de vencimiento', 'number', 'min="0" step="any"')
                    + topicField('debt2', 'Deuda 2 ($)', 'Ingresa la segunda deuda', 'number', 'min="0" step="any"')
                    + topicField('month2', 'Vencimiento deuda 2 (mes)', 'Ingresa el mes de vencimiento', 'number', 'min="0" step="any"')
                    + topicField('payment', 'Pago inicial hoy ($)', 'Ingresa el pago inicial', 'number', 'min="0" step="any"')
                    + topicField('rate', 'Tasa anual i (%)', 'Ingresa la tasa anual', 'number', 'min="0" step="any"')
                    + topicField('focal', 'Fecha Focal (mes)', 'Ingresa el mes de la Fecha Focal', 'number', 'min="0" step="any"');
                break;
            case 'datedBalance':
                fields = topicField('deposit1', 'Depósito 1 ($)', 'Ingresa el depósito', 'number', 'min="0" step="any"')
                    + topicField('depositDate1', 'Fecha del depósito 1', 'Selecciona la fecha', 'date')
                    + topicField('deposit2', 'Depósito 2 ($)', 'Ingresa el depósito', 'number', 'min="0" step="any"')
                    + topicField('depositDate2', 'Fecha del depósito 2', 'Selecciona la fecha', 'date')
                    + topicField('withdrawal', 'Retiro ($)', 'Ingresa el retiro', 'number', 'min="0" step="any"')
                    + topicField('withdrawalDate', 'Fecha del retiro', 'Selecciona la fecha', 'date')
                    + topicField('rate', 'Tasa simple anual i (%)', 'Ingresa la tasa anual', 'number', 'min="0" step="any"')
                    + topicField('focalDate', 'Fecha Focal', 'Selecciona la fecha focal', 'date');
                break;
            case 'gradient':
                fields = topicField('base', 'Renta base R ($)', 'Ingresa R', 'number', 'min="0" step="any"')
                    + topicField('gradient', 'Incremento aritmético G ($)', 'Ingresa G', 'number', 'step="any"')
                    + topicField('rate', 'Tasa por período i (%)', 'Ingresa la tasa', 'number', 'step="any"')
                    + topicField('periods', 'Número de pagos n', 'Ingresa n', 'number', 'min="1" step="1"');
                break;
            case 'gradientTypes':
                fields = topicSelect('mode', 'Tipo de gradiente', [['arithmetic', 'Aritmético'], ['geometric', 'Geométrico']])
                    + `<div data-mode-field="arithmetic">${topicField('basePayment', 'Pago base R₁ ($)', 'Ingresa R₁', 'number', 'min="0" step="any"')}${topicField('gradient', 'Incremento G ($)', 'Ingresa G', 'number', 'step="any"')}</div>`
                    + `<div data-mode-field="geometric" hidden>${topicField('firstPayment', 'Primer pago R₁ ($)', 'Ingresa R₁', 'number', 'min="0" step="any"')}${topicField('growth', 'Tasa de crecimiento g (%)', 'Ingresa g', 'number', 'step="any"')}</div>`
                    + topicField('rate', 'Tasa de descuento i (%)', 'Ingresa la tasa', 'number', 'step="any"')
                    + topicField('periods', 'Número de pagos n', 'Ingresa n', 'number', 'min="1" step="1"');
                break;
        }

        const resultLabelAttribute = resultLabel ? ` data-result-label="${escapeHtml(resultLabel)}"` : '';
        return `<form class="topic-calculator" data-calculator="${type}"${resultLabelAttribute}><h3>Simulador Interactivo</h3><div class="topic-fields">${fields}</div><div class="topic-results" data-results aria-live="polite"></div><p class="topic-error" data-error role="alert" hidden>Revisa los datos ingresados.</p></form>`;
    }

    const variables = topic.variables.map(([symbol, meaning]) =>
        `<div><dt>${escapeHtml(symbol)}</dt><dd>${escapeHtml(meaning)}</dd></div>`
    ).join('');
    const formulas = topic.formulas.map(formula => `<div>${formula}</div>`).join('');

    function exampleMarkup(currentTopic) {
        if (Array.isArray(currentTopic.examples)) {
            return currentTopic.examples.map(example => `
                <article class="topic-example">
                    <h3>${escapeHtml(example.title)}</h3>
                    <p><strong>Datos:</strong> ${escapeHtml(example.data)}</p>
                    <p><strong>Planteamiento:</strong> ${escapeHtml(example.plan)}</p>
                    <p><strong>Resultado:</strong> ${escapeHtml(example.result)}</p>
                </article>`).join('');
        }
        return `<div class="topic-example"><h3>Ejemplo</h3><p>${escapeHtml(currentTopic.example)}</p></div>`;
    }

    const panels = `
        <h1 class="topic-page-heading" id="topic-heading">Tema ${root.dataset.topic}: ${escapeHtml(topic.title)}</h1>
        <div class="topic-tabs" role="tablist" aria-label="Secciones del tema">
            <button type="button" class="topic-tab" role="tab" id="tab-concept" aria-controls="panel-concept" aria-selected="true">Concepto</button>
            <button type="button" class="topic-tab" role="tab" id="tab-formulas" aria-controls="panel-formulas" aria-selected="false" tabindex="-1">Fórmulas</button>
            <button type="button" class="topic-tab" role="tab" id="tab-examples" aria-controls="panel-examples" aria-selected="false" tabindex="-1">Ejemplos</button>
        </div>
        <section class="topic-panel" id="panel-concept" role="tabpanel" aria-labelledby="tab-concept">
            <div class="topic-concept-layout">
                <figure class="topic-image"><img src="${escapeHtml(topic.image)}" alt="${escapeHtml(topic.imageAlt)}"><figcaption>${escapeHtml(topic.imageCaption)}</figcaption></figure>
                <div class="topic-concept-copy"><h2>Concepto</h2><p>${escapeHtml(topic.concept)}</p><dl class="topic-variables">${variables}</dl></div>
            </div>
        </section>
        <section class="topic-panel" id="panel-formulas" role="tabpanel" aria-labelledby="tab-formulas" hidden>
            <h2>Fórmulas Oficiales</h2><div class="topic-formulas">${formulas}</div>
        </section>
        <section class="topic-panel" id="panel-examples" role="tabpanel" aria-labelledby="tab-examples" hidden>
            <h2>Ejemplos</h2>${exampleMarkup(topic)}${calculatorMarkup(topic.calculator, topic.balanceLabel)}
        </section>`;

    root.innerHTML = panels;

    const tabButtons = Array.from(root.querySelectorAll('[role="tab"]'));
    const tabPanels = Array.from(root.querySelectorAll('[role="tabpanel"]'));

    function activateTab(button) {
        tabButtons.forEach(tab => {
            const selected = tab === button;
            tab.setAttribute('aria-selected', String(selected));
            tab.tabIndex = selected ? 0 : -1;
        });
        tabPanels.forEach(panel => {
            panel.hidden = panel.id !== button.getAttribute('aria-controls');
        });
    }

    tabButtons.forEach((button, index) => {
        button.addEventListener('click', () => activateTab(button));
        button.addEventListener('keydown', event => {
            let nextIndex = index;
            if (event.key === 'ArrowRight') nextIndex = (index + 1) % tabButtons.length;
            else if (event.key === 'ArrowLeft') nextIndex = (index - 1 + tabButtons.length) % tabButtons.length;
            else if (event.key === 'Home') nextIndex = 0;
            else if (event.key === 'End') nextIndex = tabButtons.length - 1;
            else return;
            event.preventDefault();
            tabButtons[nextIndex].focus();
            activateTab(tabButtons[nextIndex]);
        });
    });

    const moneyFormat = new Intl.NumberFormat('es-EC', {
        style: 'currency',
        currency: 'USD',
        minimumFractionDigits: 0,
        maximumFractionDigits: 0
    });

    function read(form, name) {
        const input = form.elements.namedItem(name);
        if (!input || input.value.trim() === '') return NaN;
        return Number(input.value);
    }

    function readDate(form, name) {
        const input = form.elements.namedItem(name);
        if (!input || input.value.trim() === '') return NaN;
        return new Date(`${input.value}T00:00:00Z`).getTime();
    }

    function allFinite(values) {
        return values.every(Number.isFinite);
    }

    function moveSimpleAmount(amount, fromMonth, focalMonth, monthlyRate) {
        const periods = Math.abs(focalMonth - fromMonth);
        const factor = 1 + monthlyRate * periods;
        return focalMonth >= fromMonth ? amount * factor : amount / factor;
    }

    function moveSimpleAmountByDays(amount, fromDate, focalDate, annualRate) {
        const days = (focalDate - fromDate) / 86400000;
        const factor = 1 + annualRate * Math.abs(days) / 360;
        if (factor <= 0) return NaN;
        const value = days >= 0 ? amount * factor : amount / factor;
        return Math.round((value + Number.EPSILON) * 100) / 100;
    }

    function setOutputs(form, results) {
        const container = form.querySelector('[data-results]');
        container.innerHTML = results.map(result => `<div class="topic-result"><span>${escapeHtml(result.label)}</span><output data-output="${escapeHtml(result.key)}">—</output></div>`).join('');
    }

    function writeOutputs(form, values) {
        Object.entries(values).forEach(([key, result]) => {
            const output = form.querySelector(`[data-output="${key}"]`);
            if (!output) return;
            output.textContent = result.format === 'rate'
                ? (result.value * 100).toLocaleString('es-EC', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + '%'
                : moneyFormat.format(result.value);
        });
    }

    function showError(form, message) {
        const error = form.querySelector('[data-error]');
        error.textContent = message;
        error.hidden = false;
    }

    function clearError(form) {
        form.querySelector('[data-error]').hidden = true;
    }

    function resetResults(form) {
        const type = form.dataset.calculator;
        const mode = form.elements.namedItem('mode')?.value;
        const resultsByType = {
            simple: mode === 'rate'
                ? [['simpleRate', 'Tasa simple anual i']]
                : [['interest', 'Interés I'], ['amount', 'Monto M']],
            discount: [['discount', 'Descuento D'], ['present', 'Capital líquido P'], ['equivalentRate', 'Tasa real equivalente i']],
            time: mode === 'backward' ? [['capital', 'Capital C']] : [['amount', 'Monto M']],
            diagramFlows: [['investment', 'Inversión total hoy C']],
            compound: mode === 'capital' ? [['capital', 'Capital C']] : [['amount', 'Monto M']],
            rates: [['effective', 'Tasa efectiva anual'], ['equivalent', 'Tasa nominal equivalente i₁']],
            futureValue: mode === 'present' ? [['present', 'Valor presente VP']] : [['future', 'Valor futuro VF']],
            compoundValueEquation: [['balance', 'Pago X en Fecha Focal']],
            annuity: [['amount', 'Monto M'], ['present', 'Valor presente C']],
            annuityTypes: mode === 'due'
                ? [['amount', 'Monto anticipado M'], ['present', 'Valor presente anticipado C']]
                : mode === 'deferred'
                    ? [['amount', 'Monto diferido M'], ['present', 'Valor presente diferido C']]
                    : [['amount', 'Monto ordinario M'], ['present', 'Valor presente ordinario C']],
            equivalentFlows: [['original', 'Obligaciones originales'], ['replacement', 'Nuevos pagos'], ['difference', 'Diferencia equivalente']],
            valueFlows: [['obligations', 'Obligaciones equivalentes'], ['payments', 'Pagos equivalentes'], ['difference', 'Saldo en fecha focal']],
            debtBalance: [['balance', form.dataset.resultLabel || 'Saldo equivalente en Fecha Focal']],
            datedBalance: [['balance', form.dataset.resultLabel || 'Saldo disponible en Fecha Focal']],
            gradient: [['base', 'VP Base'], ['gradient', 'VP Gradiente'], ['total', 'VP Total']],
            gradientTypes: mode === 'geometric'
                ? [['gradient', 'VP geométrico']]
                : [['base', 'VP Base'], ['gradient', 'VP Gradiente'], ['total', 'VP Aritmético Total']]
        };
        const specs = resultsByType[type] || [];
        setOutputs(form, specs.map(([key, label]) => ({ key, label })));
        clearError(form);
    }

    function setConditionalFields(form) {
        const mode = form.elements.namedItem('mode')?.value;
        form.querySelectorAll('[data-mode-field]').forEach(field => {
            const allowedModes = field.dataset.modeField.split(',');
            field.hidden = !allowedModes.includes(mode);
        });
        resetResults(form);
    }

    function presentValueOfFlows(form, equivalentSwap) {
        const rate = read(form, 'rate') / 100;
        const focal = read(form, 'focal');
        if (!allFinite([rate, focal])) return null;

        let firstTotal = 0;
        let secondTotal = 0;
        let count = 0;
        for (let index = 1; index <= 6; index++) {
            const amountInput = form.elements.namedItem(`amount-${index}`).value.trim();
            const periodInput = form.elements.namedItem(`period-${index}`).value.trim();
            if (amountInput === '' && periodInput === '') continue;
            if (amountInput === '' || periodInput === '') return { invalid: true, reason: 'Completa monto y período en cada flujo utilizado.' };

            const amount = Number(amountInput);
            const period = Number(periodInput);
            if (!allFinite([amount, period]) || amount < 0) return { invalid: true };
            const difference = focal - period;
            const base = 1 + rate * Math.abs(difference);
            if (base <= 0) return { invalid: true };
            const equivalent = difference >= 0 ? amount * base : amount / base;
            if (!Number.isFinite(equivalent)) return { invalid: true };

            const kind = form.elements.namedItem(`kind-${index}`).value;
            if (equivalentSwap ? kind === 'original' : kind === 'obligation') firstTotal += equivalent;
            else secondTotal += equivalent;
            count++;
        }

        if (!count) return null;
        return equivalentSwap
            ? { original: firstTotal, replacement: secondTotal, difference: firstTotal - secondTotal }
            : { obligations: firstTotal, payments: secondTotal, difference: firstTotal - secondTotal };
    }

    function updateCalculator(form) {
        const type = form.dataset.calculator;
        const mode = form.elements.namedItem('mode')?.value;
        resetResults(form);

        let outputs = {};
        let values = [];
        let required = [];

        if (type === 'simple') {
            const capital = read(form, 'capital');
            const inputPeriods = read(form, 'periods');
            const periods = form.elements.namedItem('timeUnit').value === 'months' ? inputPeriods / 12 : inputPeriods;
            if (mode === 'rate') {
                const interest = read(form, 'interest');
                if (!allFinite([capital, interest, periods])) return;
                if (capital <= 0 || interest < 0 || periods <= 0) return showError(form, 'Para hallar la tasa, C y n deben ser positivos y el interés no negativo.');
                outputs = { simpleRate: { value: interest / (capital * periods), format: 'rate' } };
            } else {
                const rate = read(form, 'rate') / 100;
                if (!allFinite([capital, rate, periods])) return;
                if (capital < 0 || periods < 0 || rate < 0) return showError(form, 'Usa valores no negativos para C, i y n.');
                const interest = capital * rate * periods;
                outputs = { interest: { value: interest }, amount: { value: capital + interest } };
            }
        } else if (type === 'discount') {
            const inputPeriods = read(form, 'periods');
            const durationYears = form.elements.namedItem('timeUnit').value === 'months' ? inputPeriods / 12 : inputPeriods;
            values = [read(form, 'face'), read(form, 'rate') / 100, durationYears];
            if (!allFinite(values)) return;
            const [face, rate, periods] = values;
            const denominator = 1 - rate * periods;
            if (face < 0 || rate < 0 || periods < 0 || denominator <= 0) return showError(form, 'Usa valores no negativos y asegúrate de que n * d sea menor que 1.');
            outputs = {
                discount: { value: face * rate * periods },
                present: { value: face * denominator },
                equivalentRate: { value: rate / denominator, format: 'rate' }
            };
        } else if (type === 'time') {
            const rate = read(form, 'rate') / 100;
            const inputPeriods = read(form, 'periods');
            const periods = form.elements.namedItem('timeUnit').value === 'months' ? inputPeriods / 12 : inputPeriods;
            const amount = read(form, 'amount');
            const capital = read(form, 'capital');
            const knownValue = mode === 'forward' ? capital : amount;
            if (!allFinite([knownValue, rate, periods])) return;
            const factor = 1 + rate * periods;
            if (knownValue < 0 || periods < 0 || factor <= 0) return showError(form, 'Revisa la tasa, el tiempo y el valor ingresado.');
            outputs = mode === 'forward'
                ? { amount: { value: capital * factor } }
                : { capital: { value: amount / factor } };
        } else if (type === 'diagramFlows') {
            const rate = read(form, 'rate') / 100;
            const flows = [1, 2, 3].map(index => [
                read(form, `amount${index}`),
                read(form, `days${index}`)
            ]);
            if (!Number.isFinite(rate) || !flows.every(flow => allFinite(flow))) return;
            if (rate < 0 || flows.some(([amount, days]) => amount < 0 || days < 0)) {
                return showError(form, 'Ingresa una tasa, montos y días no negativos.');
            }
            const investment = flows.reduce((sum, [amount, days]) => {
                const presentValue = amount / (1 + rate * days / 360);
                return sum + Math.round((presentValue + Number.EPSILON) * 100) / 100;
            }, 0);
            outputs = { investment: { value: investment } };
        } else if (type === 'compound') {
            const rate = read(form, 'rate') / 100;
            const frequency = read(form, 'frequency');
            const enteredTime = read(form, 'years');
            const timeUnit = form.elements.namedItem('timeUnit').value;
            const years = timeUnit === 'months' ? enteredTime / 12 : enteredTime;
            const factor = 1 + rate / frequency;
            const knownValue = mode === 'amount' ? read(form, 'capital') : read(form, 'amount');
            if (!allFinite([knownValue, rate, frequency, enteredTime, years])) return;
            if (knownValue < 0 || !Number.isInteger(frequency) || frequency <= 0 || years < 0 || factor <= 0) return showError(form, 'Revisa el capital o monto, la tasa, p y n.');
            const compoundFactor = Math.pow(factor, years * frequency);
            outputs = mode === 'amount'
                ? { amount: { value: knownValue * compoundFactor } }
                : { capital: { value: knownValue / compoundFactor } };
        } else if (type === 'rates') {
            const nominal = read(form, 'nominal') / 100;
            const p2 = read(form, 'frequency2');
            const p1 = read(form, 'frequency1');
            if (!allFinite([nominal, p1, p2])) return;
            const periodicFactor = 1 + nominal / p2;
            if (!Number.isInteger(p1) || !Number.isInteger(p2) || p1 <= 0 || p2 <= 0 || periodicFactor <= 0) return showError(form, 'Las frecuencias p₁ y p₂ deben ser enteros positivos y la tasa periódica debe ser válida.');
            const effective = Math.pow(periodicFactor, p2) - 1;
            outputs = {
                effective: { value: effective, format: 'rate' },
                equivalent: { value: p1 * (Math.pow(1 + effective, 1 / p1) - 1), format: 'rate' }
            };
        } else if (type === 'futureValue') {
            const rate = read(form, 'rate') / 100;
            const periods = read(form, 'periods');
            const knownValue = mode === 'future' ? read(form, 'present') : read(form, 'future');
            if (!allFinite([knownValue, rate, periods])) return;
            const factor = Math.pow(1 + rate, periods);
            if (knownValue < 0 || periods < 0 || 1 + rate <= 0 || !Number.isFinite(factor) || factor <= 0) return showError(form, 'Revisa el valor, la tasa y el número de períodos.');
            outputs = mode === 'future'
                ? { future: { value: knownValue * factor } }
                : { present: { value: knownValue / factor } };
        } else if (type === 'compoundValueEquation') {
            const debtToday = read(form, 'debtToday');
            const optionalPair = (amountName, periodName) => {
                const amountText = form.elements.namedItem(amountName).value.trim();
                const periodText = form.elements.namedItem(periodName).value.trim();
                if (amountText === '' && periodText === '') return { amount: 0, period: 0, valid: true };
                if (amountText === '' || periodText === '') return { valid: false };
                const amount = Number(amountText);
                const period = Number(periodText);
                return { amount, period, valid: allFinite([amount, period]) };
            };
            const debt2 = optionalPair('debt2', 'month2');
            const payment2 = optionalPair('payment2', 'paymentMonth2');
            const payment1 = read(form, 'payment1');
            const paymentMonth1 = read(form, 'paymentMonth1');
            const rate = read(form, 'rate') / 100;
            const frequency = read(form, 'frequency');
            const focal = read(form, 'focal');
            const monthlyFactor = Math.pow(1 + rate / frequency, frequency / 12);
            if (!allFinite([debtToday, payment1, paymentMonth1, rate, frequency, focal])) return;
            if (!debt2.valid || !payment2.valid || [debtToday, debt2.amount, debt2.period, payment1, paymentMonth1, payment2.amount, payment2.period, focal].some(value => value < 0)
                || !Number.isInteger(frequency) || frequency <= 0 || rate < 0 || !Number.isFinite(monthlyFactor) || monthlyFactor <= 0) {
                return showError(form, 'Revisa los montos, períodos, la tasa y las capitalizaciones p.');
            }
            const equivalentDebts = debtToday * Math.pow(monthlyFactor, focal)
                + debt2.amount * Math.pow(monthlyFactor, focal - debt2.period);
            const equivalentPayments = payment1 * Math.pow(monthlyFactor, focal - paymentMonth1)
                + payment2.amount * Math.pow(monthlyFactor, focal - payment2.period);
            outputs = { balance: { value: equivalentDebts - equivalentPayments } };
        } else if (type === 'annuity') {
            const rent = read(form, 'rent');
            const rate = read(form, 'rate') / 100;
            const frequency = read(form, 'frequency');
            const years = read(form, 'years');
            const periodicRate = rate / frequency;
            if (!allFinite([rent, rate, frequency, years])) return;
            if (rent < 0 || !Number.isInteger(frequency) || frequency <= 0 || years < 0 || 1 + periodicRate <= 0) return showError(form, 'Revisa la renta, tasa, frecuencia y plazo.');
            const periods = years * frequency;
            const amount = periodicRate === 0
                ? rent * periods
                : rent * (Math.pow(1 + periodicRate, periods) - 1) / periodicRate;
            const present = periodicRate === 0
                ? rent * periods
                : rent * (1 - Math.pow(1 + periodicRate, -periods)) / periodicRate;
            outputs = { amount: { value: amount }, present: { value: present } };
        } else if (type === 'annuityTypes') {
            const rent = read(form, 'rent');
            const rate = read(form, 'rate') / 100;
            const frequency = read(form, 'frequency');
            if (!allFinite([rent, rate, frequency])) return;
            const periodicRate = rate / frequency;
            if (rent < 0 || !Number.isInteger(frequency) || frequency <= 0 || 1 + periodicRate <= 0) return showError(form, 'Revisa la renta, tasa y frecuencia.');
            const years = read(form, 'years');
            if (!Number.isFinite(years) || years < 0) return;
            const periods = years * frequency;
            let amount = periodicRate === 0
                ? rent * periods
                : rent * (Math.pow(1 + periodicRate, periods) - 1) / periodicRate;
            let present = periodicRate === 0
                ? rent * periods
                : rent * (1 - Math.pow(1 + periodicRate, -periods)) / periodicRate;
            if (mode === 'due') {
                amount *= 1 + periodicRate;
                present *= 1 + periodicRate;
            } else if (mode === 'deferred') {
                const delay = read(form, 'delay');
                if (!Number.isFinite(delay) || delay < 0) return;
                present *= Math.pow(1 + periodicRate, -delay);
            }
            outputs = { amount: { value: amount }, present: { value: present } };
        } else if (type === 'equivalentFlows' || type === 'valueFlows') {
            const flowResults = presentValueOfFlows(form, type === 'equivalentFlows');
            if (flowResults === null) return;
            if (flowResults.invalid) return showError(form, flowResults.reason || 'Revisa los montos, períodos y la tasa.');
            outputs = Object.fromEntries(Object.entries(flowResults).map(([key, value]) => [key, { value }]));
        } else if (type === 'debtBalance') {
            const debt1 = read(form, 'debt1');
            const month1 = read(form, 'month1');
            const debt2 = read(form, 'debt2');
            const month2 = read(form, 'month2');
            const payment = read(form, 'payment');
            const monthlyRate = read(form, 'rate') / 100 / 12;
            const focalMonth = read(form, 'focal');
            const inputs = [debt1, month1, debt2, month2, payment, monthlyRate, focalMonth];
            if (!allFinite(inputs)) return;
            if ([debt1, month1, debt2, month2, payment, monthlyRate, focalMonth].some(value => value < 0)) {
                return showError(form, 'Usa montos, períodos y tasas no negativos.');
            }
            const equivalentDebts = moveSimpleAmount(debt1, month1, focalMonth, monthlyRate)
                + moveSimpleAmount(debt2, month2, focalMonth, monthlyRate);
            const equivalentPayment = moveSimpleAmount(payment, 0, focalMonth, monthlyRate);
            outputs = { balance: { value: equivalentDebts - equivalentPayment } };
        } else if (type === 'datedBalance') {
            const deposit1 = read(form, 'deposit1');
            const depositDate1 = readDate(form, 'depositDate1');
            const deposit2 = read(form, 'deposit2');
            const depositDate2 = readDate(form, 'depositDate2');
            const withdrawal = read(form, 'withdrawal');
            const withdrawalDate = readDate(form, 'withdrawalDate');
            const rate = read(form, 'rate') / 100;
            const focalDate = readDate(form, 'focalDate');
            const values = [deposit1, depositDate1, deposit2, depositDate2, withdrawal, withdrawalDate, rate, focalDate];
            if (!allFinite(values)) return;
            if ([deposit1, deposit2, withdrawal, rate].some(value => value < 0)) {
                return showError(form, 'Ingresa montos y una tasa anual no negativos.');
            }
            const balance = moveSimpleAmountByDays(deposit1, depositDate1, focalDate, rate)
                + moveSimpleAmountByDays(deposit2, depositDate2, focalDate, rate)
                - moveSimpleAmountByDays(withdrawal, withdrawalDate, focalDate, rate);
            outputs = { balance: { value: balance } };
        } else if (type === 'gradient') {
            const base = read(form, 'base');
            const increment = read(form, 'gradient');
            const rate = read(form, 'rate') / 100;
            const periods = read(form, 'periods');
            if (!allFinite([base, increment, rate, periods])) return;
            if (base < 0 || periods < 1 || !Number.isInteger(periods) || 1 + rate <= 0) return showError(form, 'Revisa la renta, el incremento, la tasa y el número entero de pagos.');
            const basePresent = rate === 0
                ? base * periods
                : base * (1 - Math.pow(1 + rate, -periods)) / rate;
            let gradientPresent = 0;
            for (let period = 1; period <= periods; period++) {
                gradientPresent += increment * (period - 1) / Math.pow(1 + rate, period);
            }
            outputs = {
                base: { value: basePresent },
                gradient: { value: gradientPresent },
                total: { value: basePresent + gradientPresent }
            };
        } else if (type === 'gradientTypes') {
            const rate = read(form, 'rate') / 100;
            const periods = read(form, 'periods');
            if (!allFinite([rate, periods])) return;
            if (periods < 1 || !Number.isInteger(periods) || 1 + rate <= 0) return showError(form, 'El número de pagos debe ser entero y la tasa debe ser válida.');
            let present = 0;
            if (mode === 'arithmetic') {
                const basePayment = read(form, 'basePayment');
                const increment = read(form, 'gradient');
                if (!allFinite([basePayment, increment]) || basePayment < 0) return;
                const basePresent = rate === 0
                    ? basePayment * periods
                    : basePayment * (1 - Math.pow(1 + rate, -periods)) / rate;
                for (let period = 1; period <= periods; period++) {
                    present += increment * (period - 1) / Math.pow(1 + rate, period);
                }
                outputs = {
                    base: { value: basePresent },
                    gradient: { value: present },
                    total: { value: basePresent + present }
                };
            } else {
                const firstPayment = read(form, 'firstPayment');
                const growth = read(form, 'growth') / 100;
                if (!allFinite([firstPayment, growth]) || firstPayment < 0 || 1 + growth <= 0) return showError(form, 'Revisa R₁ y la tasa de crecimiento g.');
                for (let period = 1; period <= periods; period++) {
                    present += firstPayment * Math.pow(1 + growth, period - 1) / Math.pow(1 + rate, period);
                }
                outputs = { gradient: { value: present } };
            }
        }

        const resultValues = Object.values(outputs).map(result => result.value);
        if (!allFinite(resultValues)) return showError(form, 'El resultado no es finito. Revisa los datos ingresados.');
        clearError(form);
        writeOutputs(form, outputs);
    }

    const calculator = root.querySelector('[data-calculator]');
    if (calculator) {
        calculator.addEventListener('submit', event => event.preventDefault());
        calculator.addEventListener('input', () => updateCalculator(calculator));
        calculator.addEventListener('change', () => {
            setConditionalFields(calculator);
            updateCalculator(calculator);
        });
        resetResults(calculator);
        setConditionalFields(calculator);
        updateCalculator(calculator);
    }
})();
