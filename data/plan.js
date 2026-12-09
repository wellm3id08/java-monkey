// Plan por días. Fase A: base para la POO. Fase B: POO (examen a la vuelta de Navidad). Fase C: para junio.
// v: vídeos [título, duración, id de YouTube, idioma]. x: enlaces de práctica. check: ejercicio sin ayuda.
(() => {
  const doc = id => `https://docs.google.com/document/d/${id}/edit`;
  const D3 = doc('18SVErsH5CUWkBwQyhCfJidW3lTkbjCWX862TYOy5FXg');
  const D4 = doc('1L5uVSlm4PH1MUXSzodX3k0XpxTKDUgXIShw5BN8WqRM');
  const D5 = doc('1_pN667vAHz7cB3Uo9IKuW3yW-LSUwxvJ_L90bTv_Xng');
  const DA = doc('1rVRf7GrPNCizUQ2oEa5Pu6pHygl1PjGdcrm8r_IeZp4');
  const DS = doc('18Poy_YhIofs7f2mpb5MvXWUK8sTcWjQL6dBuBPRiH9A');
  const DM = doc('1h8fVcs35d_CtFZsidVOkDslw_7Z2A2kTsRLyyMa3TMc');
  const DP = doc('1Scw4p0oqHi9J68C2GKGYfKo1OrvOfacHvzK321IUH5g');
  const SOL = path => `https://github.com/mmorejondev/EjerciciosProgramacion2026/tree/main/${path}`;
  const ex = (es, en, u, sol) => ({ es, en, u, sol });

  JM.examDate = '2027-01-11';
  JM.phases = {
    A: { es: 'Base para la POO', en: 'Basics for OOP' },
    B: { es: 'Objetos: examen a la vuelta de Navidad', en: 'Objects: exam after Christmas' },
    C: { es: 'Para junio: recuperar U1 y U2', en: 'For June: retake units 1 and 2' },
  };

  JM.plan = [
    {
      id: 'd00', date: '2026-12-09', phase: 'A', kind: 'setup',
      title: { es: 'Preparar VS Code', en: 'Set up VS Code' },
      setup: true,
    },
    {
      id: 'd01', date: '2026-12-10', phase: 'A',
      title: { es: 'Tu primer programa', en: 'Your first program' },
      l: ['fundamentals', 'first-program'],
      check: { es: 'Escribe de memoria un programa que muestre tu nombre y tu ciudad en dos líneas.', en: 'From memory, write a program that prints your name and city on two lines.' },
    },
    {
      id: 'd02', date: '2026-12-11', phase: 'A',
      title: { es: 'Variables y tipos', en: 'Variables and types' },
      l: ['variables-constants', 'data-types'],
      v: [['Tipos de datos y variables', '7:54', 'l2mLP7P3jx4', 'es'], ['Variables', '12:00', 'so1iUWaLmKA', 'en']],
      x: [ex('Tema 3: ejercicios 48 a 411', 'Unit 3: exercises 48 to 411', D3, SOL('Unidad1/src/basicos'))],
      check: { es: 'Guarda tu edad y el año actual en variables y muestra en qué año naciste.', en: 'Store your age and the current year and print the year you were born.' },
    },
    {
      id: 'd03', date: '2026-12-12', phase: 'A',
      title: { es: 'Operaciones y Scanner', en: 'Operators and Scanner' },
      l: ['arithmetic-operators', 'scanner-input'],
      v: [['Entrada y salida por consola', '9:32', 'taSF09mPlcs', 'es'], ['Scanner', '8:02', 'wAEPokhj5Q4', 'en']],
      x: [ex('Tema 3: ejercicios 44 a 47', 'Unit 3: exercises 44 to 47', D3, SOL('Unidad1/src/basicos'))],
      check: { es: 'Pide dos números y muestra la suma, la resta, la multiplicación y el resto.', en: 'Ask for two numbers and print sum, difference, product and remainder.' },
    },
    {
      id: 'd04', date: '2026-12-13', phase: 'A', kind: 'review',
      title: { es: 'Repaso', en: 'Review' },
      check: { es: 'Pide un precio y muestra el precio con IVA (21 %).', en: 'Ask for a price and print it with 21 % VAT.' },
    },
    {
      id: 'd05', date: '2026-12-14', phase: 'A',
      title: { es: 'Comparar y combinar condiciones', en: 'Comparisons and logic' },
      l: ['comparisons', 'logical-operators'],
      v: [['5 minutos de condicionales', '5:47', 'IVl2snYt-qI', 'es']],
      check: { es: 'Pide una edad y muestra true si está entre 18 y 65 (ambos incluidos).', en: 'Ask for an age and print true if it is between 18 and 65 (inclusive).' },
    },
    {
      id: 'd06', date: '2026-12-15', phase: 'A',
      title: { es: 'if, else if, else', en: 'if, else if, else' },
      l: ['if-conditionals'],
      v: [['La sentencia if else', '12:12', 'jGfB6UzG-6A', 'es'], ['if', '6:12', 'MY03bt_0JQI', 'en']],
      x: [ex('Tema 4: ejercicios 541 a 545 y 551 a 554', 'Unit 4: exercises 541 to 554', D4, SOL('Unidad1/src/basicos'))],
      check: { es: 'Pide una nota y muestra Suspenso (< 5), Aprobado (< 7), Notable (< 9) o Sobresaliente.', en: 'Ask for a mark and print Fail (< 5), Pass (< 7), Good (< 9) or Excellent.' },
    },
    {
      id: 'd07', date: '2026-12-16', phase: 'A',
      title: { es: 'Leer un enunciado', en: 'Reading a statement' },
      l: ['think-read', 'think-words'],
      v: [['8 pasos para dominar algoritmos', '12:57', 'HaLLqlGn78M', 'es']],
      check: { es: 'Elige un ejercicio del tema 4 y escribe solo el análisis: ENTRADAS, SALIDAS, DATOS, REGLAS y un caso a mano.', en: 'Pick an exercise from unit 4 and write only the analysis: inputs, outputs, data, rules and one case by hand.' },
    },
    {
      id: 'd08', date: '2026-12-17', phase: 'A',
      title: { es: 'while y do-while', en: 'while and do-while' },
      l: ['while-loop', 'do-while-loop'],
      v: [['Ciclo while', '7:37', '8f_nVq7azoI', 'es'], ['Ciclo do while', '5:01', 't2R8ym8hjJ4', 'es'], ['while', '12:24', 'ZjHJrmYknrk', 'en']],
      x: [ex('Tema 5: ejercicios 611 a 617', 'Unit 5: exercises 611 to 617', D5, SOL('Unidad1/src/basicos'))],
      check: { es: 'Pide números hasta que escriba 0 y muestra cuántos ha escrito (sin contar el 0).', en: 'Ask for numbers until 0 and print how many were typed (not counting the 0).' },
    },
    {
      id: 'd09', date: '2026-12-18', phase: 'A',
      title: { es: 'for y tabla de seguimiento', en: 'for and trace tables' },
      l: ['for-loop', 'think-trace'],
      v: [['Ciclo for', '5:40', 'XW7LS1zwTME', 'es'], ['for', '4:10', 'Rn16ugyorX0', 'en']],
      x: [ex('Tema 5: ejercicios 631 a 639', 'Unit 5: exercises 631 to 639', D5, SOL('Unidad1/src/basicos'))],
      check: { es: 'Muestra la tabla de multiplicar de un número pedido. Antes, haz en papel la tabla de seguimiento de 3 vueltas.', en: 'Print the times table of a number. First, trace 3 iterations on paper.' },
    },
    {
      id: 'd10', date: '2026-12-19', phase: 'A',
      title: { es: 'Contar, sumar, el mayor', en: 'Count, add, largest' },
      l: ['counters-accumulators', 'max-min-position'],
      v: [['Acumuladores y contadores', '7:13', 'ldQ3fSq9m_I', 'es']],
      check: { es: 'Pide 5 números y muestra la suma, la media y el mayor.', en: 'Ask for 5 numbers and print the sum, the average and the largest.' },
    },
    {
      id: 'd11', date: '2026-12-20', phase: 'A', kind: 'sim',
      title: { es: 'Simulacro: examen U1', en: 'Mock exam: unit 1' },
      l: ['exam-temperatures'],
      x: [ex('Examen del curso anterior', 'Last year exam', 'https://www.craft.me/s/QjZMYhEqPxhQNe', SOL('Unidad1/src/examenes'))],
      check: { es: 'Un ejercicio del examen en 45 minutos, sin mirar la solución.', en: 'One exam exercise in 45 minutes without the solution.' },
    },
    {
      id: 'd12', date: '2026-12-21', phase: 'A',
      title: { es: 'Validar datos y switch', en: 'Validation and switch' },
      l: ['validate-input', 'switch-selection'],
      v: [['La sentencia switch', '8:29', 'T4X0C5bLM0A', 'es'], ['switch', '4:45', 'Om3qzMoaIUo', 'en']],
      check: { es: 'Pide un número del 1 al 7 (repite si no vale) y muestra el día de la semana con switch.', en: 'Ask for 1 to 7 (repeat if invalid) and print the weekday with switch.' },
    },
    {
      id: 'd13', date: '2026-12-22', phase: 'A',
      title: { es: 'Menús', en: 'Menus' },
      l: ['menu-loop'],
      check: { es: 'Menú con 3 opciones (sumar, restar, salir) que se repite hasta elegir salir.', en: 'Menu with 3 options (add, subtract, exit) repeated until exit.' },
    },
    {
      id: 'd14', date: '2026-12-23', phase: 'A',
      title: { es: 'Métodos', en: 'Methods' },
      l: ['java-methods', 'method-returns'],
      v: [['Métodos: parámetros y argumentos', '10:52', 'h43aGUwIJ50', 'es'], ['Métodos: retorno de valores', '11:13', 'kXZBe0OdD1A', 'es'], ['Methods', '11:04', 'v5p_SUfi710', 'en']],
      x: [ex('Tema 2.3: ejercicios 821 a 823 y 830 a 835', 'Unit 2.3: exercises 821 to 835', DM, SOL('Unidad2/src/programacionmodular'))],
      check: { es: 'Escribe un método esPar(int n) que devuelva boolean y úsalo en un for del 1 al 10.', en: 'Write isEven(int n) returning boolean and use it in a for from 1 to 10.' },
    },
    {
      id: 'd15', date: '2026-12-24', phase: 'A', kind: 'review',
      title: { es: 'Nochebuena: solo el repaso', en: 'Christmas Eve: review only' },
    },
    { id: 'd16', date: '2026-12-25', phase: 'A', kind: 'rest', title: { es: 'Navidad', en: 'Christmas' } },
    {
      id: 'd17', date: '2026-12-26', phase: 'A',
      title: { es: 'Arrays', en: 'Arrays' },
      l: ['one-dimensional-arrays'],
      v: [['Definición de arreglos', '11:04', 'AZc3hxMxl54', 'es'], ['Llenar un arreglo', '6:30', '79LOsYYZm_8', 'es'], ['Arrays', '6:26', 'ei_4Nt7XWOw', 'en']],
      x: [ex('Tema 2.1: ejercicios 71 a 76', 'Unit 2.1: exercises 71 to 76', DA, SOL('Unidad2/src/arrays'))],
      check: { es: 'Guarda 5 notas en un array y muestra la media y cuántas están aprobadas.', en: 'Store 5 marks in an array and print the average and how many passed.' },
    },
    {
      id: 'd18', date: '2026-12-27', phase: 'A',
      title: { es: 'Texto y enunciados largos', en: 'Text and long statements' },
      l: ['string-methods', 'think-translate'],
      v: [['Strings en Java', '8:56', 'OvafT2HL0uU', 'es'], ['String methods', '6:18', 'P9hEmbfdiuc', 'en']],
      x: [ex('Tema 2.2: ejercicios 719 a 723', 'Unit 2.2: exercises 719 to 723', DS, SOL('Unidad2/src/strings'))],
      check: { es: 'Pide un nombre y muestra cuántas letras tiene y si es igual a "Ana" (con equals).', en: 'Ask for a name and print its length and whether it equals "Ana" (with equals).' },
    },
    {
      id: 'd19', date: '2026-12-28', phase: 'A', kind: 'review',
      title: { es: 'Cuando te bloqueas + repaso', en: 'When stuck + review' },
      l: ['think-stuck'],
      check: { es: 'Rehaz sin mirar el ejercicio "sin mirar" del día 10.', en: 'Redo the day 10 exercise without looking.' },
    },
    {
      id: 'd20', date: '2026-12-29', phase: 'B',
      title: { es: 'Clases y objetos', en: 'Classes and objects' },
      l: ['poo-clase-objeto'],
      v: [['Conceptos de POO', '8:03', '-6BYa_x_QA0', 'es'], ['Creación de clases y objetos', '14:09', 'oMWrJwMPd6k', 'es']],
      x: [ex('Tema 3.1: ejercicio 1 (Rectángulo)', 'Unit 3.1: exercise 1', DP, SOL('Unidad3/src/ejerciciosunidad3'))],
      check: { es: 'Crea una clase Coche con marca y velocidad y un método acelerar() que sume 10 a la velocidad.', en: 'Create a Car class with brand and speed and an accelerate() method that adds 10.' },
    },
    {
      id: 'd21', date: '2026-12-30', phase: 'B',
      title: { es: 'Constructor y this', en: 'Constructor and this' },
      l: ['poo-constructor'],
      v: [['Método constructor', '11:41', '5EGS6lnghYE', 'es']],
      check: { es: 'Añade a Coche un constructor con la marca y crea dos coches distintos.', en: 'Add a constructor with the brand to Car and create two cars.' },
    },
    {
      id: 'd22', date: '2026-12-31', phase: 'B', kind: 'review',
      title: { es: 'Nochevieja: repaso corto', en: 'New Year Eve: short review' },
      check: { es: 'Rehaz el Rectángulo (ejercicio 1) sin mirar nada.', en: 'Redo the Rectangle (exercise 1) without looking.' },
    },
    { id: 'd23', date: '2027-01-01', phase: 'B', kind: 'rest', title: { es: 'Año nuevo', en: 'New Year' } },
    {
      id: 'd24', date: '2027-01-02', phase: 'B',
      title: { es: 'private, getters y setters', en: 'private, getters and setters' },
      l: ['poo-encapsulacion'],
      v: [['Modificadores de acceso', '8:12', 'OKzN91ldizs', 'es'], ['Encapsulamiento: getters y setters', '11:16', '8LyjCiuynKw', 'es']],
      x: [ex('Tema 3.1: ejercicio 7 (cuenta con validación)', 'Unit 3.1: exercise 7', DP)],
      check: { es: 'Pon private los atributos de Coche, añade getters y un setter que no acepte velocidad negativa.', en: 'Make Car attributes private, add getters and a setter that rejects negative speed.' },
    },
    {
      id: 'd25', date: '2027-01-03', phase: 'B',
      title: { es: 'Métodos que cambian el objeto', en: 'Methods that change the object' },
      l: ['poo-metodos-objeto'],
      x: [ex('Tema 3.1: ejercicio 2 (cuenta bancaria)', 'Unit 3.1: exercise 2', DP)],
      check: { es: 'Ejercicio 2 del tema (CuentaBancaria), sin mirar la lección.', en: 'Exercise 2 (bank account) without the lesson.' },
    },
    {
      id: 'd26', date: '2027-01-04', phase: 'B',
      title: { es: 'Array de objetos', en: 'Array of objects' },
      l: ['poo-array-objetos'],
      v: [['Ejercicio resuelto: el vehículo más barato', '20:11', 'EL68D2gmtz8', 'es']],
      x: [ex('Tema 3.1: ejercicios 3 (libros) y 5 (empleados)', 'Unit 3.1: exercises 3 and 5', DP)],
      check: { es: 'Ejercicio 3 del tema (tienda de libros), con búsqueda por título.', en: 'Exercise 3 (bookshop) with search by title.' },
    },
    {
      id: 'd27', date: '2027-01-05', phase: 'B',
      title: { es: 'static', en: 'static' },
      l: ['poo-static'],
      v: [['Miembros estáticos de una clase', '9:39', 'aiBzXQmtzrA', 'es']],
      check: { es: 'Añade a Coche un contador static de coches creados y muéstralo al final.', en: 'Add a static counter of created cars to Car and print it.' },
    },
    {
      id: 'd28', date: '2027-01-06', phase: 'B', kind: 'review',
      title: { es: 'Reyes: repaso', en: 'Epiphany: review' },
      check: { es: 'Rehaz el ejercicio 5 (gestor de empleados) sin mirar.', en: 'Redo exercise 5 (employees) without looking.' },
    },
    {
      id: 'd29', date: '2027-01-07', phase: 'B',
      title: { es: 'Paquetes y problema del curso', en: 'Packages and course problem' },
      l: ['poo-paquetes', 'poo-problema-curso'],
      x: [ex('Tema 3.1: ejercicio 6 (estudiantes y curso)', 'Unit 3.1: exercise 6', DP)],
      check: { es: 'Ejercicio 6 completo en VS Code.', en: 'Full exercise 6 in VS Code.' },
    },
    {
      id: 'd30', date: '2027-01-08', phase: 'B',
      title: { es: 'Problema de la biblioteca', en: 'Library problem' },
      l: ['poo-problema-biblioteca'],
      x: [ex('Tema 3.1: ejercicio 8 (biblioteca)', 'Unit 3.1: exercise 8', DP)],
      check: { es: 'Ejercicio 8 repartido en los 3 paquetes que pide el enunciado.', en: 'Exercise 8 split into the 3 packages.' },
    },
    {
      id: 'd31', date: '2027-01-09', phase: 'B', kind: 'sim',
      title: { es: 'Simulacro de POO', en: 'OOP mock exam' },
      x: [ex('Tema 3.1: ejercicios 4 (cafetería) y 8 bis', 'Unit 3.1: exercises 4 and 8 bis', DP)],
      check: { es: '90 minutos, sin apuntes ni soluciones, como en el examen.', en: '90 minutes, no notes or solutions, like the exam.' },
    },
    {
      id: 'd32', date: '2027-01-10', phase: 'B', kind: 'review',
      title: { es: 'Repasa lo que falló', en: 'Review your mistakes' },
      check: { es: 'Lee tus apuntes (N) y rehaz la parte del simulacro que no te salió.', en: 'Read your notes (N) and redo what failed in the mock exam.' },
    },
    {
      id: 'j1', phase: 'C',
      title: { es: 'Más control de bucles y texto', en: 'More loop control and text' },
      l: ['loop-control', 'advanced-control', 'text-and-letters', 'money-percentages', 'string-conversion'],
    },
    {
      id: 'j2', phase: 'C',
      title: { es: 'Recursividad', en: 'Recursion' },
      l: ['recursion'],
      v: [['Recursividad visual', '12:04', 'YwRjEOFxvO0', 'es'], ['Recursion', '5:59', 'ivl5-snqul8', 'en']],
      x: [ex('Tema 2.3: ejercicios 836 a 8315', 'Unit 2.3: exercises 836 to 8315', DM, SOL('Unidad2/src/programacionmodular'))],
    },
    {
      id: 'j3', phase: 'C',
      title: { es: 'Matrices', en: '2D arrays' },
      l: ['two-dimensional-arrays', 'final-project'],
      v: [['Arrays bidimensionales', '7:36', 'wotAsEa_ykA', 'es'], ['2D arrays', '8:06', 'alwukGslBG8', 'en']],
      x: [ex('Tema 2.1: ejercicios 713 a 717', 'Unit 2.1: exercises 713 to 717', DA, SOL('Unidad2/src/arrays'))],
    },
    {
      id: 'j4', phase: 'C',
      title: { es: 'Problemas de práctica', en: 'Practice problems' },
      l: ['problem-statistics', 'problem-menu', 'problem-tariff'],
    },
    {
      id: 'j5', phase: 'C', kind: 'sim',
      title: { es: 'Exámenes U1', en: 'Unit 1 exams' },
      l: ['exam-shop', 'exam-bus'],
      x: [ex('Examen del curso anterior 2', 'Last year exam 2', 'https://www.craft.me/s/Ls9z3WKECsJxSp', SOL('Unidad1/src/examenes'))],
    },
    {
      id: 'j6', phase: 'C', kind: 'sim',
      title: { es: 'Exámenes U2', en: 'Unit 2 exams' },
      l: ['exam-rooms', 'exam-names', 'exam-sales'],
      x: [
        ex('Examen U2 curso 2025', 'Unit 2 exam 2025', 'https://mmorejon.craft.me/ouze8ykxqIxrlg', SOL('Unidad2/src/examenunidad22025')),
        ex('Recuperación U2 mayo 2025', 'Unit 2 retake May 2025', 'https://www.craft.me/s/SQcs47Nu1V2eNh', SOL('Unidad2/src/examenunidad22026recuperacion')),
      ],
    },
  ];
})();
