JM.content.es.sections.push({ title: "Exámenes reales", lessons: ["exam-temperatures", "exam-shop", "exam-bus", "exam-rooms", "exam-names", "exam-sales"] });
JM.content.es.lessons.push(...[
  {
    "id": "exam-temperatures",
    "title": "Examen U1: temperaturas",
    "time": "20 min",
    "idea": "Un examen real de la Unidad 1: bucle for, contadores por rango, suma, máximo y mínimo con posición, todo en una sola pasada.",
    "theory": [
      {
        "title": "Entradas",
        "text": "N (cuántas) y luego N temperaturas enteras. Si N <= 0: error y fin."
      },
      {
        "title": "Salidas",
        "text": "Cuántas >30, <0 y entre 0 y 30; máxima y mínima con su posición; suma y media."
      },
      {
        "title": "Estado",
        "text": "Tres contadores, suma, máxima, mínima y sus posiciones. No hay array: se calcula mientras lees."
      }
    ],
    "exampleTitle": "El esqueleto",
    "exampleLead": "Empieza por aquí: las partes difíciles están marcadas.",
    "example": "import java.util.Scanner;\n\npublic class ExamenU1Temperaturas {\n    public static void main(String[] args) {\n        Scanner teclado = new Scanner(System.in);\n        // 1) Pide N y valida que sea > 0\n        // 2) for de 1 a N: lee t, cuéntala, súmala, actualiza máxima y mínima\n        // 3) Muestra los resultados\n        teclado.close();\n    }\n}",
    "explain": [
      "Lee el enunciado con calma: subraya entradas, salidas y qué hay que recordar.",
      "Construye por capas y ejecuta después de cada una."
    ],
    "task": [
      "Pide N (> 0); si no, muestra un error y termina.",
      "Lee N temperaturas enteras (pueden ser negativas).",
      "Cuenta las que son > 30, < 0 y entre 0 y 30 (ambos incluidos).",
      "Muestra máxima y mínima con la primera posición (1..N) donde aparecen.",
      "Muestra la suma total y la media como double."
    ],
    "think": "¿Qué tiene que recordar el programa mientras lee? ¿Qué pasa con la primera temperatura, cuando aún no hay máximo ni mínimo?",
    "steps": [
      "Lee N y valida. Ejecútalo.",
      "Dentro del for, lee t y cuéntala en su rango con if / else if / else.",
      "Suma t a la suma.",
      "Para el máximo y el mínimo: en la vuelta 1 se inicializan; en las demás, compara.",
      "Guarda la posición cuando cambie el máximo o el mínimo (con `>` y `<` estrictos se queda la primera).",
      "Fuera del bucle: media = (double) suma / n y muestra todo."
    ],
    "hints": [
      "En la primera vuelta (i == 1) la temperatura es a la vez máxima y mínima. Después compara con `>` y `<`.",
      "`if (i == 1 || t > maxima) { maxima = t; posMax = i; }` y lo mismo con `<` para la mínima."
    ],
    "recall": [
      {
        "do": "Máximo con su posición",
        "code": "if (i == 1 || t > maxima) {\n    maxima = t;\n    posMax = i;\n}"
      }
    ],
    "filename": "ExamenU1Temperaturas.java",
    "starter": "import java.util.Scanner;\n\npublic class ExamenU1Temperaturas {\n    public static void main(String[] args) {\n        Scanner teclado = new Scanner(System.in);\n        // 1) Pide N y valida que sea > 0\n        // 2) for de 1 a N: lee t, cuéntala, súmala, actualiza máxima y mínima\n        // 3) Muestra los resultados\n        teclado.close();\n    }\n}",
    "output": ">30: 2, <0: 1, entre 0 y 30: 2\nMáxima: 33 (posición 3)\nMínima: -4 (posición 2)\nSuma total: 92\nMedia: 18.4",
    "outputNote": "Ejemplo con 12, -4, 33, 18, 33: >30: 2, <0: 1, entre 0 y 30: 2; máxima 33 (posición 3); mínima -4 (posición 2); suma 92; media 18.4.",
    "solution": "import java.util.Scanner;\n\npublic class ExamenU1Temperaturas {\n    public static void main(String[] args) {\n        Scanner teclado = new Scanner(System.in);\n        System.out.print(\"¿Cuántas temperaturas vas a introducir? \");\n        int n = teclado.nextInt();\n        if (n <= 0) {\n            System.out.println(\"Error: N debe ser mayor que 0\");\n            teclado.close();\n            return;\n        }\n        int altas = 0, bajas = 0, normales = 0;\n        int suma = 0;\n        int maxima = 0, minima = 0;\n        int posMax = 0, posMin = 0;\n        for (int i = 1; i <= n; i++) {\n            System.out.print(\"t\" + i + \": \");\n            int t = teclado.nextInt();\n            if (t > 30) {\n                altas++;\n            } else if (t < 0) {\n                bajas++;\n            } else {\n                normales++;\n            }\n            suma += t;\n            if (i == 1 || t > maxima) {\n                maxima = t;\n                posMax = i;\n            }\n            if (i == 1 || t < minima) {\n                minima = t;\n                posMin = i;\n            }\n        }\n        double media = (double) suma / n;\n        System.out.println(\">30: \" + altas + \", <0: \" + bajas + \", entre 0 y 30: \" + normales);\n        System.out.println(\"Máxima: \" + maxima + \" (posición \" + posMax + \")\");\n        System.out.println(\"Mínima: \" + minima + \" (posición \" + posMin + \")\");\n        System.out.println(\"Suma total: \" + suma);\n        System.out.println(\"Media: \" + media);\n        teclado.close();\n    }\n}"
  },
  {
    "id": "exam-shop",
    "title": "Examen U1: tienda con menú",
    "time": "20 min",
    "idea": "Un menú que se repite con saldo, carrito y contadores. Es el esqueleto de muchos exámenes.",
    "theory": [
      {
        "title": "Entradas",
        "text": "Opción del menú (1 a 5) y, según la opción, un precio."
      },
      {
        "title": "Salidas",
        "text": "Mensajes de cada acción y el estado (saldo, carrito, añadidos, eliminados)."
      },
      {
        "title": "Estado",
        "text": "`saldo = 50`, `carrito`, `anadidos`, `eliminados`. Se declaran antes del bucle."
      }
    ],
    "exampleTitle": "El esqueleto",
    "exampleLead": "Empieza por aquí: las partes difíciles están marcadas.",
    "example": "import java.util.Scanner;\n\npublic class ExamenU1Tienda {\n    public static void main(String[] args) {\n        Scanner teclado = new Scanner(System.in);\n        double saldo = 50;\n        // Declara aquí carrito y los contadores\n        int opcion;\n        do {\n            System.out.println(\"1) Añadir  2) Quitar  3) Comprar  4) Ver  5) Salir\");\n            System.out.print(\"Opción: \");\n            opcion = teclado.nextInt();\n            switch (opcion) {\n                // case 1, 2, 3, 4: tu trabajo\n                case 5:\n                    System.out.println(\"Hasta pronto\");\n                    break;\n                default:\n                    System.out.println(\"Opción no válida\");\n            }\n        } while (opcion != 5);\n        teclado.close();\n    }\n}",
    "explain": [
      "Lee el enunciado con calma: subraya entradas, salidas y qué hay que recordar.",
      "Construye por capas y ejecuta después de cada una."
    ],
    "task": [
      "Saldo inicial 50 €. Repite un menú hasta elegir 5.",
      "(1) Añadir: pide el precio (> 0), súmalo al carrito y cuenta un añadido.",
      "(2) Quitar: pide el precio (> 0); resta del carrito sin dejarlo negativo y cuenta un eliminado.",
      "(3) Comprar: si el saldo alcanza, réstalo del saldo y vacía el carrito; si no, no compres.",
      "(4) Ver: saldo, carrito, añadidos y eliminados.",
      "(5) Salir. Una opción o un importe incorrectos muestran un mensaje y no cambian nada."
    ],
    "think": "¿Qué variables viven fuera del bucle? Para cada opción: ¿qué compruebo antes de cambiar algo?",
    "steps": [
      "Declara saldo, carrito y los dos contadores antes del do-while.",
      "Menú con la opción 5 y `default`. Ejecútalo.",
      "Opción 4 (ver) y 3 (comprar).",
      "Opción 1: valida el precio, suma y cuenta.",
      "Opción 2: tres casos: precio no válido, más que el carrito, o resta.",
      "Prueba todo, también valores incorrectos."
    ],
    "hints": [
      "La opción 2 tiene tres resultados: precio <= 0, precio > carrito, o se resta y se cuenta.",
      "`if (devolucion <= 0) {...} else if (devolucion > carrito) {...} else { carrito -= devolucion; eliminados++; }`"
    ],
    "recall": [
      {
        "do": "Comprobar antes de restar",
        "code": "if (devolucion > carrito) {\n    System.out.println(\"No puedes quitar más\");\n} else {\n    carrito -= devolucion;\n}"
      }
    ],
    "filename": "ExamenU1Tienda.java",
    "starter": "import java.util.Scanner;\n\npublic class ExamenU1Tienda {\n    public static void main(String[] args) {\n        Scanner teclado = new Scanner(System.in);\n        double saldo = 50;\n        // Declara aquí carrito y los contadores\n        int opcion;\n        do {\n            System.out.println(\"1) Añadir  2) Quitar  3) Comprar  4) Ver  5) Salir\");\n            System.out.print(\"Opción: \");\n            opcion = teclado.nextInt();\n            switch (opcion) {\n                // case 1, 2, 3, 4: tu trabajo\n                case 5:\n                    System.out.println(\"Hasta pronto\");\n                    break;\n                default:\n                    System.out.println(\"Opción no válida\");\n            }\n        } while (opcion != 5);\n        teclado.close();\n    }\n}",
    "output": "Producto añadido al carrito.\nProducto quitado del carrito.\nCompra realizada.\nSaldo restante: 47.5",
    "outputNote": "El ejemplo del enunciado resta del saldo al añadir; el texto dice que se resta en Finalizar compra. Aquí se sigue el texto. Confírmalo con el profe si dudas.",
    "solution": "import java.util.Scanner;\n\npublic class ExamenU1Tienda {\n    public static void main(String[] args) {\n        Scanner teclado = new Scanner(System.in);\n        double saldo = 50;\n        double carrito = 0;\n        int anadidos = 0, eliminados = 0;\n        int opcion;\n        do {\n            System.out.println(\"1) Añadir  2) Quitar  3) Comprar  4) Ver  5) Salir\");\n            System.out.print(\"Opción: \");\n            opcion = teclado.nextInt();\n            switch (opcion) {\n                case 1:\n                    System.out.print(\"Precio: \");\n                    double precio = teclado.nextDouble();\n                    if (precio <= 0) {\n                        System.out.println(\"El precio debe ser mayor que 0\");\n                    } else {\n                        carrito += precio;\n                        anadidos++;\n                        System.out.println(\"Producto añadido al carrito.\");\n                    }\n                    break;\n                case 2:\n                    System.out.print(\"Precio: \");\n                    double devolucion = teclado.nextDouble();\n                    if (devolucion <= 0) {\n                        System.out.println(\"El precio debe ser mayor que 0\");\n                    } else if (devolucion > carrito) {\n                        System.out.println(\"No puedes quitar más de lo que hay en el carrito\");\n                    } else {\n                        carrito -= devolucion;\n                        eliminados++;\n                        System.out.println(\"Producto quitado del carrito.\");\n                    }\n                    break;\n                case 3:\n                    if (carrito > saldo) {\n                        System.out.println(\"Saldo insuficiente, no se realiza la compra\");\n                    } else {\n                        saldo -= carrito;\n                        carrito = 0;\n                        System.out.println(\"Compra realizada.\");\n                        System.out.println(\"Saldo restante: \" + saldo);\n                    }\n                    break;\n                case 4:\n                    System.out.println(\"Saldo: \" + saldo + \" | Carrito: \" + carrito);\n                    System.out.println(\"Añadidos: \" + anadidos + \" | Eliminados: \" + eliminados);\n                    break;\n                case 5:\n                    System.out.println(\"Hasta pronto\");\n                    break;\n                default:\n                    System.out.println(\"Opción no válida\");\n            }\n        } while (opcion != 5);\n        teclado.close();\n    }\n}"
  },
  {
    "id": "exam-bus",
    "title": "Examen U1: tarifa de autobús",
    "time": "20 min",
    "idea": "Un cálculo en cadena: base, descuento, recargo, IVA y recibo. Se resuelve ordenando las fórmulas.",
    "theory": [
      {
        "title": "Entradas",
        "text": "Distancia (km >= 0), tipo (1 adulto, 2 estudiante, 3 jubilado), equipaje (1 sí, 0 no)."
      },
      {
        "title": "Salidas",
        "text": "Un recibo: distancia, base, descuento, recargo, base imponible, IVA y total."
      },
      {
        "title": "Orden de cálculo",
        "text": "base → descuento → recargo → base imponible → IVA → total. Una variable por paso."
      }
    ],
    "exampleTitle": "El esqueleto",
    "exampleLead": "Empieza por aquí: las partes difíciles están marcadas.",
    "example": "import java.util.Scanner;\n\npublic class ExamenU1Autobus {\n    public static void main(String[] args) {\n        Scanner teclado = new Scanner(System.in);\n        // 1) Lee y valida km, tipo y equipaje\n        // 2) base, descuento, recargo, imponible, iva, total\n        // 3) Muestra el recibo con printf(\"%.2f\")\n        teclado.close();\n    }\n}",
    "explain": [
      "Lee el enunciado con calma: subraya entradas, salidas y qué hay que recordar.",
      "Construye por capas y ejecuta después de cada una."
    ],
    "task": [
      "Lee km (>= 0), tipo (1 a 3) y equipaje (1 o 0), repitiendo si el dato es incorrecto.",
      "Base: 2 € hasta 10 km; más de 10 km: 2 € + 0,15 € por km adicional.",
      "Descuento: estudiante 20 %, jubilado 30 %, sobre la base.",
      "Equipaje especial: +5 €.",
      "Base imponible = base − descuento + recargo; IVA 21 %; total = base imponible + IVA.",
      "Muestra el recibo con dos decimales."
    ],
    "think": "Escribe las fórmulas en papel en orden. ¿De qué depende cada número: km, tipo o equipaje?",
    "steps": [
      "Lee y valida las tres entradas con do-while.",
      "Base con un if: km > 10 o no.",
      "Porcentaje de descuento con if / else if según el tipo.",
      "Recargo con un if.",
      "Imponible, IVA y total en tres líneas.",
      "Muestra todo con `printf(\"%.2f\")` y compara con el ejemplo: 25 km, estudiante, con equipaje = 10.16 €."
    ],
    "hints": [
      "Los kilómetros adicionales son `km - 10`, y solo cuentan si km > 10.",
      "`double descuento = base * porcentaje;` y `double imponible = base - descuento + recargo;`"
    ],
    "recall": [
      {
        "do": "Mostrar con dos decimales",
        "code": "System.out.printf(\"TOTAL: %.2f €%n\", total);"
      }
    ],
    "filename": "ExamenU1Autobus.java",
    "starter": "import java.util.Scanner;\n\npublic class ExamenU1Autobus {\n    public static void main(String[] args) {\n        Scanner teclado = new Scanner(System.in);\n        // 1) Lee y valida km, tipo y equipaje\n        // 2) base, descuento, recargo, imponible, iva, total\n        // 3) Muestra el recibo con printf(\"%.2f\")\n        teclado.close();\n    }\n}",
    "output": "--- RECIBO ---\nDistancia: 25 km\nBase: 4.25 €\nDescuento: -0.85 €\nEquipaje: +5.00 €\nBase imponible: 8.40 €\nIVA (21%): 1.76 €\nTOTAL: 10.16 €",
    "outputNote": "Prueba 25 km, tipo 2, equipaje 1: base 4.25, descuento -0.85, recargo 5, imponible 8.40, IVA 1.76, total 10.16.",
    "solution": "import java.util.Scanner;\n\npublic class ExamenU1Autobus {\n    public static void main(String[] args) {\n        Scanner teclado = new Scanner(System.in);\n        int km;\n        do {\n            System.out.print(\"Distancia: \");\n            km = teclado.nextInt();\n        } while (km < 0);\n        int tipo;\n        do {\n            System.out.print(\"Tipo (1 adulto, 2 estudiante, 3 jubilado): \");\n            tipo = teclado.nextInt();\n        } while (tipo < 1 || tipo > 3);\n        int equipaje;\n        do {\n            System.out.print(\"¿Equipaje especial? (1 sí, 0 no): \");\n            equipaje = teclado.nextInt();\n        } while (equipaje != 0 && equipaje != 1);\n\n        double base = 2;\n        if (km > 10) {\n            base = 2 + (km - 10) * 0.15;\n        }\n        double porcentaje = 0;\n        if (tipo == 2) {\n            porcentaje = 0.20;\n        } else if (tipo == 3) {\n            porcentaje = 0.30;\n        }\n        double descuento = base * porcentaje;\n        double recargo = 0;\n        if (equipaje == 1) {\n            recargo = 5;\n        }\n        double imponible = base - descuento + recargo;\n        double iva = imponible * 0.21;\n        double total = imponible + iva;\n\n        System.out.println(\"--- RECIBO ---\");\n        System.out.printf(\"Distancia: %d km%n\", km);\n        System.out.printf(\"Base: %.2f €%n\", base);\n        System.out.printf(\"Descuento: -%.2f €%n\", descuento);\n        System.out.printf(\"Equipaje: +%.2f €%n\", recargo);\n        System.out.printf(\"Base imponible: %.2f €%n\", imponible);\n        System.out.printf(\"IVA (21%%): %.2f €%n\", iva);\n        System.out.printf(\"TOTAL: %.2f €%n\", total);\n        teclado.close();\n    }\n}"
  },
  {
    "id": "exam-rooms",
    "title": "Recuperación U2: reserva de salas",
    "time": "20 min",
    "idea": "Programación modular con arrays paralelos: cada tarea del menú es un método con su propio trabajo.",
    "theory": [
      {
        "title": "Arrays paralelos",
        "text": "`salas[i]` y `reservadas[i]` hablan de la misma sala i."
      },
      {
        "title": "Métodos que devuelven",
        "text": "`reservarSala` y `liberarSala` devuelven `true` si cambiaron algo y `false` si no. El `main` decide el mensaje."
      },
      {
        "title": "main coordina",
        "text": "El `main` solo llama a métodos. Nada de lógica larga dentro."
      }
    ],
    "exampleTitle": "El esqueleto",
    "exampleLead": "Empieza por aquí: las partes difíciles están marcadas.",
    "example": "import java.util.Scanner;\n\npublic class ExamenU2Salas {\n    static Scanner teclado = new Scanner(System.in);\n\n    static int mostrarMenu() {\n        // muestra el menú, valida 1..5 y devuelve la opción\n        return 5;\n    }\n\n    // pedirIndiceSala, mostrarSalas, reservarSala, liberarSala, contarReservadas\n\n    public static void main(String[] args) {\n        String[] salas = {\"Sala Azul\", \"Sala Verde\", \"Sala Naranja\", \"Sala Biblioteca\", \"Sala Multimedia\"};\n        boolean[] reservadas = new boolean[5];\n        // do-while con switch que solo llama a los métodos\n    }\n}",
    "explain": [
      "Lee el enunciado con calma: subraya entradas, salidas y qué hay que recordar.",
      "Construye por capas y ejecuta después de cada una."
    ],
    "task": [
      "5 salas, todas libres al empezar (dos arrays: nombres y boolean reservadas).",
      "Menú: 1 listar, 2 reservar, 3 liberar, 4 contar reservadas, 5 terminar.",
      "Métodos obligatorios: mostrarMenu(), pedirIndiceSala(), mostrarSalas(...), reservarSala(...), liberarSala(...), contarReservadas(...).",
      "mostrarMenu valida 1..5; pedirIndiceSala valida 0..4.",
      "Reservar una reservada: error. Liberar una libre: aviso."
    ],
    "think": "¿Qué hace cada método y qué devuelve? Escribe las seis firmas antes de escribir el cuerpo.",
    "steps": [
      "Declara los dos arrays en `main`.",
      "Escribe mostrarMenu y pedirIndiceSala (do-while con validación).",
      "Escribe mostrarSalas con un for.",
      "Escribe reservarSala y liberarSala devolviendo boolean.",
      "Escribe contarReservadas con un contador.",
      "En `main`, un do-while con switch que solo llama a los métodos."
    ],
    "hints": [
      "reservarSala: `if (reservadas[indice]) return false; reservadas[indice] = true; return true;`",
      "En el switch: `if (reservarSala(reservadas, pedirIndiceSala())) { ...correcto... } else { ...error... }`"
    ],
    "recall": [
      {
        "do": "Método que devuelve boolean",
        "code": "static boolean reservarSala(boolean[] reservadas, int indice) {\n    if (reservadas[indice]) {\n        return false;\n    }\n    reservadas[indice] = true;\n    return true;\n}"
      }
    ],
    "filename": "ExamenU2Salas.java",
    "starter": "import java.util.Scanner;\n\npublic class ExamenU2Salas {\n    static Scanner teclado = new Scanner(System.in);\n\n    static int mostrarMenu() {\n        // muestra el menú, valida 1..5 y devuelve la opción\n        return 5;\n    }\n\n    // pedirIndiceSala, mostrarSalas, reservarSala, liberarSala, contarReservadas\n\n    public static void main(String[] args) {\n        String[] salas = {\"Sala Azul\", \"Sala Verde\", \"Sala Naranja\", \"Sala Biblioteca\", \"Sala Multimedia\"};\n        boolean[] reservadas = new boolean[5];\n        // do-while con switch que solo llama a los métodos\n    }\n}",
    "output": "Sala reservada correctamente.\nError: la sala ya se encuentra reservada.\nHay 1 salas reservadas.",
    "outputNote": "En el examen real los métodos van en una clase y el main en otra (paquetes principal y funcionalidades). Aquí están juntos para ejecutarlos en el navegador.",
    "solution": "import java.util.Scanner;\n\npublic class ExamenU2Salas {\n    static Scanner teclado = new Scanner(System.in);\n\n    static int mostrarMenu() {\n        int opcion;\n        do {\n            System.out.println(\"MENÚ DE OPCIONES\");\n            System.out.println(\"1. Ver listado de salas\");\n            System.out.println(\"2. Reservar sala\");\n            System.out.println(\"3. Liberar sala\");\n            System.out.println(\"4. Mostrar salas reservadas\");\n            System.out.println(\"5. Terminar\");\n            System.out.print(\"Elige una opción: \");\n            opcion = teclado.nextInt();\n        } while (opcion < 1 || opcion > 5);\n        return opcion;\n    }\n\n    static int pedirIndiceSala() {\n        int indice;\n        do {\n            System.out.print(\"Introduce el número de la sala (0-4): \");\n            indice = teclado.nextInt();\n        } while (indice < 0 || indice > 4);\n        return indice;\n    }\n\n    static void mostrarSalas(String[] salas, boolean[] reservadas) {\n        for (int i = 0; i < salas.length; i++) {\n            String estado = reservadas[i] ? \"Reservada\" : \"Libre\";\n            System.out.println(i + \" - \" + salas[i] + \" - \" + estado);\n        }\n    }\n\n    static boolean reservarSala(boolean[] reservadas, int indice) {\n        if (reservadas[indice]) {\n            return false;\n        }\n        reservadas[indice] = true;\n        return true;\n    }\n\n    static boolean liberarSala(boolean[] reservadas, int indice) {\n        if (!reservadas[indice]) {\n            return false;\n        }\n        reservadas[indice] = false;\n        return true;\n    }\n\n    static int contarReservadas(boolean[] reservadas) {\n        int cuenta = 0;\n        for (int i = 0; i < reservadas.length; i++) {\n            if (reservadas[i]) {\n                cuenta++;\n            }\n        }\n        return cuenta;\n    }\n\n    public static void main(String[] args) {\n        String[] salas = {\"Sala Azul\", \"Sala Verde\", \"Sala Naranja\", \"Sala Biblioteca\", \"Sala Multimedia\"};\n        boolean[] reservadas = new boolean[5];\n        int opcion;\n        do {\n            opcion = mostrarMenu();\n            switch (opcion) {\n                case 1:\n                    mostrarSalas(salas, reservadas);\n                    break;\n                case 2:\n                    if (reservarSala(reservadas, pedirIndiceSala())) {\n                        System.out.println(\"Sala reservada correctamente.\");\n                    } else {\n                        System.out.println(\"Error: la sala ya se encuentra reservada.\");\n                    }\n                    break;\n                case 3:\n                    if (liberarSala(reservadas, pedirIndiceSala())) {\n                        System.out.println(\"Sala liberada correctamente.\");\n                    } else {\n                        System.out.println(\"La sala ya se encuentra libre.\");\n                    }\n                    break;\n                case 4:\n                    System.out.println(\"Hay \" + contarReservadas(reservadas) + \" salas reservadas.\");\n                    break;\n                case 5:\n                    System.out.println(\"Fin del programa.\");\n                    break;\n            }\n        } while (opcion != 5);\n    }\n}"
  },
  {
    "id": "exam-names",
    "title": "Recuperación U2: normalizar nombres",
    "time": "20 min",
    "idea": "Strings: recorrer trozos de una frase, ignorar vacíos y reconstruir con mayúscula inicial.",
    "theory": [
      {
        "title": "Limpiar",
        "text": "`trim()` quita espacios de los extremos; `split(\" \")` separa por espacios y puede dejar trozos vacíos."
      },
      {
        "title": "Palabra real",
        "text": "Un trozo que no es vacío: `!p.isEmpty()`."
      },
      {
        "title": "Mayúscula inicial",
        "text": "`p.substring(0, 1).toUpperCase() + p.substring(1).toLowerCase()`."
      }
    ],
    "exampleTitle": "El esqueleto",
    "exampleLead": "Empieza por aquí: las partes difíciles están marcadas.",
    "example": "import java.util.Scanner;\n\npublic class ExamenU2Nombres {\n    public static void main(String[] args) {\n        Scanner teclado = new Scanner(System.in);\n        System.out.print(\"Introduce tu nombre completo: \");\n        String original = teclado.nextLine();\n        // 1) trim() y split(\" \")\n        // 2) for: salta los trozos vacíos, corrige mayúsculas, cuenta\n        // 3) Muestra original, palabras y corregido\n        teclado.close();\n    }\n}",
    "explain": [
      "Lee el enunciado con calma: subraya entradas, salidas y qué hay que recordar.",
      "Construye por capas y ejecuta después de cada una."
    ],
    "task": [
      "Lee un nombre completo con `nextLine()`.",
      "Quita los espacios sobrantes y deja un solo espacio entre palabras.",
      "Cada palabra con la inicial en mayúscula y el resto en minúscula.",
      "Cuenta las palabras reales.",
      "Muestra el nombre original, el número de palabras y el nombre corregido."
    ],
    "think": "Si separo la frase por espacios, ¿qué trozos son palabras y cuáles no?",
    "steps": [
      "Lee la línea con nextLine.",
      "`original.trim().split(\" \")` te da los trozos.",
      "Recorre los trozos con un for y salta los vacíos.",
      "Para cada palabra real, corrige las mayúsculas.",
      "Añade un espacio solo antes de la segunda palabra en adelante.",
      "Cuenta las palabras y muestra los tres datos."
    ],
    "hints": [
      "Dos espacios seguidos dejan un trozo vacío al separar. Compruébalo con `isEmpty()` y no lo cuentes.",
      "Pon el espacio antes de cada palabra salvo la primera: `if (palabras > 0) corregido += \" \";`"
    ],
    "recall": [
      {
        "do": "Poner la inicial en mayúscula",
        "code": "String bien = p.substring(0, 1).toUpperCase() + p.substring(1).toLowerCase();"
      }
    ],
    "filename": "ExamenU2Nombres.java",
    "starter": "import java.util.Scanner;\n\npublic class ExamenU2Nombres {\n    public static void main(String[] args) {\n        Scanner teclado = new Scanner(System.in);\n        System.out.print(\"Introduce tu nombre completo: \");\n        String original = teclado.nextLine();\n        // 1) trim() y split(\" \")\n        // 2) for: salta los trozos vacíos, corrige mayúsculas, cuenta\n        // 3) Muestra original, palabras y corregido\n        teclado.close();\n    }\n}",
    "output": "Nombre original:   aNA   maRÍA lóPEZ  gaRCÍA  \nNúmero de palabras reales: 4\nNombre corregido: Ana María López García",
    "outputNote": "Prueba con espacios al principio, al final y varios seguidos.",
    "solution": "import java.util.Scanner;\n\npublic class ExamenU2Nombres {\n    public static void main(String[] args) {\n        Scanner teclado = new Scanner(System.in);\n        System.out.print(\"Introduce tu nombre completo: \");\n        String original = teclado.nextLine();\n        String[] trozos = original.trim().split(\" \");\n        String corregido = \"\";\n        int palabras = 0;\n        for (int i = 0; i < trozos.length; i++) {\n            String p = trozos[i];\n            if (!p.isEmpty()) {\n                String bien = p.substring(0, 1).toUpperCase() + p.substring(1).toLowerCase();\n                if (palabras > 0) {\n                    corregido += \" \";\n                }\n                corregido += bien;\n                palabras++;\n            }\n        }\n        System.out.println(\"Nombre original: \" + original);\n        System.out.println(\"Número de palabras reales: \" + palabras);\n        System.out.println(\"Nombre corregido: \" + corregido);\n        teclado.close();\n    }\n}"
  },
  {
    "id": "exam-sales",
    "title": "Recuperación U2: ventas con arrays",
    "time": "20 min",
    "idea": "Un array bidimensional recorrido con dos bucles, más arrays paralelos para nombre, precio y estado.",
    "theory": [
      {
        "title": "El mismo índice",
        "text": "El producto i está en `nombres[i]`, `precios[i]`, `estados[i]` y `ventas[i]`."
      },
      {
        "title": "Dos bucles",
        "text": "Fuera: productos (filas). Dentro: días (columnas)."
      },
      {
        "title": "Acumulador por fila",
        "text": "El total de cada producto se pone a 0 al empezar cada fila."
      }
    ],
    "exampleTitle": "El esqueleto",
    "exampleLead": "Empieza por aquí: las partes difíciles están marcadas.",
    "example": "public class ExamenU2Ventas {\n    public static void main(String[] args) {\n        String[] nombres = {\"Teclado\", \"Ratón\", \"Monitor\"};\n        int[] precios = {20, 10, 150};\n        int[][] ventas = {\n            {3, 4, 2, 1, 5, 0, 2},\n            {8, 7, 5, 3, 6, 4, 2},\n            {1, 0, 2, 1, 0, 1, 0}\n        };\n        String[] estados = {\"\", \"\", \"\"};\n        String[] dias = {\"Lunes\", \"Martes\", \"Miércoles\", \"Jueves\", \"Viernes\", \"Sábado\", \"Domingo\"};\n        // for de productos, for de días, total, importe, estado\n    }\n}",
    "explain": [
      "Lee el enunciado con calma: subraya entradas, salidas y qué hay que recordar.",
      "Construye por capas y ejecuta después de cada una."
    ],
    "task": [
      "Recorre todos los productos.",
      "Suma las ventas de los 7 días de cada uno (total de unidades).",
      "Importe total = precio × unidades.",
      "Guarda en `estados[i]` \"ALTA\" si vendió 20 o más, \"BAJA\" si no.",
      "Muestra nombre, precio, cada día con su nombre, total, importe y estado.",
      "Debe funcionar con cualquier número de productos."
    ],
    "think": "¿Dónde pongo el total a 0: antes del bucle de productos o dentro, por cada producto?",
    "steps": [
      "Bucle for sobre `nombres.length`.",
      "Dentro, `int total = 0;` y muestra nombre y precio.",
      "Bucle interno sobre `ventas[i].length`: muestra `dias[j]` y suma.",
      "Después del bucle interno: estado con if (>= 20).",
      "Muestra total, importe y estado.",
      "Comprueba el producto con exactamente 20 unidades: debe ser ALTA."
    ],
    "hints": [
      "El total se declara dentro del bucle externo para que empiece en 0 con cada producto.",
      "`ventas[i][j]` es la venta del producto i el día j; `dias[j]` es el nombre de ese día."
    ],
    "recall": [
      {
        "do": "Recorrer una matriz",
        "code": "for (int i = 0; i < ventas.length; i++) {\n    for (int j = 0; j < ventas[i].length; j++) {\n        System.out.println(ventas[i][j]);\n    }\n}"
      }
    ],
    "filename": "ExamenU2Ventas.java",
    "starter": "public class ExamenU2Ventas {\n    public static void main(String[] args) {\n        String[] nombres = {\"Teclado\", \"Ratón\", \"Monitor\"};\n        int[] precios = {20, 10, 150};\n        int[][] ventas = {\n            {3, 4, 2, 1, 5, 0, 2},\n            {8, 7, 5, 3, 6, 4, 2},\n            {1, 0, 2, 1, 0, 1, 0}\n        };\n        String[] estados = {\"\", \"\", \"\"};\n        String[] dias = {\"Lunes\", \"Martes\", \"Miércoles\", \"Jueves\", \"Viernes\", \"Sábado\", \"Domingo\"};\n        // for de productos, for de días, total, importe, estado\n    }\n}",
    "output": "Producto: Teclado\nPrecio unidad: 20\nLunes: 3\n...\nTotal unidades: 17\nImporte total: 340\nEstado de ventas: BAJA",
    "outputNote": "Resultados esperados: Teclado 17 → 340 → BAJA; Ratón 35 → 350 → ALTA; Monitor 5 → 750 → BAJA.",
    "solution": "public class ExamenU2Ventas {\n    public static void main(String[] args) {\n        String[] nombres = {\"Teclado\", \"Ratón\", \"Monitor\"};\n        int[] precios = {20, 10, 150};\n        int[][] ventas = {\n            {3, 4, 2, 1, 5, 0, 2},\n            {8, 7, 5, 3, 6, 4, 2},\n            {1, 0, 2, 1, 0, 1, 0}\n        };\n        String[] estados = {\"\", \"\", \"\"};\n        String[] dias = {\"Lunes\", \"Martes\", \"Miércoles\", \"Jueves\", \"Viernes\", \"Sábado\", \"Domingo\"};\n\n        for (int i = 0; i < nombres.length; i++) {\n            int total = 0;\n            System.out.println(\"Producto: \" + nombres[i]);\n            System.out.println(\"Precio unidad: \" + precios[i]);\n            for (int j = 0; j < ventas[i].length; j++) {\n                System.out.println(dias[j] + \": \" + ventas[i][j]);\n                total += ventas[i][j];\n            }\n            if (total >= 20) {\n                estados[i] = \"ALTA\";\n            } else {\n                estados[i] = \"BAJA\";\n            }\n            System.out.println(\"Total unidades: \" + total);\n            System.out.println(\"Importe total: \" + precios[i] * total);\n            System.out.println(\"Estado de ventas: \" + estados[i]);\n            System.out.println();\n        }\n    }\n}"
  }
]);

