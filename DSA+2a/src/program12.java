public class program12 {
    public static void main(String[] args) {
        String s = "madam";
        boolean isPalindrome = true;
        for(int i = 0; i < s.length() / 2; i++) {
            if(s.charAt(i) != s.charAt(s.length() - 1 - i)) {
                isPalindrome = false;
                break;
            }
        }
        System.out.println("Palindrome: " + isPalindrome);
    }
}
