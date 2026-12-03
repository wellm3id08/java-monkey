import java.util.Scanner;

public class ExamenU1Tienda {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        double saldo = 50;
        // Declara aquí carrito y los contadores
        int opcion;
        do {
            System.out.println("1) Añadir  2) Quitar  3) Comprar  4) Ver  5) Salir");
            System.out.print("Opción: ");
            opcion = teclado.nextInt();
            switch (opcion) {
                // case 1, 2, 3, 4: tu trabajo
                case 5:
                    System.out.println("Hasta pronto");
                    break;
                default:
                    System.out.println("Opción no válida");
            }
        } while (opcion != 5);
        teclado.close();
    }
}