JM.content.en.sections.push({ title: "Real exams", lessons: ["exam-temperatures", "exam-shop", "exam-bus", "exam-rooms", "exam-names", "exam-sales"] });
JM.content.en.lessons.push(...[
  {
    "id": "exam-temperatures",
    "title": "Exam U1: temperatures",
    "time": "20 min",
    "idea": "A real Unit 1 exam: a for loop, range counters, sum, maximum and minimum with position, all in a single pass.",
    "theory": [
      {
        "title": "Inputs",
        "text": "N (how many), then N integer temperatures. If N <= 0: error and stop."
      },
      {
        "title": "Outputs",
        "text": "How many are >30, <0 and from 0 to 30; maximum and minimum with position; sum and average."
      },
      {
        "title": "State",
        "text": "Three counters, sum, max, min and their positions. No array: compute while reading."
      }
    ],
    "exampleTitle": "The skeleton",
    "exampleLead": "Start here: the hard parts are marked.",
    "example": "import java.util.Scanner;\n\npublic class ExamenU1Temperaturas {\n    public static void main(String[] args) {\n        Scanner teclado = new Scanner(System.in);\n        // 1) Pide N y valida que sea > 0\n        // 2) for de 1 a N: lee t, cuéntala, súmala, actualiza máxima y mínima\n        // 3) Muestra los resultados\n        teclado.close();\n    }\n}",
    "explain": [
      "Read the statement slowly: underline inputs, outputs and what must be remembered.",
      "Build in layers and run after each one."
    ],
    "task": [
      "Ask for N (> 0); otherwise show an error and stop.",
      "Read N integer temperatures (they can be negative).",
      "Count how many are > 30, < 0 and between 0 and 30 (both included).",
      "Show the maximum and minimum with the first position (1..N) where they appear.",
      "Show the total sum and the average as a double."
    ],
    "think": "What must the program remember while reading? What happens with the first value, when there is no maximum or minimum yet?",
    "steps": [
      "Read N and validate. Run it.",
      "Inside the for loop, read t and count it with if / else if / else.",
      "Add t to the sum.",
      "For max and min: initialise them on pass 1; afterwards compare.",
      "Store the position when the max or min changes (strict `>` and `<` keep the first one).",
      "After the loop: average = (double) sum / n, then print everything."
    ],
    "hints": [
      "On the first pass (i == 1) the value is both max and min. After that compare with `>` and `<`.",
      "`if (i == 1 || t > maxima) { maxima = t; posMax = i; }` and the same with `<` for the minimum."
    ],
    "recall": [
      {
        "do": "Maximum with its position",
        "code": "if (i == 1 || t > maxima) {\n    maxima = t;\n    posMax = i;\n}"
      }
    ],
    "filename": "ExamenU1Temperaturas.java",
    "starter": "import java.util.Scanner;\n\npublic class ExamenU1Temperaturas {\n    public static void main(String[] args) {\n        Scanner teclado = new Scanner(System.in);\n        // 1) Pide N y valida que sea > 0\n        // 2) for de 1 a N: lee t, cuéntala, súmala, actualiza máxima y mínima\n        // 3) Muestra los resultados\n        teclado.close();\n    }\n}",
    "output": ">30: 2, <0: 1, entre 0 y 30: 2\nMáxima: 33 (posición 3)\nMínima: -4 (posición 2)\nSuma total: 92\nMedia: 18.4",
    "outputNote": "With 12, -4, 33, 18, 33: >30: 2, <0: 1, between 0 and 30: 2; max 33 (position 3); min -4 (position 2); sum 92; average 18.4.",
    "solution": "import java.util.Scanner;\n\npublic class ExamenU1Temperaturas {\n    public static void main(String[] args) {\n        Scanner teclado = new Scanner(System.in);\n        System.out.print(\"¿Cuántas temperaturas vas a introducir? \");\n        int n = teclado.nextInt();\n        if (n <= 0) {\n            System.out.println(\"Error: N debe ser mayor que 0\");\n            teclado.close();\n            return;\n        }\n        int altas = 0, bajas = 0, normales = 0;\n        int suma = 0;\n        int maxima = 0, minima = 0;\n        int posMax = 0, posMin = 0;\n        for (int i = 1; i <= n; i++) {\n            System.out.print(\"t\" + i + \": \");\n            int t = teclado.nextInt();\n            if (t > 30) {\n                altas++;\n            } else if (t < 0) {\n                bajas++;\n            } else {\n                normales++;\n            }\n            suma += t;\n            if (i == 1 || t > maxima) {\n                maxima = t;\n                posMax = i;\n            }\n            if (i == 1 || t < minima) {\n                minima = t;\n                posMin = i;\n            }\n        }\n        double media = (double) suma / n;\n        System.out.println(\">30: \" + altas + \", <0: \" + bajas + \", entre 0 y 30: \" + normales);\n        System.out.println(\"Máxima: \" + maxima + \" (posición \" + posMax + \")\");\n        System.out.println(\"Mínima: \" + minima + \" (posición \" + posMin + \")\");\n        System.out.println(\"Suma total: \" + suma);\n        System.out.println(\"Media: \" + media);\n        teclado.close();\n    }\n}"
  },
  {
    "id": "exam-shop",
    "title": "Exam U1: shop with a menu",
    "time": "20 min",
    "idea": "A repeating menu with balance, cart and counters. The skeleton of many exams.",
    "theory": [
      {
        "title": "Inputs",
        "text": "Menu option (1 to 5) and, depending on it, a price."
      },
      {
        "title": "Outputs",
        "text": "A message for each action and the status (balance, cart, added, removed)."
      },
      {
        "title": "State",
        "text": "`saldo = 50`, `carrito`, `anadidos`, `eliminados`, declared before the loop."
      }
    ],
    "exampleTitle": "The skeleton",
    "exampleLead": "Start here: the hard parts are marked.",
    "example": "import java.util.Scanner;\n\npublic class ExamenU1Tienda {\n    public static void main(String[] args) {\n        Scanner teclado = new Scanner(System.in);\n        double saldo = 50;\n        // Declara aquí carrito y los contadores\n        int opcion;\n        do {\n            System.out.println(\"1) Añadir  2) Quitar  3) Comprar  4) Ver  5) Salir\");\n            System.out.print(\"Opción: \");\n            opcion = teclado.nextInt();\n            switch (opcion) {\n                // case 1, 2, 3, 4: tu trabajo\n                case 5:\n                    System.out.println(\"Hasta pronto\");\n                    break;\n                default:\n                    System.out.println(\"Opción no válida\");\n            }\n        } while (opcion != 5);\n        teclado.close();\n    }\n}",
    "explain": [
      "Read the statement slowly: underline inputs, outputs and what must be remembered.",
      "Build in layers and run after each one."
    ],
    "task": [
      "Starting balance 50 €. Repeat a menu until 5.",
      "(1) Add: ask for a price (> 0), add it to the cart, count one added.",
      "(2) Remove: ask for a price (> 0); subtract from the cart without going negative, count one removed.",
      "(3) Buy: if the balance is enough, subtract from it and empty the cart; otherwise do not buy.",
      "(4) Show: balance, cart, added and removed.",
      "(5) Quit. A wrong option or amount shows a message and changes nothing."
    ],
    "think": "Which variables live outside the loop? For each option: what do I check before changing anything?",
    "steps": [
      "Declare balance, cart and both counters before the do-while.",
      "Menu with option 5 and `default`. Run it.",
      "Option 4 (show) and 3 (buy).",
      "Option 1: validate, add, count.",
      "Option 2: three cases: invalid price, more than the cart, or subtract.",
      "Test everything, including wrong values."
    ],
    "hints": [
      "Option 2 has three outcomes: price <= 0, price > cart, or subtract and count.",
      "`if (devolucion <= 0) {...} else if (devolucion > carrito) {...} else { carrito -= devolucion; eliminados++; }`"
    ],
    "recall": [
      {
        "do": "Check before subtracting",
        "code": "if (devolucion > carrito) {\n    System.out.println(\"No puedes quitar más\");\n} else {\n    carrito -= devolucion;\n}"
      }
    ],
    "filename": "ExamenU1Tienda.java",
    "starter": "import java.util.Scanner;\n\npublic class ExamenU1Tienda {\n    public static void main(String[] args) {\n        Scanner teclado = new Scanner(System.in);\n        double saldo = 50;\n        // Declara aquí carrito y los contadores\n        int opcion;\n        do {\n            System.out.println(\"1) Añadir  2) Quitar  3) Comprar  4) Ver  5) Salir\");\n            System.out.print(\"Opción: \");\n            opcion = teclado.nextInt();\n            switch (opcion) {\n                // case 1, 2, 3, 4: tu trabajo\n                case 5:\n                    System.out.println(\"Hasta pronto\");\n                    break;\n                default:\n                    System.out.println(\"Opción no válida\");\n            }\n        } while (opcion != 5);\n        teclado.close();\n    }\n}",
    "output": "Producto añadido al carrito.\nProducto quitado del carrito.\nCompra realizada.\nSaldo restante: 47.5",
    "outputNote": "The statement example subtracts from the balance when adding; the text says it happens on Buy. This solution follows the text. Ask the teacher if unsure.",
    "solution": "import java.util.Scanner;\n\npublic class ExamenU1Tienda {\n    public static void main(String[] args) {\n        Scanner teclado = new Scanner(System.in);\n        double saldo = 50;\n        double carrito = 0;\n        int anadidos = 0, eliminados = 0;\n        int opcion;\n        do {\n            System.out.println(\"1) Añadir  2) Quitar  3) Comprar  4) Ver  5) Salir\");\n            System.out.print(\"Opción: \");\n            opcion = teclado.nextInt();\n            switch (opcion) {\n                case 1:\n                    System.out.print(\"Precio: \");\n                    double precio = teclado.nextDouble();\n                    if (precio <= 0) {\n                        System.out.println(\"El precio debe ser mayor que 0\");\n                    } else {\n                        carrito += precio;\n                        anadidos++;\n                        System.out.println(\"Producto añadido al carrito.\");\n                    }\n                    break;\n                case 2:\n                    System.out.print(\"Precio: \");\n                    double devolucion = teclado.nextDouble();\n                    if (devolucion <= 0) {\n                        System.out.println(\"El precio debe ser mayor que 0\");\n                    } else if (devolucion > carrito) {\n                        System.out.println(\"No puedes quitar más de lo que hay en el carrito\");\n                    } else {\n                        carrito -= devolucion;\n                        eliminados++;\n                        System.out.println(\"Producto quitado del carrito.\");\n                    }\n                    break;\n                case 3:\n                    if (carrito > saldo) {\n                        System.out.println(\"Saldo insuficiente, no se realiza la compra\");\n                    } else {\n                        saldo -= carrito;\n                        carrito = 0;\n                        System.out.println(\"Compra realizada.\");\n                        System.out.println(\"Saldo restante: \" + saldo);\n                    }\n                    break;\n                case 4:\n                    System.out.println(\"Saldo: \" + saldo + \" | Carrito: \" + carrito);\n                    System.out.println(\"Añadidos: \" + anadidos + \" | Eliminados: \" + eliminados);\n                    break;\n                case 5:\n                    System.out.println(\"Hasta pronto\");\n                    break;\n                default:\n                    System.out.println(\"Opción no válida\");\n            }\n        } while (opcion != 5);\n        teclado.close();\n    }\n}"
  },
  {
    "id": "exam-bus",
    "title": "Exam U1: bus fare",
    "time": "20 min",
    "idea": "A chained calculation: base, discount, surcharge, VAT and receipt. Solve it by putting the formulas in order.",
    "theory": [
      {
        "title": "Inputs",
        "text": "Distance (km >= 0), type (1 adult, 2 student, 3 senior), luggage (1 yes, 0 no)."
      },
      {
        "title": "Outputs",
        "text": "A receipt: distance, base, discount, surcharge, taxable amount, VAT and total."
      },
      {
        "title": "Order",
        "text": "base → discount → surcharge → taxable amount → VAT → total. One variable per step."
      }
    ],
    "exampleTitle": "The skeleton",
    "exampleLead": "Start here: the hard parts are marked.",
    "example": "import java.util.Scanner;\n\npublic class ExamenU1Autobus {\n    public static void main(String[] args) {\n        Scanner teclado = new Scanner(System.in);\n        // 1) Lee y valida km, tipo y equipaje\n        // 2) base, descuento, recargo, imponible, iva, total\n        // 3) Muestra el recibo con printf(\"%.2f\")\n        teclado.close();\n    }\n}",
    "explain": [
      "Read the statement slowly: underline inputs, outputs and what must be remembered.",
      "Build in layers and run after each one."
    ],
    "task": [
      "Read km (>= 0), type (1 to 3) and luggage (1 or 0), repeating on wrong data.",
      "Base: 2 € up to 10 km; over 10 km: 2 € + 0.15 € per extra km.",
      "Discount on the base: student 20 %, senior 30 %.",
      "Special luggage: +5 €.",
      "Taxable = base − discount + surcharge; VAT 21 %; total = taxable + VAT.",
      "Print the receipt with two decimals."
    ],
    "think": "Write the formulas on paper in order. What does each number depend on: km, type or luggage?",
    "steps": [
      "Read and validate the three inputs with do-while.",
      "Base with one if: km > 10 or not.",
      "Discount percentage with if / else if by type.",
      "Surcharge with one if.",
      "Taxable, VAT and total in three lines.",
      "Print with `printf(\"%.2f\")` and compare with the example: 25 km, student, luggage = 10.16 €."
    ],
    "hints": [
      "The extra kilometres are `km - 10`, only when km > 10.",
      "`double descuento = base * porcentaje;` and `double imponible = base - descuento + recargo;`"
    ],
    "recall": [
      {
        "do": "Print with two decimals",
        "code": "System.out.printf(\"TOTAL: %.2f €%n\", total);"
      }
    ],
    "filename": "ExamenU1Autobus.java",
    "starter": "import java.util.Scanner;\n\npublic class ExamenU1Autobus {\n    public static void main(String[] args) {\n        Scanner teclado = new Scanner(System.in);\n        // 1) Lee y valida km, tipo y equipaje\n        // 2) base, descuento, recargo, imponible, iva, total\n        // 3) Muestra el recibo con printf(\"%.2f\")\n        teclado.close();\n    }\n}",
    "output": "--- RECIBO ---\nDistancia: 25 km\nBase: 4.25 €\nDescuento: -0.85 €\nEquipaje: +5.00 €\nBase imponible: 8.40 €\nIVA (21%): 1.76 €\nTOTAL: 10.16 €",
    "outputNote": "Try 25 km, type 2, luggage 1: base 4.25, discount -0.85, surcharge 5, taxable 8.40, VAT 1.76, total 10.16.",
    "solution": "import java.util.Scanner;\n\npublic class ExamenU1Autobus {\n    public static void main(String[] args) {\n        Scanner teclado = new Scanner(System.in);\n        int km;\n        do {\n            System.out.print(\"Distancia: \");\n            km = teclado.nextInt();\n        } while (km < 0);\n        int tipo;\n        do {\n            System.out.print(\"Tipo (1 adulto, 2 estudiante, 3 jubilado): \");\n            tipo = teclado.nextInt();\n        } while (tipo < 1 || tipo > 3);\n        int equipaje;\n        do {\n            System.out.print(\"¿Equipaje especial? (1 sí, 0 no): \");\n            equipaje = teclado.nextInt();\n        } while (equipaje != 0 && equipaje != 1);\n\n        double base = 2;\n        if (km > 10) {\n            base = 2 + (km - 10) * 0.15;\n        }\n        double porcentaje = 0;\n        if (tipo == 2) {\n            porcentaje = 0.20;\n        } else if (tipo == 3) {\n            porcentaje = 0.30;\n        }\n        double descuento = base * porcentaje;\n        double recargo = 0;\n        if (equipaje == 1) {\n            recargo = 5;\n        }\n        double imponible = base - descuento + recargo;\n        double iva = imponible * 0.21;\n        double total = imponible + iva;\n\n        System.out.println(\"--- RECIBO ---\");\n        System.out.printf(\"Distancia: %d km%n\", km);\n        System.out.printf(\"Base: %.2f €%n\", base);\n        System.out.printf(\"Descuento: -%.2f €%n\", descuento);\n        System.out.printf(\"Equipaje: +%.2f €%n\", recargo);\n        System.out.printf(\"Base imponible: %.2f €%n\", imponible);\n        System.out.printf(\"IVA (21%%): %.2f €%n\", iva);\n        System.out.printf(\"TOTAL: %.2f €%n\", total);\n        teclado.close();\n    }\n}"
  },
  {
    "id": "exam-rooms",
    "title": "Retake U2: room booking",
    "time": "20 min",
    "idea": "Modular programming with parallel arrays: each menu task is a method with its own job.",
    "theory": [
      {
        "title": "Parallel arrays",
        "text": "`salas[i]` and `reservadas[i]` describe the same room i."
      },
      {
        "title": "Returning methods",
        "text": "`reservarSala` and `liberarSala` return `true` if they changed something and `false` if not. `main` picks the message."
      },
      {
        "title": "main coordinates",
        "text": "`main` only calls methods. No long logic inside."
      }
    ],
    "exampleTitle": "The skeleton",
    "exampleLead": "Start here: the hard parts are marked.",
    "example": "import java.util.Scanner;\n\npublic class ExamenU2Salas {\n    static Scanner teclado = new Scanner(System.in);\n\n    static int mostrarMenu() {\n        // muestra el menú, valida 1..5 y devuelve la opción\n        return 5;\n    }\n\n    // pedirIndiceSala, mostrarSalas, reservarSala, liberarSala, contarReservadas\n\n    public static void main(String[] args) {\n        String[] salas = {\"Sala Azul\", \"Sala Verde\", \"Sala Naranja\", \"Sala Biblioteca\", \"Sala Multimedia\"};\n        boolean[] reservadas = new boolean[5];\n        // do-while con switch que solo llama a los métodos\n    }\n}",
    "explain": [
      "Read the statement slowly: underline inputs, outputs and what must be remembered.",
      "Build in layers and run after each one."
    ],
    "task": [
      "5 rooms, all free at the start (two arrays: names and boolean booked).",
      "Menu: 1 list, 2 book, 3 release, 4 count booked, 5 quit.",
      "Required methods: mostrarMenu(), pedirIndiceSala(), mostrarSalas(...), reservarSala(...), liberarSala(...), contarReservadas(...).",
      "mostrarMenu validates 1..5; pedirIndiceSala validates 0..4.",
      "Booking a booked room: error. Releasing a free room: notice."
    ],
    "think": "What does each method do and what does it return? Write the six signatures before the bodies.",
    "steps": [
      "Declare both arrays in `main`.",
      "Write mostrarMenu and pedirIndiceSala (do-while with validation).",
      "Write mostrarSalas with a for loop.",
      "Write reservarSala and liberarSala returning boolean.",
      "Write contarReservadas with a counter.",
      "In `main`, a do-while with a switch that only calls the methods."
    ],
    "hints": [
      "reservarSala: `if (reservadas[indice]) return false; reservadas[indice] = true; return true;`",
      "In the switch: `if (reservarSala(reservadas, pedirIndiceSala())) { ...ok... } else { ...error... }`"
    ],
    "recall": [
      {
        "do": "Method returning boolean",
        "code": "static boolean reservarSala(boolean[] reservadas, int indice) {\n    if (reservadas[indice]) {\n        return false;\n    }\n    reservadas[indice] = true;\n    return true;\n}"
      }
    ],
    "filename": "ExamenU2Salas.java",
    "starter": "import java.util.Scanner;\n\npublic class ExamenU2Salas {\n    static Scanner teclado = new Scanner(System.in);\n\n    static int mostrarMenu() {\n        // muestra el menú, valida 1..5 y devuelve la opción\n        return 5;\n    }\n\n    // pedirIndiceSala, mostrarSalas, reservarSala, liberarSala, contarReservadas\n\n    public static void main(String[] args) {\n        String[] salas = {\"Sala Azul\", \"Sala Verde\", \"Sala Naranja\", \"Sala Biblioteca\", \"Sala Multimedia\"};\n        boolean[] reservadas = new boolean[5];\n        // do-while con switch que solo llama a los métodos\n    }\n}",
    "output": "Sala reservada correctamente.\nError: la sala ya se encuentra reservada.\nHay 1 salas reservadas.",
    "outputNote": "In the real exam methods and main sit in two classes (packages principal and funcionalidades). Here they are together so they run in the browser.",
    "solution": "import java.util.Scanner;\n\npublic class ExamenU2Salas {\n    static Scanner teclado = new Scanner(System.in);\n\n    static int mostrarMenu() {\n        int opcion;\n        do {\n            System.out.println(\"MENÚ DE OPCIONES\");\n            System.out.println(\"1. Ver listado de salas\");\n            System.out.println(\"2. Reservar sala\");\n            System.out.println(\"3. Liberar sala\");\n            System.out.println(\"4. Mostrar salas reservadas\");\n            System.out.println(\"5. Terminar\");\n            System.out.print(\"Elige una opción: \");\n            opcion = teclado.nextInt();\n        } while (opcion < 1 || opcion > 5);\n        return opcion;\n    }\n\n    static int pedirIndiceSala() {\n        int indice;\n        do {\n            System.out.print(\"Introduce el número de la sala (0-4): \");\n            indice = teclado.nextInt();\n        } while (indice < 0 || indice > 4);\n        return indice;\n    }\n\n    static void mostrarSalas(String[] salas, boolean[] reservadas) {\n        for (int i = 0; i < salas.length; i++) {\n            String estado = reservadas[i] ? \"Reservada\" : \"Libre\";\n            System.out.println(i + \" - \" + salas[i] + \" - \" + estado);\n        }\n    }\n\n    static boolean reservarSala(boolean[] reservadas, int indice) {\n        if (reservadas[indice]) {\n            return false;\n        }\n        reservadas[indice] = true;\n        return true;\n    }\n\n    static boolean liberarSala(boolean[] reservadas, int indice) {\n        if (!reservadas[indice]) {\n            return false;\n        }\n        reservadas[indice] = false;\n        return true;\n    }\n\n    static int contarReservadas(boolean[] reservadas) {\n        int cuenta = 0;\n        for (int i = 0; i < reservadas.length; i++) {\n            if (reservadas[i]) {\n                cuenta++;\n            }\n        }\n        return cuenta;\n    }\n\n    public static void main(String[] args) {\n        String[] salas = {\"Sala Azul\", \"Sala Verde\", \"Sala Naranja\", \"Sala Biblioteca\", \"Sala Multimedia\"};\n        boolean[] reservadas = new boolean[5];\n        int opcion;\n        do {\n            opcion = mostrarMenu();\n            switch (opcion) {\n                case 1:\n                    mostrarSalas(salas, reservadas);\n                    break;\n                case 2:\n                    if (reservarSala(reservadas, pedirIndiceSala())) {\n                        System.out.println(\"Sala reservada correctamente.\");\n                    } else {\n                        System.out.println(\"Error: la sala ya se encuentra reservada.\");\n                    }\n                    break;\n                case 3:\n                    if (liberarSala(reservadas, pedirIndiceSala())) {\n                        System.out.println(\"Sala liberada correctamente.\");\n                    } else {\n                        System.out.println(\"La sala ya se encuentra libre.\");\n                    }\n                    break;\n                case 4:\n                    System.out.println(\"Hay \" + contarReservadas(reservadas) + \" salas reservadas.\");\n                    break;\n                case 5:\n                    System.out.println(\"Fin del programa.\");\n                    break;\n            }\n        } while (opcion != 5);\n    }\n}"
  },
  {
    "id": "exam-names",
    "title": "Retake U2: normalise names",
    "time": "20 min",
    "idea": "Strings: walk through the pieces of a sentence, skip empty ones and rebuild with a capital first letter.",
    "theory": [
      {
        "title": "Clean",
        "text": "`trim()` removes spaces at the ends; `split(\" \")` splits on spaces and may leave empty pieces."
      },
      {
        "title": "Real word",
        "text": "A piece that is not empty: `!p.isEmpty()`."
      },
      {
        "title": "Capital first letter",
        "text": "`p.substring(0, 1).toUpperCase() + p.substring(1).toLowerCase()`."
      }
    ],
    "exampleTitle": "The skeleton",
    "exampleLead": "Start here: the hard parts are marked.",
    "example": "import java.util.Scanner;\n\npublic class ExamenU2Nombres {\n    public static void main(String[] args) {\n        Scanner teclado = new Scanner(System.in);\n        System.out.print(\"Introduce tu nombre completo: \");\n        String original = teclado.nextLine();\n        // 1) trim() y split(\" \")\n        // 2) for: salta los trozos vacíos, corrige mayúsculas, cuenta\n        // 3) Muestra original, palabras y corregido\n        teclado.close();\n    }\n}",
    "explain": [
      "Read the statement slowly: underline inputs, outputs and what must be remembered.",
      "Build in layers and run after each one."
    ],
    "task": [
      "Read a full name with `nextLine()`.",
      "Remove extra spaces and leave one space between words.",
      "Each word with a capital first letter and the rest in lower case.",
      "Count the real words.",
      "Print the original name, the number of words and the corrected name."
    ],
    "think": "If I split the sentence on spaces, which pieces are words and which are not?",
    "steps": [
      "Read the line with nextLine.",
      "`original.trim().split(\" \")` gives the pieces.",
      "Loop through them with a for and skip the empty ones.",
      "For each real word, fix the capitals.",
      "Add a space only before the second word onwards.",
      "Count the words and print the three results."
    ],
    "hints": [
      "Two spaces in a row leave an empty piece when splitting. Check `isEmpty()` and do not count it.",
      "Put the space before every word except the first: `if (palabras > 0) corregido += \" \";`"
    ],
    "recall": [
      {
        "do": "Capitalise first letter",
        "code": "String bien = p.substring(0, 1).toUpperCase() + p.substring(1).toLowerCase();"
      }
    ],
    "filename": "ExamenU2Nombres.java",
    "starter": "import java.util.Scanner;\n\npublic class ExamenU2Nombres {\n    public static void main(String[] args) {\n        Scanner teclado = new Scanner(System.in);\n        System.out.print(\"Introduce tu nombre completo: \");\n        String original = teclado.nextLine();\n        // 1) trim() y split(\" \")\n        // 2) for: salta los trozos vacíos, corrige mayúsculas, cuenta\n        // 3) Muestra original, palabras y corregido\n        teclado.close();\n    }\n}",
    "output": "Nombre original:   aNA   maRÍA lóPEZ  gaRCÍA  \nNúmero de palabras reales: 4\nNombre corregido: Ana María López García",
    "outputNote": "Try leading spaces, trailing spaces and several in a row.",
    "solution": "import java.util.Scanner;\n\npublic class ExamenU2Nombres {\n    public static void main(String[] args) {\n        Scanner teclado = new Scanner(System.in);\n        System.out.print(\"Introduce tu nombre completo: \");\n        String original = teclado.nextLine();\n        String[] trozos = original.trim().split(\" \");\n        String corregido = \"\";\n        int palabras = 0;\n        for (int i = 0; i < trozos.length; i++) {\n            String p = trozos[i];\n            if (!p.isEmpty()) {\n                String bien = p.substring(0, 1).toUpperCase() + p.substring(1).toLowerCase();\n                if (palabras > 0) {\n                    corregido += \" \";\n                }\n                corregido += bien;\n                palabras++;\n            }\n        }\n        System.out.println(\"Nombre original: \" + original);\n        System.out.println(\"Número de palabras reales: \" + palabras);\n        System.out.println(\"Nombre corregido: \" + corregido);\n        teclado.close();\n    }\n}"
  },
  {
    "id": "exam-sales",
    "title": "Retake U2: sales with arrays",
    "time": "20 min",
    "idea": "A two-dimensional array walked with two loops, plus parallel arrays for name, price and status.",
    "theory": [
      {
        "title": "Same index",
        "text": "Product i is in `nombres[i]`, `precios[i]`, `estados[i]` and `ventas[i]`."
      },
      {
        "title": "Two loops",
        "text": "Outer: products (rows). Inner: days (columns)."
      },
      {
        "title": "Accumulator per row",
        "text": "Each product total is reset to 0 at the start of its row."
      }
    ],
    "exampleTitle": "The skeleton",
    "exampleLead": "Start here: the hard parts are marked.",
    "example": "public class ExamenU2Ventas {\n    public static void main(String[] args) {\n        String[] nombres = {\"Teclado\", \"Ratón\", \"Monitor\"};\n        int[] precios = {20, 10, 150};\n        int[][] ventas = {\n            {3, 4, 2, 1, 5, 0, 2},\n            {8, 7, 5, 3, 6, 4, 2},\n            {1, 0, 2, 1, 0, 1, 0}\n        };\n        String[] estados = {\"\", \"\", \"\"};\n        String[] dias = {\"Lunes\", \"Martes\", \"Miércoles\", \"Jueves\", \"Viernes\", \"Sábado\", \"Domingo\"};\n        // for de productos, for de días, total, importe, estado\n    }\n}",
    "explain": [
      "Read the statement slowly: underline inputs, outputs and what must be remembered.",
      "Build in layers and run after each one."
    ],
    "task": [
      "Walk through every product.",
      "Add the 7 days of sales of each one (total units).",
      "Total amount = price × units.",
      "Store \"ALTA\" in `estados[i]` if it sold 20 or more, \"BAJA\" otherwise.",
      "Print name, price, each day with its name, total, amount and status.",
      "It must work with any number of products."
    ],
    "think": "Where do I reset the total to 0: before the product loop or inside it, once per product?",
    "steps": [
      "A for loop over `nombres.length`.",
      "Inside, `int total = 0;` and print name and price.",
      "Inner loop over `ventas[i].length`: print `dias[j]` and add.",
      "After the inner loop: status with if (>= 20).",
      "Print total, amount and status.",
      "Check a product with exactly 20 units: it must be ALTA."
    ],
    "hints": [
      "Declare the total inside the outer loop so it starts at 0 for each product.",
      "`ventas[i][j]` is product i on day j; `dias[j]` is that day name."
    ],
    "recall": [
      {
        "do": "Walk through a matrix",
        "code": "for (int i = 0; i < ventas.length; i++) {\n    for (int j = 0; j < ventas[i].length; j++) {\n        System.out.println(ventas[i][j]);\n    }\n}"
      }
    ],
    "filename": "ExamenU2Ventas.java",
    "starter": "public class ExamenU2Ventas {\n    public static void main(String[] args) {\n        String[] nombres = {\"Teclado\", \"Ratón\", \"Monitor\"};\n        int[] precios = {20, 10, 150};\n        int[][] ventas = {\n            {3, 4, 2, 1, 5, 0, 2},\n            {8, 7, 5, 3, 6, 4, 2},\n            {1, 0, 2, 1, 0, 1, 0}\n        };\n        String[] estados = {\"\", \"\", \"\"};\n        String[] dias = {\"Lunes\", \"Martes\", \"Miércoles\", \"Jueves\", \"Viernes\", \"Sábado\", \"Domingo\"};\n        // for de productos, for de días, total, importe, estado\n    }\n}",
    "output": "Producto: Teclado\nPrecio unidad: 20\nLunes: 3\n...\nTotal unidades: 17\nImporte total: 340\nEstado de ventas: BAJA",
    "outputNote": "Expected: Teclado 17 → 340 → BAJA; Ratón 35 → 350 → ALTA; Monitor 5 → 750 → BAJA.",
    "solution": "public class ExamenU2Ventas {\n    public static void main(String[] args) {\n        String[] nombres = {\"Teclado\", \"Ratón\", \"Monitor\"};\n        int[] precios = {20, 10, 150};\n        int[][] ventas = {\n            {3, 4, 2, 1, 5, 0, 2},\n            {8, 7, 5, 3, 6, 4, 2},\n            {1, 0, 2, 1, 0, 1, 0}\n        };\n        String[] estados = {\"\", \"\", \"\"};\n        String[] dias = {\"Lunes\", \"Martes\", \"Miércoles\", \"Jueves\", \"Viernes\", \"Sábado\", \"Domingo\"};\n\n        for (int i = 0; i < nombres.length; i++) {\n            int total = 0;\n            System.out.println(\"Producto: \" + nombres[i]);\n            System.out.println(\"Precio unidad: \" + precios[i]);\n            for (int j = 0; j < ventas[i].length; j++) {\n                System.out.println(dias[j] + \": \" + ventas[i][j]);\n                total += ventas[i][j];\n            }\n            if (total >= 20) {\n                estados[i] = \"ALTA\";\n            } else {\n                estados[i] = \"BAJA\";\n            }\n            System.out.println(\"Total unidades: \" + total);\n            System.out.println(\"Importe total: \" + precios[i] * total);\n            System.out.println(\"Estado de ventas: \" + estados[i]);\n            System.out.println();\n        }\n    }\n}"
  }
]);

