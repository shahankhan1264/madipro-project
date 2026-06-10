public class program20 {
    public static void main(String[] args) {
        String s1 = "abcde", s2 = "cdeab";
        boolean isRotation = s1.length() == s2.length() && (s1 + s1).contains(s2);
        System.out.println("Is rotation: " + isRotation);
    }
}
