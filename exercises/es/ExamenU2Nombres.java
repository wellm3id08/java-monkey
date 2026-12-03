import java.util.Scanner;

public class ExamenU2Nombres {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        System.out.print("Introduce tu nombre completo: ");
        String original = teclado.nextLine();
        // 1) trim() y split(" ")
        // 2) for: salta los trozos vacíos, corrige mayúsculas, cuenta
        // 3) Muestra original, palabras y corregido
        teclado.close();
    }
}
