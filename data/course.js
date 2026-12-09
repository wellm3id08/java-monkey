// Orden del curso, ejercicios de "predice la salida" y correcciones.
// Se carga después de es.js, en.js, exams.js, thinking.js y oop.js.
(() => {
  // 1. Predice la salida: un trozo de código corto y qué imprime. Sin Scanner, para poder hacerlo en papel.
  const predict = {
    'variables-constants': [
      { code: 'int a = 5;\nint b = a;\na = 10;\nSystem.out.println(a + " " + b);', out: '10 5', why: ['a = 5.', '`b = a` copia el 5 en b. b = 5.', 'a pasa a 10. b no cambia: guardó una copia.'] },
    ],
    'data-types': [
      { code: 'int x = 7 / 2;\ndouble y = 7 / 2;\ndouble z = 7.0 / 2;\nSystem.out.println(x + " " + y + " " + z);', out: '3 3.0 3.5', why: ['7 / 2 entre dos int da 3 (se pierde el decimal).', 'y: primero se calcula 7 / 2 = 3 y luego se guarda como 3.0.', 'z: 7.0 es double, así que la división da 3.5.'] },
    ],
    'arithmetic-operators': [
      { code: 'System.out.println(17 % 5);\nSystem.out.println(2 + 3 * 4);\nSystem.out.println((2 + 3) * 4);', out: '2\n14\n20', why: ['17 entre 5 cabe 3 veces (15) y sobran 2. `%` da lo que sobra.', 'La multiplicación va antes: 3 * 4 = 12, más 2 = 14.', 'El paréntesis va primero: 5 * 4 = 20.'] },
    ],
    comparisons: [
      { code: 'int n = 7;\nSystem.out.println(n >= 7);\nSystem.out.println(n < 7);\nSystem.out.println(n != 3);', out: 'true\nfalse\ntrue', why: ['7 >= 7: mayor o igual, sí.', '7 < 7: no.', '7 es distinto de 3: sí.'] },
    ],
    'logical-operators': [
      { code: 'int edad = 16;\nboolean carnet = true;\nSystem.out.println(edad >= 18 && carnet);\nSystem.out.println(edad >= 18 || carnet);\nSystem.out.println(!carnet);', out: 'false\ntrue\nfalse', why: ['edad >= 18 es false.', '`&&` necesita las dos verdaderas: false.', '`||` necesita una: carnet es true, así que true.', '`!` da la vuelta: !true es false.'] },
    ],
    'if-conditionals': [
      { code: 'int x = 15;\nif (x > 10) {\n    System.out.println("A");\n}\nif (x > 5) {\n    System.out.println("B");\n}', out: 'A\nB', why: ['Son dos `if` separados: Java comprueba los dos.', '15 > 10: sale A.', '15 > 5: sale B.', 'Con `else if` solo saldría A.'] },
      { code: 'int nota = 5;\nif (nota >= 9) {\n    System.out.println("Sobresaliente");\n} else if (nota >= 5) {\n    System.out.println("Aprobado");\n} else {\n    System.out.println("Suspenso");\n}', out: 'Aprobado', why: ['5 >= 9 no.', '5 >= 5 sí: sale Aprobado y no mira nada más.'] },
    ],
    'while-loop': [
      { code: 'int i = 1;\nwhile (i <= 3) {\n    System.out.println(i);\n    i++;\n}\nSystem.out.println("Fin " + i);', out: '1\n2\n3\nFin 4', why: ['i=1: 1 <= 3, imprime 1, i=2.', 'i=2: imprime 2, i=3.', 'i=3: imprime 3, i=4.', 'i=4: 4 <= 3 es falso, sale del bucle. Imprime Fin 4.'] },
    ],
    'do-while-loop': [
      { code: 'int n = 10;\ndo {\n    System.out.println(n);\n    n++;\n} while (n < 5);', out: '10', why: ['do-while ejecuta el bloque primero y pregunta después.', 'Imprime 10, n=11.', '11 < 5 es falso: termina. Se ejecutó una vez aunque la condición era falsa desde el principio.'] },
    ],
    'for-loop': [
      { code: 'for (int i = 10; i > 0; i -= 3) {\n    System.out.println(i);\n}', out: '10\n7\n4\n1', why: ['Empieza en 10 y resta 3 cada vuelta.', '10, 7, 4, 1.', 'Siguiente sería -2: -2 > 0 es falso, para.'] },
    ],
    'think-trace': [
      { code: 'int suma = 0;\nfor (int i = 1; i <= 4; i++) {\n    suma = suma + i;\n}\nSystem.out.println(suma);', out: '10', why: ['Tabla: i=1 suma=1 | i=2 suma=3 | i=3 suma=6 | i=4 suma=10.', 'i=5: 5 <= 4 falso, sale. Muestra 10.'] },
      { code: 'int x = 1;\nint vueltas = 0;\nwhile (x < 20) {\n    x = x * 3;\n    vueltas++;\n}\nSystem.out.println(x + " " + vueltas);', out: '27 3', why: ['x=1: 1 < 20, x=3, vueltas=1.', 'x=3: x=9, vueltas=2.', 'x=9: x=27, vueltas=3.', 'x=27: 27 < 20 falso. Muestra 27 3.'] },
    ],
    'counters-accumulators': [
      { code: 'int pares = 0;\nint suma = 0;\nfor (int i = 1; i <= 6; i++) {\n    if (i % 2 == 0) {\n        pares++;\n    } else {\n        suma += i;\n    }\n}\nSystem.out.println(pares + " " + suma);', out: '3 9', why: ['Pares (2, 4, 6): el contador llega a 3.', 'Impares (1, 3, 5) se suman: 9.'] },
    ],
    'max-min-position': [
      { code: 'int a = 4, b = 9, c = 2;\nint max = a;\nif (b > max) {\n    max = b;\n}\nif (c > max) {\n    max = c;\n}\nSystem.out.println(max);', out: '9', why: ['max empieza con el primero: 4.', '9 > 4: max = 9.', '2 > 9 no: max sigue en 9.'] },
    ],
    'switch-selection': [
      { code: 'int op = 2;\nswitch (op) {\n    case 1:\n        System.out.println("Uno");\n        break;\n    case 2:\n        System.out.println("Dos");\n    case 3:\n        System.out.println("Tres");\n        break;\n    default:\n        System.out.println("Otro");\n}', out: 'Dos\nTres', why: ['Entra por case 2 e imprime Dos.', 'No hay `break`, así que sigue por el case 3 e imprime Tres.', 'Ahí hay break: sale. Olvidar un break es un error típico de examen.'] },
    ],
    'java-methods': [
      { code: 'public class P {\n    static void linea(int n) {\n        for (int i = 0; i < n; i++) {\n            System.out.print("*");\n        }\n        System.out.println();\n    }\n\n    public static void main(String[] args) {\n        linea(3);\n        linea(1);\n    }\n}', out: '***\n*', why: ['`linea(3)`: n vale 3, imprime 3 asteriscos y salta de línea.', '`linea(1)`: n vale 1, imprime 1.'] },
    ],
    'method-returns': [
      { code: 'public class P {\n    static int doble(int x) {\n        return x * 2;\n    }\n\n    public static void main(String[] args) {\n        int r = doble(3) + doble(doble(1));\n        System.out.println(r);\n    }\n}', out: '10', why: ['doble(3) = 6.', 'doble(1) = 2, y doble(2) = 4.', '6 + 4 = 10.'] },
    ],
    'one-dimensional-arrays': [
      { code: 'int[] v = {3, 8, 1};\nv[1] = v[0] + v[2];\nSystem.out.println(v[1] + " " + v.length);', out: '4 3', why: ['Las posiciones empiezan en 0: v[0]=3, v[1]=8, v[2]=1.', 'v[1] = 3 + 1 = 4.', 'length es cuántos elementos hay: 3.'] },
      { code: 'int[] v = {5, 2, 7, 2};\nint cuenta = 0;\nfor (int i = 0; i < v.length; i++) {\n    if (v[i] == 2) {\n        cuenta++;\n    }\n}\nSystem.out.println(cuenta);', out: '2', why: ['Recorre las posiciones 0 a 3.', 'v[1] y v[3] valen 2: cuenta = 2.'] },
    ],
    'string-methods': [
      { code: 'String s = "Hola Mundo";\nSystem.out.println(s.length());\nSystem.out.println(s.charAt(0));\nSystem.out.println(s.toUpperCase());', out: '10\nH\nHOLA MUNDO', why: ['El espacio también cuenta: 10 caracteres.', '`charAt(0)` es el primer carácter.', '`toUpperCase()` devuelve el texto en mayúsculas.'] },
    ],
  };

  // 2. La lección de leer enunciados va después de if: ahora usa if de verdad y conceptos ya vistos.
  const thinkRead = {
    exampleLead: 'Enunciado: «Un cine vende entradas a 8 €. Los jueves hay un 25 % de descuento. Si compras 4 o más entradas, una es gratis. Muestra cuántas pagas y el total.»',
    example: `public class Demo40 {
    public static void main(String[] args) {
        // ENTRADAS: día (jueves = 4) y número de entradas
        // SALIDAS: entradas que se pagan y total
        // DATOS: precio = 8
        // REGLAS: 4 o más entradas, una gratis; jueves, -25 %
        // CASO A MANO: jueves y 5 entradas: pagas 4, 4 * 8 = 32, 32 * 0.75 = 24
        int dia = 4;
        int entradas = 5;
        double precio = 8;
        int pagadas = entradas;
        if (entradas >= 4) {
            pagadas = entradas - 1;
        }
        double total = pagadas * precio;
        if (dia == 4) {
            total = total * 0.75;
        }
        System.out.println("Pagas " + pagadas + " entradas: " + total + " €");
    }
}`,
    explain: [
      'Los comentarios son el análisis. Se escriben antes que el código.',
      'Cada REGLA es un `if`.',
      'CASO A MANO es la cuenta en papel. Si el programa da otro número, el fallo está en el código.',
    ],
    task: [
      'Enunciado: «Un gimnasio cobra 30 € al mes. Los menores de 25 años tienen un 20 % de descuento. Si se pagan 10 meses o más, hay un 10 % extra sobre el precio ya descontado. Muestra el total.»',
      'Escribe el análisis en comentarios y programa el caso de 22 años y 10 meses.',
    ],
    think: '¿Qué regla va primero? El 10 % se calcula sobre el precio que ya tiene el 20 % quitado.',
    steps: [
      'Rellena ENTRADAS, SALIDAS, DATOS, REGLAS y CASO A MANO.',
      'Declara `edad = 22`, `meses = 10` y `cuota = 30`.',
      'Un `if` por regla: menor de 25 quita el 20 %; 10 meses o más quita el 10 %.',
      'total = cuota * meses. Muéstralo.',
    ],
    hints: ['Quitar un 20 % es multiplicar por 0.8. Quitar un 10 % es multiplicar por 0.9.', '`if (edad < 25) { cuota = cuota * 0.8; }`'],
    starter: `public class Gimnasio {
    public static void main(String[] args) {
        // ENTRADAS:
        // SALIDAS:
        // DATOS:
        // REGLAS:
        // CASO A MANO:
        int edad = 22;
        int meses = 10;
        double cuota = 30;
    }
}`,
    output: 'Total a pagar: 216.0 €',
    outputNote: 'Con 22 años y 10 meses: 30 * 0.8 = 24, 24 * 0.9 = 21.6, por 10 = 216.',
    solution: `public class Gimnasio {
    public static void main(String[] args) {
        // ENTRADAS: edad y meses
        // SALIDAS: total a pagar
        // DATOS: cuota = 30 € al mes
        // REGLAS: menos de 25 años, -20 %; 10 meses o más, -10 % sobre lo ya descontado
        // CASO A MANO: 22 años y 10 meses: 30 * 0.8 = 24, 24 * 0.9 = 21.6, 21.6 * 10 = 216
        int edad = 22;
        int meses = 10;
        double cuota = 30;
        if (edad < 25) {
            cuota = cuota * 0.8;
        }
        if (meses >= 10) {
            cuota = cuota * 0.9;
        }
        double total = Math.round(cuota * meses * 100) / 100.0;
        System.out.println("Total a pagar: " + total + " €");
    }
}`,
  };

  // 3. Orden nuevo. Fase 1: lo mínimo que necesita la POO. Fase 2: POO. Fase 3: el resto, para junio.
  const order = [
    { es: 'Primeros pasos', en: 'First steps', ids: ['fundamentals', 'first-program'] },
    { es: 'Datos y entrada', en: 'Data and input', ids: ['variables-constants', 'data-types', 'arithmetic-operators', 'scanner-input'] },
    { es: 'Decisiones', en: 'Decisions', ids: ['comparisons', 'logical-operators', 'if-conditionals'] },
    { es: 'Leer enunciados', en: 'Reading statements', ids: ['think-read', 'think-words'] },
    { es: 'Bucles', en: 'Loops', ids: ['while-loop', 'do-while-loop', 'for-loop', 'think-trace', 'counters-accumulators', 'max-min-position', 'validate-input'] },
    { es: 'Menús', en: 'Menus', ids: ['switch-selection', 'menu-loop'] },
    { es: 'Métodos', en: 'Methods', ids: ['java-methods', 'method-returns'] },
    { es: 'Arrays y texto', en: 'Arrays and text', ids: ['one-dimensional-arrays', 'string-methods'] },
    { es: 'Del enunciado al código', en: 'From statement to code', ids: ['think-translate', 'think-stuck'] },
    { es: 'Objetos (Unidad 3)', en: 'Objects (Unit 3)', ids: JM.oopLessons.map(lesson => lesson.id) },
    { es: 'Para junio: más bucles y texto', en: 'For June: more loops and text', ids: ['loop-control', 'advanced-control', 'text-and-letters', 'money-percentages', 'string-conversion', 'programming-languages'] },
    { es: 'Para junio: métodos y arrays', en: 'For June: methods and arrays', ids: ['recursion', 'two-dimensional-arrays', 'final-project'] },
    { es: 'Para junio: problemas', en: 'For June: problems', ids: ['problem-statistics', 'problem-menu', 'problem-tariff'] },
    { es: 'Exámenes reales', en: 'Real exams', ids: ['exam-temperatures', 'exam-shop', 'exam-bus', 'exam-rooms', 'exam-names', 'exam-sales'] },
  ];

  for (const lang of ['es', 'en']) {
    const content = JM.content[lang];
    content.lessons.push(...JM.oopLessons.map(lesson => ({ ...lesson })));
    const byId = new Map(content.lessons.map(lesson => [lesson.id, lesson]));

    for (const [id, items] of Object.entries(predict)) if (byId.has(id)) byId.get(id).predict = items;
    if (lang === 'es') Object.assign(byId.get('think-read'), thinkRead);
    else {
      const read = byId.get('think-read');
      read.example = thinkRead.example;
      read.solution = thinkRead.solution;
      read.starter = thinkRead.starter;
    }

    content.sections = order.map(section => ({ title: section[lang], lessons: section.ids.filter(id => byId.has(id)) }));
    const placed = content.sections.flatMap(section => section.lessons);
    const rest = content.lessons.filter(lesson => !placed.includes(lesson.id));
    if (rest.length) content.sections.push({ title: lang === 'es' ? 'Otros' : 'Other', lessons: rest.map(lesson => lesson.id) });
    content.lessons = content.sections.flatMap(section => section.lessons).map(id => byId.get(id));
  }
})();
