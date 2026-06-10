public class program16 {
    public static void main(String[] args) {
        String s = "aabbcde";
        for(int i = 0; i < s.length(); i++) {
            if(s.indexOf(s.charAt(i)) == s.lastIndexOf(s.charAt(i))) {
                System.out.println("First non-repeating: " + s.charAt(i));
                return;
            }
        }
        System.out.println("None found");
    }
}
