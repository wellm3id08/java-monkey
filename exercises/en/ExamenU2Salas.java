import java.util.Scanner;

public class ExamenU2Salas {
    static Scanner teclado = new Scanner(System.in);

    static int mostrarMenu() {
        // muestra el menú, valida 1..5 y devuelve la opción
        return 5;
    }

    // pedirIndiceSala, mostrarSalas, reservarSala, liberarSala, contarReservadas

    public static void main(String[] args) {
        String[] salas = {"Sala Azul", "Sala Verde", "Sala Naranja", "Sala Biblioteca", "Sala Multimedia"};
        boolean[] reservadas = new boolean[5];
        // do-while con switch que solo llama a los métodos
    }
}
