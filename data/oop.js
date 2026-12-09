// Unidad 3: Programación Orientada a Objetos. Basado en "Unidad 3.1 Introducción a la POO" (Programación 1º DAW).
// Cada solución se ha compilado y ejecutado con JDK 21; la salida coincide con `output`.
(() => {
  const L = [];

  L.push({
    id: 'poo-clase-objeto',
    title: 'Clases y objetos',
    time: '10 min',
    idea: 'Una clase es un molde: dice qué datos tiene algo y qué sabe hacer. Un objeto es una cosa concreta hecha con ese molde, con sus propios valores.',
    theory: [
      { title: 'Molde y cosa', text: '`class Perro` describe cualquier perro, pero no crea ninguno. `new Perro()` crea un perro concreto. Con un solo molde puedes crear todos los perros que quieras.' },
      { title: 'Atributos', text: 'Son las variables que escribes dentro de la clase, fuera de cualquier método. Cada objeto tiene su propia copia: el nombre de un perro no es el nombre de otro.' },
      { title: 'Métodos', text: 'Son los métodos que ya conoces, pero **sin** `static` y dentro de la clase. Trabajan con los atributos del objeto que los llama.' },
      { title: 'El punto', text: '`p1.nombre` es el nombre de p1. `p1.ladrar()` hace ladrar a p1. Lo que va a la izquierda del punto dice **de qué objeto** hablas.' },
    ],
    theoryTable: {
      headers: ['Hasta ahora', 'Con objetos'],
      rows: [
        ['una variable suelta: `String nombre;`', 'un atributo dentro de una clase'],
        ['método `static` junto al main', 'método sin `static` dentro de la clase'],
        ['lo llamas así: `saludar();`', 'lo llamas así: `persona1.saludar();`'],
        ['cada dato en su variable', 'un objeto agrupa varios datos'],
      ],
    },
    theoryNote: 'En un mismo archivo pueden ir varias clases: una `public` (la que tiene el main y da nombre al archivo) y las demás sin `public`.',
    exampleTitle: 'Dos personas, un molde',
    exampleLead: 'La clase Persona no crea a nadie. Las dos personas nacen con `new`.',
    example: `class Persona {
    String nombre;
    int edad;

    void saludar() {
        System.out.println("Hola, soy " + nombre + " y tengo " + edad + " años");
    }
}

public class Demo50 {
    public static void main(String[] args) {
        Persona a = new Persona();
        a.nombre = "Ana";
        a.edad = 20;
        Persona b = new Persona();
        b.nombre = "Luis";
        b.edad = 31;
        a.saludar();
        b.saludar();
    }
}`,
    explain: [
      '`class Persona` solo describe: qué datos tiene (nombre, edad) y qué sabe hacer (saludar).',
      '`new Persona()` crea un objeto. `a` y `b` son dos personas distintas, cada una con sus datos.',
      '`a.saludar()` usa el nombre de a; `b.saludar()` usa el de b. El método es el mismo, los datos no.',
    ],
    predict: [
      {
        code: `class Contador {
    int valor;

    void sumar() {
        valor = valor + 1;
    }
}

public class P {
    public static void main(String[] args) {
        Contador a = new Contador();
        Contador b = new Contador();
        a.sumar();
        a.sumar();
        b.sumar();
        System.out.println(a.valor + " " + b.valor);
    }
}`,
        out: '2 1',
        why: ['`a` y `b` empiezan con valor 0 (un int sin valor empieza en 0).', '`a.sumar()` dos veces: a.valor pasa a 1 y luego a 2.', '`b.sumar()` una vez: b.valor pasa a 1. El valor de a no cambia: cada objeto tiene el suyo.'],
      },
    ],
    task: 'Crea una clase `Rectangulo` con los atributos `ancho` y `alto` (enteros) y un método `area()` que devuelva ancho por alto. En el main crea un rectángulo de 7 por 5 y muestra su área.',
    think: '¿Qué datos tiene un rectángulo? ¿Qué sabe calcular? Si el método ya tiene los atributos del objeto, ¿necesita parámetros?',
    steps: [
      'Escribe `class Rectangulo` con dos atributos `int`.',
      'Añade el método `int area()` que haga `return ancho * alto;`.',
      'En el main crea el objeto: `Rectangulo r = new Rectangulo();`.',
      'Dale valores: `r.ancho = 7;` y `r.alto = 5;`.',
      'Muestra `r.area()`.',
    ],
    hints: [
      'El método `area()` no lleva `static` ni parámetros: usa los atributos del propio objeto.',
      '`System.out.println("Área: " + r.area());`',
    ],
    recall: [
      { do: 'Clase con atributos y un método', code: 'class Perro {\n    String nombre;\n\n    void ladrar() {\n        System.out.println(nombre + ": guau");\n    }\n}' },
      { do: 'Crear un objeto y usarlo', code: 'Perro p = new Perro();\np.nombre = "Toby";\np.ladrar();' },
    ],
    filename: 'Rectangulos.java',
    starter: `class Rectangulo {
    // atributos: ancho y alto

    // método area()
}

public class Rectangulos {
    public static void main(String[] args) {
        // crea un rectángulo de 7 por 5 y muestra su área
    }
}`,
    output: 'Área: 35',
    outputNote: 'Con 7 por 5 debe mostrar Área: 35.',
    solution: `class Rectangulo {
    int ancho;
    int alto;

    int area() {
        return ancho * alto;
    }
}

public class Rectangulos {
    public static void main(String[] args) {
        Rectangulo r = new Rectangulo();
        r.ancho = 7;
        r.alto = 5;
        System.out.println("Área: " + r.area());
    }
}`,
  });

  L.push({
    id: 'poo-constructor',
    title: 'El constructor y this',
    time: '10 min',
    idea: 'El constructor da valores al objeto en el momento de crearlo. Así no se te olvida ninguno.',
    theory: [
      { title: 'Qué es', text: 'Un método especial con el **mismo nombre que la clase** y **sin tipo de retorno** (ni siquiera `void`). Se ejecuta solo cuando haces `new`.' },
      { title: 'Con parámetros', text: '`new Persona("Ana", 20)` pasa "Ana" y 20 al constructor, y el constructor los guarda en los atributos.' },
      { title: 'this', text: 'Si el parámetro se llama igual que el atributo, `this.nombre` es el atributo del objeto y `nombre` es el parámetro. `this.nombre = nombre;` se lee: guarda el parámetro en mi atributo.' },
      { title: 'El constructor vacío desaparece', text: 'Si no escribes ningún constructor, Java te regala `new Persona()`. Si escribes uno con parámetros, ese regalo desaparece. Si también lo quieres, escríbelo: `public Persona() { }`.' },
    ],
    exampleTitle: 'Dos constructores',
    exampleLead: 'Una clase puede tener varios constructores si cambian sus parámetros.',
    example: `class Persona {
    String nombre;
    int edad;

    public Persona(String nombre, int edad) {
        this.nombre = nombre;
        this.edad = edad;
    }

    public Persona() {
    }

    void saludar() {
        System.out.println("Hola, soy " + nombre + " (" + edad + ")");
    }
}

public class Demo51 {
    public static void main(String[] args) {
        Persona a = new Persona("Manolo", 72);
        Persona b = new Persona();
        a.saludar();
        b.saludar();
    }
}`,
    explain: [
      '`a` usa el constructor de dos parámetros: sale Hola, soy Manolo (72).',
      '`b` usa el constructor vacío: los atributos se quedan con su valor por defecto. Sale Hola, soy null (0).',
      'Valores por defecto: `String` es null, `int` es 0, `double` es 0.0 y `boolean` es false.',
    ],
    predict: [
      {
        code: `class Caja {
    int peso;

    public Caja(int peso) {
        peso = peso;
    }
}

public class P {
    public static void main(String[] args) {
        Caja c = new Caja(8);
        System.out.println(c.peso);
    }
}`,
        out: '0',
        why: ['Dentro del constructor, `peso` es siempre el parámetro.', '`peso = peso;` copia el parámetro en sí mismo. El atributo no se toca.', 'El atributo sigue con su valor por defecto: 0. Por eso hace falta `this.peso = peso;`.'],
      },
    ],
    task: 'Amplía `Rectangulo`: añade un constructor `Rectangulo(int ancho, int alto)` y un método `perimetro()`. En el main crea dos rectángulos (7 por 5 y 2 por 3) y muestra el área y el perímetro de cada uno.',
    think: '¿Qué tiene que hacer el constructor con sus dos parámetros? ¿Cuál es la fórmula del perímetro?',
    steps: [
      'Escribe el constructor con el nombre de la clase y sin tipo de retorno.',
      'Dentro, guarda cada parámetro con `this.ancho = ancho;` y `this.alto = alto;`.',
      'Añade `int perimetro()` que devuelva `2 * ancho + 2 * alto`.',
      'En el main crea los dos rectángulos con `new Rectangulo(7, 5)` y `new Rectangulo(2, 3)`.',
      'Muestra una línea por rectángulo.',
    ],
    hints: [
      'Sin `this`, `ancho = ancho;` no guarda nada en el atributo.',
      '`System.out.println("7x5: área " + r1.area() + ", perímetro " + r1.perimetro());`',
    ],
    recall: [
      { do: 'Constructor que guarda sus parámetros', code: 'public Perro(String nombre, int edad) {\n    this.nombre = nombre;\n    this.edad = edad;\n}' },
      { do: 'Crear un objeto con el constructor', code: 'Perro p = new Perro("Toby", 3);' },
    ],
    filename: 'Rectangulos2.java',
    starter: `class Rectangulo {
    int ancho;
    int alto;

    // constructor con ancho y alto

    int area() {
        return ancho * alto;
    }

    // método perimetro()
}

public class Rectangulos2 {
    public static void main(String[] args) {
        // crea un rectángulo de 7x5 y otro de 2x3
        // muestra el área y el perímetro de cada uno
    }
}`,
    output: '7x5: área 35, perímetro 24\n2x3: área 6, perímetro 10',
    outputNote: 'Debe mostrar dos líneas: 7x5 con área 35 y perímetro 24, y 2x3 con área 6 y perímetro 10.',
    solution: `class Rectangulo {
    int ancho;
    int alto;

    public Rectangulo(int ancho, int alto) {
        this.ancho = ancho;
        this.alto = alto;
    }

    int area() {
        return ancho * alto;
    }

    int perimetro() {
        return 2 * ancho + 2 * alto;
    }
}

public class Rectangulos2 {
    public static void main(String[] args) {
        Rectangulo r1 = new Rectangulo(7, 5);
        Rectangulo r2 = new Rectangulo(2, 3);
        System.out.println("7x5: área " + r1.area() + ", perímetro " + r1.perimetro());
        System.out.println("2x3: área " + r2.area() + ", perímetro " + r2.perimetro());
    }
}`,
  });

  L.push({
    id: 'poo-encapsulacion',
    title: 'private, getters y setters',
    time: '12 min',
    idea: 'Los atributos se ponen `private` para que nadie los cambie desde fuera. Para leerlos y cambiarlos se usan métodos, y en ellos compruebas que el valor tenga sentido.',
    theory: [
      { title: 'private', text: 'Un atributo `private` solo se puede usar dentro de su clase. Desde el main, `c.saldo = -500;` da error al compilar.' },
      { title: 'Getter', text: 'Un método que devuelve el valor: `public double getSaldo() { return saldo; }`. El nombre es get + el atributo con la primera letra en mayúscula.' },
      { title: 'Setter', text: 'Un método que cambia el valor: `public void setSaldo(double saldo)`. Aquí va el `if` que valida: si el valor no vale, muestra un mensaje y **no** lo cambia.' },
      { title: 'Para qué sirve', text: 'La clase se protege sola. Aunque el main quiera dejar un saldo negativo, no puede.' },
    ],
    exampleTitle: 'Una cuenta que no acepta saldo negativo',
    exampleLead: 'El constructor también usa el setter, así la validación está en un solo sitio.',
    example: `class Cuenta {
    private String titular;
    private double saldo;

    public Cuenta(String titular, double saldo) {
        this.titular = titular;
        setSaldo(saldo);
    }

    public String getTitular() {
        return titular;
    }

    public double getSaldo() {
        return saldo;
    }

    public void setSaldo(double saldo) {
        if (saldo >= 0) {
            this.saldo = saldo;
        } else {
            System.out.println("Error: saldo negativo");
        }
    }
}

public class Demo52 {
    public static void main(String[] args) {
        Cuenta c = new Cuenta("Ana", 100);
        c.setSaldo(-50);
        System.out.println(c.getTitular() + " tiene " + c.getSaldo());
        c.setSaldo(250);
        System.out.println(c.getTitular() + " tiene " + c.getSaldo());
    }
}`,
    explain: [
      '`setSaldo(-50)` no pasa el `if`: muestra el error y el saldo sigue en 100.0.',
      '`setSaldo(250)` sí lo pasa: el saldo cambia a 250.0.',
      'Desde el main no se puede escribir `c.saldo`: hay que usar `c.getSaldo()`.',
    ],
    predict: [
      {
        code: `class Termo {
    private int grados;

    public void setGrados(int grados) {
        if (grados >= 0 && grados <= 100) {
            this.grados = grados;
        }
    }

    public int getGrados() {
        return grados;
    }
}

public class P {
    public static void main(String[] args) {
        Termo t = new Termo();
        t.setGrados(40);
        t.setGrados(150);
        t.setGrados(-5);
        System.out.println(t.getGrados());
    }
}`,
        out: '40',
        why: ['grados empieza en 0.', '`setGrados(40)`: 40 está entre 0 y 100, se guarda. grados = 40.', '`setGrados(150)` y `setGrados(-5)` no pasan el if: no cambian nada.', 'Se muestra 40.'],
      },
    ],
    task: 'Crea una clase `Estudiante` con `nombre`, `edad` y `nota`, todos `private`. Constructor con los tres datos, getters y setters. La edad no puede ser negativa y la nota tiene que estar entre 0 y 10 (si no, muestra un error y no la cambies). Añade `mostrarInformacion()`. En el main crea a Juan (19 años, nota 7.5), intenta poner nota -3, cambia la edad a 20 y muestra su información.',
    think: '¿Qué setters necesitan un `if`? ¿Qué mensaje tiene que salir si el dato no vale? ¿El constructor debería usar los setters?',
    steps: [
      'Declara los tres atributos con `private`.',
      'Escribe el constructor; para edad y nota llama a sus setters.',
      'Escribe un getter y un setter por atributo.',
      'En `setNota` comprueba `nota >= 0 && nota <= 10`; si no, `Error: nota no válida`.',
      'En `setEdad` comprueba `edad >= 0`; si no, `Error: edad no válida`.',
      '`mostrarInformacion()` imprime: nombre, edad años, nota.',
      'En el main: crea a Juan, `setNota(-3)`, `setEdad(20)` y `mostrarInformacion()`.',
    ],
    hints: [
      'Los setters no devuelven nada: `public void setNota(double nota)`.',
      '`System.out.println(nombre + ", " + edad + " años, nota " + nota);`',
    ],
    recall: [
      { do: 'Getter', code: 'public int getEdad() {\n    return edad;\n}' },
      { do: 'Setter que valida', code: 'public void setEdad(int edad) {\n    if (edad >= 0) {\n        this.edad = edad;\n    } else {\n        System.out.println("Error: edad no válida");\n    }\n}' },
    ],
    filename: 'Notas.java',
    starter: `class Estudiante {
    // atributos private: nombre, edad, nota

    // constructor

    // getters y setters (edad >= 0, nota entre 0 y 10)

    // mostrarInformacion()
}

public class Notas {
    public static void main(String[] args) {
        // crea a Juan (19, 7.5)
        // intenta poner nota -3
        // cambia la edad a 20
        // muestra su información
    }
}`,
    output: 'Error: nota no válida\nJuan, 20 años, nota 7.5',
    outputNote: 'Sale primero el error de la nota y después Juan, 20 años, nota 7.5.',
    solution: `class Estudiante {
    private String nombre;
    private int edad;
    private double nota;

    public Estudiante(String nombre, int edad, double nota) {
        this.nombre = nombre;
        setEdad(edad);
        setNota(nota);
    }

    public String getNombre() {
        return nombre;
    }

    public void setNombre(String nombre) {
        this.nombre = nombre;
    }

    public int getEdad() {
        return edad;
    }

    public void setEdad(int edad) {
        if (edad >= 0) {
            this.edad = edad;
        } else {
            System.out.println("Error: edad no válida");
        }
    }

    public double getNota() {
        return nota;
    }

    public void setNota(double nota) {
        if (nota >= 0 && nota <= 10) {
            this.nota = nota;
        } else {
            System.out.println("Error: nota no válida");
        }
    }

    public void mostrarInformacion() {
        System.out.println(nombre + ", " + edad + " años, nota " + nota);
    }
}

public class Notas {
    public static void main(String[] args) {
        Estudiante juan = new Estudiante("Juan", 19, 7.5);
        juan.setNota(-3);
        juan.setEdad(20);
        juan.mostrarInformacion();
    }
}`,
  });

  L.push({
    id: 'poo-metodos-objeto',
    title: 'Métodos que cambian el objeto',
    time: '12 min',
    idea: 'Los métodos de un objeto cambian sus atributos (depositar, retirar) o reciben otro objeto como parámetro (un usuario pide un libro).',
    theory: [
      { title: 'El objeto recuerda', text: '`c.depositar(50)` suma 50 al saldo de c. El atributo guarda el cambio: la próxima llamada parte del saldo nuevo.' },
      { title: 'Las reglas van dentro', text: '`retirar` comprueba con un `if` que haya saldo suficiente. Es el mismo `if` que escribías en el main, pero ahora dentro de la clase.' },
      { title: 'Devolver true o false', text: 'Un método puede devolver `boolean`: `true` si pudo hacerlo y `false` si no. El main decide qué mensaje mostrar.' },
      { title: 'Un objeto como parámetro', text: '`usuario.prestar(libro)` recibe un objeto `Libro`. Dentro puede usar sus getters y setters: `libro.isDisponible()`, `libro.setDisponible(false)`.' },
    ],
    exampleTitle: 'Un usuario pide un libro',
    exampleLead: 'El método recibe el libro, mira si está libre y lo marca como prestado.',
    example: `class Libro {
    private String titulo;
    private boolean disponible;

    public Libro(String titulo) {
        this.titulo = titulo;
        this.disponible = true;
    }

    public String getTitulo() {
        return titulo;
    }

    public boolean isDisponible() {
        return disponible;
    }

    public void setDisponible(boolean disponible) {
        this.disponible = disponible;
    }
}

class Usuario {
    private String nombre;

    public Usuario(String nombre) {
        this.nombre = nombre;
    }

    public boolean prestar(Libro libro) {
        if (libro.isDisponible()) {
            libro.setDisponible(false);
            System.out.println(nombre + " se lleva " + libro.getTitulo());
            return true;
        }
        System.out.println(libro.getTitulo() + " no está disponible");
        return false;
    }
}

public class Demo53 {
    public static void main(String[] args) {
        Libro quijote = new Libro("El Quijote");
        Usuario ana = new Usuario("Ana");
        Usuario luis = new Usuario("Luis");
        ana.prestar(quijote);
        luis.prestar(quijote);
    }
}`,
    explain: [
      'El libro nace disponible (el constructor pone `disponible = true`).',
      'Ana lo pide: está disponible, se marca como no disponible y sale Ana se lleva El Quijote.',
      'Luis lo pide después: el mismo objeto ya no está disponible, sale El Quijote no está disponible.',
      'Para un `boolean` el getter se suele llamar `isAlgo()` en vez de `getAlgo()`.',
    ],
    predict: [
      {
        code: `class Hucha {
    private int dinero;

    public void meter(int cantidad) {
        dinero = dinero + cantidad;
    }

    public boolean sacar(int cantidad) {
        if (cantidad <= dinero) {
            dinero = dinero - cantidad;
            return true;
        }
        return false;
    }

    public int getDinero() {
        return dinero;
    }
}

public class P {
    public static void main(String[] args) {
        Hucha h = new Hucha();
        h.meter(20);
        boolean ok1 = h.sacar(15);
        boolean ok2 = h.sacar(10);
        System.out.println(ok1 + " " + ok2 + " " + h.getDinero());
    }
}`,
        out: 'true false 5',
        why: ['dinero empieza en 0. `meter(20)`: dinero = 20.', '`sacar(15)`: 15 <= 20, se saca. dinero = 5, devuelve true.', '`sacar(10)`: 10 <= 5 es falso. No cambia nada, devuelve false.', 'Se muestra true false 5.'],
      },
    ],
    task: 'Crea `CuentaBancaria` con `titular` y `saldo` (private). Métodos: `depositar(double cantidad)`, `retirar(double cantidad)` que devuelve `true` si había saldo suficiente y `false` si no (en ese caso no retira nada), y `mostrar()` que imprime titular y saldo. En el main: cuenta de Ana con 100, deposita 50, intenta retirar 500 y luego 30, mostrando un mensaje según lo que devuelva `retirar`, y al final muestra la cuenta.',
    think: '¿Qué comprueba `retirar` antes de restar? ¿Dónde se escribe el mensaje de "saldo insuficiente": en el método o en el main?',
    steps: [
      'Atributos private y constructor con titular y saldo.',
      '`depositar` suma la cantidad al saldo.',
      '`retirar`: si `cantidad <= saldo`, resta y devuelve `true`; si no, devuelve `false`.',
      '`mostrar` imprime `Titular: Ana | Saldo: 120.0`.',
      'En el main usa `if (cuenta.retirar(500))` para elegir el mensaje.',
    ],
    hints: [
      'Un método que devuelve `boolean` se puede poner directamente dentro de un `if`.',
      '`if (c.retirar(500)) { System.out.println("Retirados 500"); } else { System.out.println("Saldo insuficiente"); }`',
    ],
    recall: [
      { do: 'Método que cambia un atributo', code: 'public void depositar(double cantidad) {\n    saldo = saldo + cantidad;\n}' },
      { do: 'Método que devuelve si pudo hacerlo', code: 'public boolean retirar(double cantidad) {\n    if (cantidad <= saldo) {\n        saldo = saldo - cantidad;\n        return true;\n    }\n    return false;\n}' },
    ],
    filename: 'Banco.java',
    starter: `class CuentaBancaria {
    // atributos private: titular, saldo

    // constructor

    // depositar(double cantidad)

    // retirar(double cantidad): devuelve true o false

    // mostrar()
}

public class Banco {
    public static void main(String[] args) {
        // cuenta de Ana con 100
        // deposita 50
        // intenta retirar 500 y luego 30
        // muestra la cuenta
    }
}`,
    output: 'Saldo insuficiente\nRetirados 30.0\nTitular: Ana | Saldo: 120.0',
    outputNote: '100 + 50 = 150. 500 no se puede. 150 - 30 = 120.',
    solution: `class CuentaBancaria {
    private String titular;
    private double saldo;

    public CuentaBancaria(String titular, double saldo) {
        this.titular = titular;
        this.saldo = saldo;
    }

    public void depositar(double cantidad) {
        saldo = saldo + cantidad;
    }

    public boolean retirar(double cantidad) {
        if (cantidad <= saldo) {
            saldo = saldo - cantidad;
            return true;
        }
        return false;
    }

    public void mostrar() {
        System.out.println("Titular: " + titular + " | Saldo: " + saldo);
    }
}

public class Banco {
    public static void main(String[] args) {
        CuentaBancaria c = new CuentaBancaria("Ana", 100);
        c.depositar(50);
        double[] intentos = {500, 30};
        for (int i = 0; i < intentos.length; i++) {
            if (c.retirar(intentos[i])) {
                System.out.println("Retirados " + intentos[i]);
            } else {
                System.out.println("Saldo insuficiente");
            }
        }
        c.mostrar();
    }
}`,
  });

  L.push({
    id: 'poo-array-objetos',
    title: 'Un array de objetos',
    time: '14 min',
    idea: 'Para guardar muchos objetos (los libros de una tienda, los alumnos de un curso) usas un array de objetos y un contador de cuántos hay.',
    theory: [
      { title: 'Huecos vacíos', text: '`Libro[] libros = new Libro[20];` crea 20 huecos **vacíos** (null). Todavía no existe ningún libro: cada libro se crea con su propio `new Libro(...)`.' },
      { title: 'El contador', text: '`int total = 0;` dice cuántos huecos están ocupados. A la vez es la posición del siguiente hueco libre.' },
      { title: 'Agregar', text: 'Comprueba que queda sitio (`total < libros.length`), y entonces `libros[total] = libro;` y `total++;`.' },
      { title: 'Recorrer hasta total', text: 'El `for` va hasta `total`, no hasta `libros.length`. Si llegas a un hueco null y llamas a un método, el programa se rompe con `NullPointerException`.' },
      { title: 'Buscar por texto', text: 'Los `String` se comparan con `equals`, nunca con `==`: `libros[i].getTitulo().equals(buscado)`.' },
    ],
    exampleTitle: 'Una tienda de libros',
    exampleLead: 'La tienda guarda los libros en un array y sabe cuántos tiene.',
    example: `class Libro {
    private String titulo;
    private double precio;

    public Libro(String titulo, double precio) {
        this.titulo = titulo;
        this.precio = precio;
    }

    public String getTitulo() {
        return titulo;
    }

    public double getPrecio() {
        return precio;
    }

    public void mostrar() {
        System.out.println(titulo + " - " + precio + " €");
    }
}

class Tienda {
    private Libro[] libros = new Libro[20];
    private int total = 0;

    public void agregar(Libro libro) {
        if (total < libros.length) {
            libros[total] = libro;
            total++;
        } else {
            System.out.println("La tienda está llena");
        }
    }

    public void mostrarTodos() {
        for (int i = 0; i < total; i++) {
            libros[i].mostrar();
        }
    }

    public void buscar(String titulo) {
        for (int i = 0; i < total; i++) {
            if (libros[i].getTitulo().equals(titulo)) {
                libros[i].mostrar();
                return;
            }
        }
        System.out.println("No encontrado: " + titulo);
    }
}

public class Demo54 {
    public static void main(String[] args) {
        Tienda t = new Tienda();
        t.agregar(new Libro("Dune", 12.5));
        t.agregar(new Libro("Momo", 9.0));
        t.mostrarTodos();
        t.buscar("Momo");
        t.buscar("Ulises");
    }
}`,
    explain: [
      'Después de agregar dos libros, `total` vale 2: ocupados los huecos 0 y 1.',
      '`mostrarTodos` recorre de 0 a 1 y llama a `mostrar()` de cada libro.',
      '`buscar` sale con `return` en cuanto lo encuentra. Si el for termina sin encontrarlo, muestra No encontrado.',
    ],
    predict: [
      {
        code: `String[] nombres = new String[5];
int total = 0;
nombres[total] = "Ana";
total++;
nombres[total] = "Luis";
total++;
System.out.println(total + " " + nombres[1] + " " + nombres[2]);`,
        out: '2 Luis null',
        why: ['El array tiene 5 huecos, todos null. total = 0.', '"Ana" va al hueco 0; total = 1.', '"Luis" va al hueco 1; total = 2.', 'El hueco 2 nunca se rellenó: sigue siendo null.'],
      },
    ],
    task: 'Crea `Empleado` (dni, nombre, puesto, salario; constructor y `mostrar()`) y `GestorEmpleados` con un array de 10 empleados y un contador. Métodos: `agregar(Empleado e)`, `mostrarTodos()` y `salarioTotal()` que devuelve la suma de salarios. En el main agrega 3 empleados, muéstralos y muestra el salario total.',
    think: '¿Qué atributos necesita el gestor además del array? ¿Hasta dónde recorre el for? ¿Qué patrón usas para la suma?',
    steps: [
      'Escribe `Empleado` con sus cuatro atributos, constructor y `mostrar()`.',
      'En `GestorEmpleados`: `private Empleado[] empleados = new Empleado[10];` y `private int total = 0;`.',
      '`agregar`: si queda sitio, guarda en `empleados[total]` y suma 1 a total.',
      '`mostrarTodos`: for de 0 a total llamando a `mostrar()`.',
      '`salarioTotal`: acumulador que suma `empleados[i].getSalario()` y lo devuelve.',
    ],
    hints: [
      'Para sumar salarios necesitas un getter `getSalario()` en Empleado.',
      '`double suma = 0; for (int i = 0; i < total; i++) { suma += empleados[i].getSalario(); } return suma;`',
    ],
    recall: [
      { do: 'Array de objetos con contador', code: 'private Libro[] libros = new Libro[20];\nprivate int total = 0;' },
      { do: 'Agregar un objeto', code: 'if (total < libros.length) {\n    libros[total] = libro;\n    total++;\n}' },
      { do: 'Recorrer solo los ocupados', code: 'for (int i = 0; i < total; i++) {\n    libros[i].mostrar();\n}' },
    ],
    filename: 'Empresa.java',
    starter: `class Empleado {
    // dni, nombre, puesto, salario (private)

    // constructor

    // getSalario()

    // mostrar()
}

class GestorEmpleados {
    // array de 10 empleados y contador

    // agregar(Empleado e)

    // mostrarTodos()

    // salarioTotal()
}

public class Empresa {
    public static void main(String[] args) {
        // agrega 3 empleados, muéstralos y muestra el salario total
    }
}`,
    output: '11111111A | Ana | Programadora | 1800.0\n22222222B | Luis | Técnico | 1500.0\n33333333C | Eva | Jefa | 2400.0\nSalario total: 5700.0',
    outputNote: 'Las tres líneas de empleados y al final Salario total: 5700.0.',
    solution: `class Empleado {
    private String dni;
    private String nombre;
    private String puesto;
    private double salario;

    public Empleado(String dni, String nombre, String puesto, double salario) {
        this.dni = dni;
        this.nombre = nombre;
        this.puesto = puesto;
        this.salario = salario;
    }

    public double getSalario() {
        return salario;
    }

    public void mostrar() {
        System.out.println(dni + " | " + nombre + " | " + puesto + " | " + salario);
    }
}

class GestorEmpleados {
    private Empleado[] empleados = new Empleado[10];
    private int total = 0;

    public void agregar(Empleado e) {
        if (total < empleados.length) {
            empleados[total] = e;
            total++;
        } else {
            System.out.println("No caben más empleados");
        }
    }

    public void mostrarTodos() {
        for (int i = 0; i < total; i++) {
            empleados[i].mostrar();
        }
    }

    public double salarioTotal() {
        double suma = 0;
        for (int i = 0; i < total; i++) {
            suma += empleados[i].getSalario();
        }
        return suma;
    }
}

public class Empresa {
    public static void main(String[] args) {
        GestorEmpleados g = new GestorEmpleados();
        g.agregar(new Empleado("11111111A", "Ana", "Programadora", 1800));
        g.agregar(new Empleado("22222222B", "Luis", "Técnico", 1500));
        g.agregar(new Empleado("33333333C", "Eva", "Jefa", 2400));
        g.mostrarTodos();
        System.out.println("Salario total: " + g.salarioTotal());
    }
}`,
  });

  L.push({
    id: 'poo-static',
    title: 'static: lo que es de la clase',
    time: '10 min',
    idea: 'Un atributo `static` es uno solo para todos los objetos. Un método `static` se llama con el nombre de la clase y no puede usar los atributos de un objeto.',
    theory: [
      { title: 'Uno para todos', text: '`static int creados = 0;` existe una sola vez, no una por objeto. Si el constructor hace `creados++`, cuenta todos los objetos que se han creado.' },
      { title: 'Sin crear objetos', text: '`Estudiante.aprueba(6.5)` funciona sin haber creado ningún estudiante. Por eso `main` es static: Java lo llama sin crear nada.' },
      { title: 'La regla', text: 'Dentro de un método static no hay `this`. No puedes usar `nombre` o `nota` de un objeto: solo lo que te pasan por parámetro y otras cosas static.' },
      { title: 'Cuándo usarlo', text: 'Para cálculos que no dependen de un objeto concreto (aprueba, esMenorDeEdad, pasar de metros a kilómetros) y para contadores comunes a todos.' },
    ],
    exampleTitle: 'Contar objetos y comprobar notas',
    exampleLead: 'Fíjate en cómo se llama cada cosa: con un objeto delante o con la clase delante.',
    example: `class Estudiante {
    static int creados = 0;
    private String nombre;
    private double nota;

    public Estudiante(String nombre, double nota) {
        this.nombre = nombre;
        this.nota = nota;
        creados++;
    }

    public static boolean aprueba(double nota) {
        return nota >= 5;
    }

    public void mostrar() {
        String estado = aprueba(nota) ? "APROBADO" : "SUSPENSO";
        System.out.println(nombre + ": " + nota + " " + estado);
    }
}

public class Demo55 {
    public static void main(String[] args) {
        System.out.println(Estudiante.aprueba(4.9));
        Estudiante a = new Estudiante("Ana", 7);
        Estudiante b = new Estudiante("Luis", 3.5);
        a.mostrar();
        b.mostrar();
        System.out.println("Creados: " + Estudiante.creados);
    }
}`,
    explain: [
      '`Estudiante.aprueba(4.9)` se llama con la clase delante, sin objeto: muestra false.',
      'Cada `new Estudiante` suma 1 a `creados`. Al final vale 2 para todos.',
      '`mostrar()` no es static: usa el nombre y la nota de su objeto, y puede llamar a `aprueba` pasándole la nota.',
    ],
    predict: [
      {
        code: `class Ficha {
    static int total = 0;
    int numero;

    public Ficha() {
        total++;
        numero = total;
    }
}

public class P {
    public static void main(String[] args) {
        Ficha a = new Ficha();
        Ficha b = new Ficha();
        Ficha c = new Ficha();
        System.out.println(a.numero + " " + c.numero + " " + Ficha.total);
    }
}`,
        out: '1 3 3',
        why: ['total es uno solo para todas las fichas. numero es uno por ficha.', 'a: total = 1, a.numero = 1.', 'b: total = 2, b.numero = 2.', 'c: total = 3, c.numero = 3. Se muestra 1 3 3.'],
      },
    ],
    task: 'Crea `Estudiante` con `nombre`, `edad` y `nota`, un atributo `static int total` que cuente los estudiantes creados y dos métodos static: `aprueba(double nota)` (true si nota >= 5) y `esMenorDeEdad(int edad)` (true si edad < 18). En el main crea tres estudiantes y muestra de cada uno si aprueba y si es menor de edad, y al final el total.',
    think: '¿Dónde se suma 1 al total? ¿Los métodos static usan los atributos o lo que reciben por parámetro?',
    steps: [
      'Declara `static int total = 0;` y los tres atributos private.',
      'En el constructor guarda los datos y haz `total++`.',
      'Escribe `public static boolean aprueba(double nota)` y `public static boolean esMenorDeEdad(int edad)`.',
      'Añade `mostrar()` que use esos dos métodos con su nota y su edad.',
      'En el main crea tres estudiantes, llama a `mostrar()` en cada uno y muestra `Estudiante.total`.',
    ],
    hints: [
      'Un método static devuelve directamente la comparación: `return nota >= 5;`.',
      'Para elegir el texto puedes usar un if o el ternario: `aprueba(nota) ? "aprueba" : "suspende"`.',
    ],
    recall: [
      { do: 'Contador static en el constructor', code: 'static int total = 0;\n\npublic Estudiante() {\n    total++;\n}' },
      { do: 'Método static y su llamada', code: 'public static boolean aprueba(double nota) {\n    return nota >= 5;\n}\n// Estudiante.aprueba(6.5)' },
    ],
    filename: 'Clase.java',
    starter: `class Estudiante {
    // static int total
    // atributos private: nombre, edad, nota

    // constructor (suma 1 a total)

    // static aprueba(double nota)

    // static esMenorDeEdad(int edad)

    // mostrar()
}

public class Clase {
    public static void main(String[] args) {
        // crea tres estudiantes, muéstralos y muestra el total
    }
}`,
    output: 'Juan: aprueba, menor de edad\nMarta: suspende, mayor de edad\nPablo: aprueba, mayor de edad\nTotal: 3',
    outputNote: 'Con Juan (17, 6), Marta (19, 4) y Pablo (22, 8.5).',
    solution: `class Estudiante {
    static int total = 0;
    private String nombre;
    private int edad;
    private double nota;

    public Estudiante(String nombre, int edad, double nota) {
        this.nombre = nombre;
        this.edad = edad;
        this.nota = nota;
        total++;
    }

    public static boolean aprueba(double nota) {
        return nota >= 5;
    }

    public static boolean esMenorDeEdad(int edad) {
        return edad < 18;
    }

    public void mostrar() {
        String resultado = aprueba(nota) ? "aprueba" : "suspende";
        String edadTexto = esMenorDeEdad(edad) ? "menor de edad" : "mayor de edad";
        System.out.println(nombre + ": " + resultado + ", " + edadTexto);
    }
}

public class Clase {
    public static void main(String[] args) {
        Estudiante a = new Estudiante("Juan", 17, 6);
        Estudiante b = new Estudiante("Marta", 19, 4);
        Estudiante c = new Estudiante("Pablo", 22, 8.5);
        a.mostrar();
        b.mostrar();
        c.mostrar();
        System.out.println("Total: " + Estudiante.total);
    }
}`,
  });

  L.push({
    id: 'poo-paquetes',
    title: 'Paquetes y visibilidad',
    time: '10 min',
    idea: 'Un paquete es una carpeta de clases. La visibilidad (`public`, `private`...) dice desde dónde se puede usar cada cosa.',
    theory: [
      { title: 'Paquete = carpeta', text: 'La primera línea `package com.biblioteca;` dice que la clase vive en la carpeta com/biblioteca. En Eclipse o VS Code se crea con "New Package" y las clases se crean dentro.' },
      { title: 'import', text: 'Para usar una clase de otro paquete: `import com.biblioteca.Libro;` encima de la clase. Del mismo paquete no hace falta.' },
      { title: 'public y sin nada', text: 'Una clase `public` se puede usar desde cualquier paquete. Una clase sin modificador solo desde su mismo paquete. Lo mismo pasa con métodos y atributos.' },
      { title: 'private y protected', text: '`private`: solo dentro de su clase. `protected`: su paquete y las clases hijas (herencia, se verá más adelante).' },
    ],
    theoryTable: {
      headers: ['Modificador', 'Su clase', 'Su paquete', 'Clase hija', 'Otro paquete'],
      rows: [
        ['public', 'sí', 'sí', 'sí', 'sí'],
        ['protected', 'sí', 'sí', 'sí', 'no'],
        ['(nada)', 'sí', 'sí', 'no', 'no'],
        ['private', 'sí', 'no', 'no', 'no'],
      ],
    },
    theoryNote: 'Regla de examen: atributos `private`, constructores, getters, setters y métodos `public`. Si el main está en otro paquete y algo no es public, no compila.',
    exampleTitle: 'Tres archivos en dos paquetes',
    exampleLead: 'Así queda el ejercicio de la biblioteca repartido en paquetes. Cada bloque es un archivo distinto.',
    example: `// Archivo com/biblioteca/Libro.java
package com.biblioteca;

public class Libro {
    private String titulo;

    public Libro(String titulo) {
        this.titulo = titulo;
    }

    public String getTitulo() {
        return titulo;
    }
}

// Archivo com/main/MainBiblioteca.java
package com.main;

import com.biblioteca.Libro;

public class MainBiblioteca {
    public static void main(String[] args) {
        Libro l = new Libro("Dune");
        System.out.println(l.getTitulo());
    }
}`,
    exampleRunnable: false,
    explain: [
      '`Libro` es `public` y su constructor y getter también: por eso el main, que está en otro paquete, puede usarlos.',
      'Sin el `import`, el main no sabría qué es `Libro`.',
      'Si el getter no fuera `public`, el main no compilaría aunque el import esté bien.',
    ],
    predict: [
      {
        code: `class Clave {
    private String texto = "1234";

    public boolean comprobar(String intento) {
        return texto.equals(intento);
    }
}

public class P {
    public static void main(String[] args) {
        Clave c = new Clave();
        System.out.println(c.comprobar("0000"));
        System.out.println(c.comprobar("1234"));
    }
}`,
        out: 'false\ntrue',
        why: ['El main no puede leer `texto` (es private), pero sí llamar a `comprobar`, que es public.', '"0000" no es igual a "1234": false.', '"1234" sí: true.'],
      },
    ],
    task: 'Este programa no compila porque el main usa directamente atributos `private`. Arréglalo sin quitar ningún `private`: añade los getters y el setter que hagan falta y úsalos en el main.',
    think: '¿Qué líneas del main tocan un atributo privado? ¿Qué método público haría lo mismo?',
    steps: [
      'Busca en el main cada `u.algo` que no sea una llamada a método.',
      'Para leer `nombre` y `dni`, crea `getNombre()` y `getDni()`.',
      'Para cambiar el DNI, crea `setDni(String dni)` que solo lo cambie si `dni.length() == 9`.',
      'Cambia el main para usar esos métodos.',
    ],
    hints: [
      'Un DNI de 8 caracteres no debe guardarse: el setter muestra `Error: el DNI debe tener 9 caracteres`.',
      '`u.setDni("1234567");` y luego `System.out.println(u.getNombre() + " - " + u.getDni());`',
    ],
    recall: [
      { do: 'Declarar el paquete', code: 'package com.biblioteca;' },
      { do: 'Usar una clase de otro paquete', code: 'import com.biblioteca.Libro;' },
    ],
    filename: 'Socios.java',
    starter: `class Usuario {
    private String dni;
    private String nombre;

    public Usuario(String dni, String nombre) {
        this.dni = dni;
        this.nombre = nombre;
    }
}

public class Socios {
    public static void main(String[] args) {
        Usuario u = new Usuario("12345678Z", "Ana");
        u.dni = "1234567";
        System.out.println(u.nombre + " - " + u.dni);
    }
}`,
    output: 'Error: el DNI debe tener 9 caracteres\nAna - 12345678Z',
    outputNote: 'El DNI corto no se guarda, así que sigue siendo 12345678Z.',
    solution: `class Usuario {
    private String dni;
    private String nombre;

    public Usuario(String dni, String nombre) {
        this.dni = dni;
        this.nombre = nombre;
    }

    public String getDni() {
        return dni;
    }

    public void setDni(String dni) {
        if (dni.length() == 9) {
            this.dni = dni;
        } else {
            System.out.println("Error: el DNI debe tener 9 caracteres");
        }
    }

    public String getNombre() {
        return nombre;
    }
}

public class Socios {
    public static void main(String[] args) {
        Usuario u = new Usuario("12345678Z", "Ana");
        u.setDni("1234567");
        System.out.println(u.getNombre() + " - " + u.getDni());
    }
}`,
  });

  L.push({
    id: 'poo-problema-curso',
    title: 'Problema: estudiantes y curso',
    time: '30 min',
    idea: 'Un problema completo como los del examen: una clase con validación y otra que guarda un array de esas clases y calcula cosas.',
    theory: [
      { title: 'Primero las clases', text: 'Antes de escribir código, apunta en papel: qué clases hay, qué atributos tiene cada una y qué métodos pide el enunciado. Una línea por cosa.' },
      { title: 'De dentro hacia fuera', text: 'Programa primero la clase pequeña (Estudiante) y pruébala en el main. Cuando funcione, la clase grande (Curso) que la usa.' },
      { title: 'Lo que se actualiza solo', text: 'Si el enunciado dice "lleva la cuenta de aprobados", ese contador se suma dentro de `agregarEstudiante`, no al final.' },
    ],
    exampleTitle: 'El análisis en comentarios',
    exampleLead: 'Así se ve el plan antes de programar. Es lo primero que escribes en el examen.',
    example: `public class Plan {
    // CLASE Estudiante
    //   atributos: nombre, edad (>= 0), nota (>= 0)
    //   métodos: constructor, getters y setters, mostrarInformacion()
    //   static: aprueba(nota), esMenorDeEdad(edad)
    // CLASE Curso
    //   atributos: Estudiante[] estudiantes, int total, int cantidadAprobados
    //   métodos: constructor(capacidad), agregarEstudiante(e),
    //            contarSuspensos(), mostrarInformacionEstudiantes()
    // MAIN: crear, agregar, mostrar, contar suspensos
    public static void main(String[] args) {
    }
}`,
    explain: [
      'Cada línea del plan será un trozo de código. Si una no sabes escribirla, ya sabes cuál es tu duda.',
      'Suspensos = total - aprobados. No hace falta recorrer el array otra vez.',
    ],
    predict: [
      {
        code: `double[] notas = {7, 3.5, 5, 4.9};
int aprobados = 0;
for (int i = 0; i < notas.length; i++) {
    if (notas[i] >= 5) {
        aprobados++;
    }
}
System.out.println(aprobados + " " + (notas.length - aprobados));`,
        out: '2 2',
        why: ['7 >= 5 sí (1). 3.5 no. 5 >= 5 sí (2). 4.9 no.', 'aprobados = 2, suspensos = 4 - 2 = 2.'],
      },
    ],
    task: 'Ejercicio 6 de tu tema: `Estudiante` (nombre, edad no negativa, nota no menor que 0; constructor, getters, setters, `mostrarInformacion()`, static `aprueba` y `esMenorDeEdad`) y `Curso` (array de estudiantes, `cantidadAprobados`; constructor con la capacidad, `agregarEstudiante`, `contarSuspensos`, `mostrarInformacionEstudiantes`). En el main crea un curso de 10, agrega a Juan (17, 6.5), Marta (19, 4) y Pablo (20, 8), muéstralos, muestra los suspensos y si Juan es menor de edad.',
    think: '¿Qué hace `agregarEstudiante` además de guardar? ¿Cómo sabes los suspensos sin recorrer el array?',
    steps: [
      'Copia el plan del ejemplo como comentarios.',
      'Escribe `Estudiante` y pruébala sola con un estudiante.',
      'Escribe `Curso` con el array, `total` y `cantidadAprobados`.',
      'En `agregarEstudiante`: guarda, suma 1 a total y, si `Estudiante.aprueba(e.getNota())`, suma 1 a aprobados.',
      '`contarSuspensos` devuelve `total - cantidadAprobados`.',
      'Escribe el main.',
    ],
    hints: [
      'El constructor de Curso recibe la capacidad: `estudiantes = new Estudiante[capacidad];`.',
      '`System.out.println("¿Juan es menor? " + Estudiante.esMenorDeEdad(juan.getEdad()));`',
    ],
    recall: [
      { do: 'Constructor que crea el array con la capacidad', code: 'public Curso(int capacidad) {\n    estudiantes = new Estudiante[capacidad];\n}' },
    ],
    filename: 'Academia.java',
    starter: `class Estudiante {
}

class Curso {
}

public class Academia {
    public static void main(String[] args) {
    }
}`,
    output: 'Juan, 17 años, nota 6.5\nMarta, 19 años, nota 4.0\nPablo, 20 años, nota 8.0\nSuspensos: 1\n¿Juan es menor? true',
    outputNote: 'Tres estudiantes, 1 suspenso (Marta) y Juan es menor de edad.',
    solution: `class Estudiante {
    private String nombre;
    private int edad;
    private double nota;

    public Estudiante(String nombre, int edad, double nota) {
        this.nombre = nombre;
        setEdad(edad);
        setNota(nota);
    }

    public String getNombre() {
        return nombre;
    }

    public void setNombre(String nombre) {
        this.nombre = nombre;
    }

    public int getEdad() {
        return edad;
    }

    public void setEdad(int edad) {
        if (edad >= 0) {
            this.edad = edad;
        } else {
            System.out.println("Error: edad negativa");
        }
    }

    public double getNota() {
        return nota;
    }

    public void setNota(double nota) {
        if (nota >= 0) {
            this.nota = nota;
        } else {
            System.out.println("Error: nota negativa");
        }
    }

    public void mostrarInformacion() {
        System.out.println(nombre + ", " + edad + " años, nota " + nota);
    }

    public static boolean aprueba(double nota) {
        return nota >= 5.0;
    }

    public static boolean esMenorDeEdad(int edad) {
        return edad < 18;
    }
}

class Curso {
    private Estudiante[] estudiantes;
    private int total = 0;
    private int cantidadAprobados = 0;

    public Curso(int capacidad) {
        estudiantes = new Estudiante[capacidad];
    }

    public Estudiante[] getEstudiantes() {
        return estudiantes;
    }

    public int getCantidadAprobados() {
        return cantidadAprobados;
    }

    public void agregarEstudiante(Estudiante e) {
        if (total < estudiantes.length) {
            estudiantes[total] = e;
            total++;
            if (Estudiante.aprueba(e.getNota())) {
                cantidadAprobados++;
            }
        } else {
            System.out.println("El curso está lleno");
        }
    }

    public int contarSuspensos() {
        return total - cantidadAprobados;
    }

    public void mostrarInformacionEstudiantes() {
        for (int i = 0; i < total; i++) {
            estudiantes[i].mostrarInformacion();
        }
    }
}

public class Academia {
    public static void main(String[] args) {
        Curso curso = new Curso(10);
        Estudiante juan = new Estudiante("Juan", 17, 6.5);
        curso.agregarEstudiante(juan);
        curso.agregarEstudiante(new Estudiante("Marta", 19, 4));
        curso.agregarEstudiante(new Estudiante("Pablo", 20, 8));
        curso.mostrarInformacionEstudiantes();
        System.out.println("Suspensos: " + curso.contarSuspensos());
        System.out.println("¿Juan es menor? " + Estudiante.esMenorDeEdad(juan.getEdad()));
    }
}`,
  });

  L.push({
    id: 'poo-problema-biblioteca',
    title: 'Problema: biblioteca y préstamos',
    time: '30 min',
    idea: 'El ejercicio 8 de tu tema: dos clases que se usan entre sí. El usuario recibe un libro y cambia su estado.',
    theory: [
      { title: 'Quién cambia qué', text: 'El usuario pide y devuelve; el libro solo sabe si está disponible. `solicitarPrestamo(libro)` mira el libro y lo cambia con su setter.' },
      { title: 'Validar el DNI', text: 'Exactamente 9 caracteres: `dni.length() == 9`. Va en el setter, y el constructor usa el setter.' },
      { title: 'Devolver', text: '`devolverLibro` solo hace algo si el libro estaba prestado (`!libro.isDisponible()`). Si ya estaba disponible, avisa.' },
    ],
    exampleTitle: 'El análisis',
    exampleLead: 'Plan en comentarios antes de programar.',
    example: `public class Plan {
    // CLASE Libro: titulo, autor, anioPublicacion, disponible (true al crear)
    //   constructor(titulo, autor, anio), getters y setters
    // CLASE Usuario: dni (9 caracteres), nombre, apellidos
    //   constructor, getters y setters
    //   solicitarPrestamo(Libro): si está disponible lo presta y lo marca
    //   devolverLibro(Libro): si estaba prestado lo marca disponible
    // MAIN: crear libros y usuarios, prestar, prestar otra vez, devolver
    public static void main(String[] args) {
    }
}`,
    explain: [
      'El libro empieza disponible sin que nadie lo diga: lo pone el constructor.',
      'Prestar dos veces el mismo libro debe fallar la segunda vez.',
    ],
    predict: [
      {
        code: `String dni = "1234567A";
if (dni.length() == 9) {
    System.out.println("Válido");
} else {
    System.out.println("Tiene " + dni.length());
}`,
        out: 'Tiene 8',
        why: ['"1234567A" tiene 7 números y una letra: 8 caracteres.', '8 == 9 es falso, entra en el else.'],
      },
    ],
    task: 'Programa `Libro` y `Usuario` como en el plan. En el main: libro "Dune" (Frank Herbert, 1965), usuarios Ana (12345678Z) y Luis (87654321X). Ana pide Dune, Luis pide Dune, Ana lo devuelve, Luis lo pide otra vez y por último intenta cambiar el DNI de Luis a "123".',
    think: '¿Qué mensaje sale en cada uno de los cinco pasos del main? Escríbelos en papel antes de programar.',
    steps: [
      'Escribe `Libro` con sus cuatro atributos private, constructor, getters y setters.',
      'Escribe `Usuario` con validación del DNI en el setter.',
      '`solicitarPrestamo`: si `libro.isDisponible()`, lo marca como no disponible y muestra quién se lo lleva; si no, avisa.',
      '`devolverLibro`: si `!libro.isDisponible()`, lo marca disponible y lo dice; si no, avisa.',
      'Escribe el main con los cinco pasos.',
    ],
    hints: [
      'Los mensajes usan los getters: `nombre + " se lleva " + libro.getTitulo()`.',
      'El cambio de DNI es `luis.setDni("123");` y debe mostrar el error.',
    ],
    recall: [
      { do: 'Prestar si está disponible', code: 'if (libro.isDisponible()) {\n    libro.setDisponible(false);\n    System.out.println(nombre + " se lleva " + libro.getTitulo());\n} else {\n    System.out.println(libro.getTitulo() + " no está disponible");\n}' },
    ],
    filename: 'Biblioteca8.java',
    starter: `class Libro {
}

class Usuario {
}

public class Biblioteca8 {
    public static void main(String[] args) {
    }
}`,
    output: 'Ana se lleva Dune\nDune no está disponible\nAna devuelve Dune\nLuis se lleva Dune\nError: el DNI debe tener 9 caracteres',
    outputNote: 'Cinco líneas, una por paso del main.',
    solution: `class Libro {
    private String titulo;
    private String autor;
    private int anioPublicacion;
    private boolean disponible;

    public Libro(String titulo, String autor, int anioPublicacion) {
        this.titulo = titulo;
        this.autor = autor;
        this.anioPublicacion = anioPublicacion;
        this.disponible = true;
    }

    public String getTitulo() {
        return titulo;
    }

    public void setTitulo(String titulo) {
        this.titulo = titulo;
    }

    public String getAutor() {
        return autor;
    }

    public void setAutor(String autor) {
        this.autor = autor;
    }

    public int getAnioPublicacion() {
        return anioPublicacion;
    }

    public void setAnioPublicacion(int anioPublicacion) {
        this.anioPublicacion = anioPublicacion;
    }

    public boolean isDisponible() {
        return disponible;
    }

    public void setDisponible(boolean disponible) {
        this.disponible = disponible;
    }
}

class Usuario {
    private String dni;
    private String nombre;
    private String apellidos;

    public Usuario(String dni, String nombre, String apellidos) {
        setDni(dni);
        this.nombre = nombre;
        this.apellidos = apellidos;
    }

    public String getDni() {
        return dni;
    }

    public void setDni(String dni) {
        if (dni.length() == 9) {
            this.dni = dni;
        } else {
            System.out.println("Error: el DNI debe tener 9 caracteres");
        }
    }

    public String getNombre() {
        return nombre;
    }

    public void setNombre(String nombre) {
        this.nombre = nombre;
    }

    public String getApellidos() {
        return apellidos;
    }

    public void setApellidos(String apellidos) {
        this.apellidos = apellidos;
    }

    public void solicitarPrestamo(Libro libro) {
        if (libro.isDisponible()) {
            libro.setDisponible(false);
            System.out.println(nombre + " se lleva " + libro.getTitulo());
        } else {
            System.out.println(libro.getTitulo() + " no está disponible");
        }
    }

    public void devolverLibro(Libro libro) {
        if (!libro.isDisponible()) {
            libro.setDisponible(true);
            System.out.println(nombre + " devuelve " + libro.getTitulo());
        } else {
            System.out.println(libro.getTitulo() + " no estaba prestado");
        }
    }
}

public class Biblioteca8 {
    public static void main(String[] args) {
        Libro dune = new Libro("Dune", "Frank Herbert", 1965);
        Usuario ana = new Usuario("12345678Z", "Ana", "García");
        Usuario luis = new Usuario("87654321X", "Luis", "Pérez");
        ana.solicitarPrestamo(dune);
        luis.solicitarPrestamo(dune);
        ana.devolverLibro(dune);
        luis.solicitarPrestamo(dune);
        luis.setDni("123");
    }
}`,
  });

  JM.oopLessons = L;
})();
